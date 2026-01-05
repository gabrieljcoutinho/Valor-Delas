import React, { useState, useRef, useEffect } from 'react';

// --- IMPORTAÇÃO DE ÍCONES ---
import sendIcon from '../../imgs/iconeEnvio.png';
import kebabIcon from '../../imgs/kebab.png';
import cameraIcon from '../../imgs/camera.png';
import fileIcon from '../../imgs/file.png';
import iconConfiguracao from '../../imgs/configuracao.png';
import iconVoltar from '../../imgs/sair.png';

// --- COMPONENTE CONFIGURAÇÃO ---
import ConfiguracaoChat from '../../../src/components/ConfiguracaoChat';

// --- CSS ---
import '../../CSS/Chat/resetChat.css';
import '../../CSS/Chat/camera.css';
import '../../CSS/Chat/mediaScreen.css';
import '../../CSS/Chat/chatContainer.css';
import "../../CSS/Chat/sideBar.css";
import "../../CSS/Chat/voltar.css";
import "../../CSS/Chat/btnSend.css";
import "../../CSS/Chat/menuItem.css";
import "../../CSS/Chat/funcaoIconeKebab.css";
import "../../CSS/Chat/input.css";
import "../../CSS/Chat/avatar.css";
import "../../CSS/Chat/janelaChat.css";
import "../../CSS/Chat/mensagemEstiloDoWhatzap.css";
import "../../CSS/Chat/imagensEnviadas.css";
import "../../CSS/Chat/listaDeContatos.css";
import "../../CSS/Chat/menuPesquisa.css";
import "../../CSS/Chat/btnVoltarAConversa.css"

const Chat = () => {
  // --- ESTADOS ---
  const [profiles, setProfiles] = useState([
    { id: '1', name: 'Alice', status: 'Online', messages: [] },
    { id: '2', name: 'Bob', status: 'Offline', messages: [] },
    { id: '3', name: 'Carol', status: 'Online', messages: [] }
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeChatId, setActiveChatId] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState('user');
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [chatBackground, setChatBackground] = useState('#ffffff');

  // --- REFS ---
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const kebabRef = useRef(null);

  // --- ADICIONA MENSAGEM ---
  const addMessageToChat = (content, type = 'text') => {
    if (activeChatId === null) return;
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2,'0')}`;
    const newMsgObj = {
      sender: 'me',
      time: timeStr,
      text: type === 'text' ? content : null,
      image: type === 'image' ? content : null
    };
    setProfiles(prev =>
      prev.map(p => p.id === activeChatId ? { ...p, messages: [...p.messages, newMsgObj] } : p)
    );
  };

  const activeChat = profiles.find(p => p.id === activeChatId);

  // --- SCROLL AUTOMÁTICO ---
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages]);

  // --- CÂMERA ---
  const startStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode } });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      alert("Não foi possível acessar a câmera.");
      setIsCameraOpen(false);
    }
  };

  const stopStream = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    if (video.videoWidth === 0 || video.videoHeight === 0) {
      return alert("Câmera ainda não pronta!");
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL('image/png');
    addMessageToChat(imageData, 'image');
    setIsCameraOpen(false);
    stopStream();
  };

  // Inicia a câmera quando o modal abrir
  useEffect(() => {
    if (isCameraOpen) startStream();
    else stopStream();
  }, [isCameraOpen, facingMode]);

  return (
    <div className="chat-app-container">

      {/* SIDEBAR */}
      <aside className="chat-sidebar">
        <div className="sidebar-header">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="contacts-list">
          {profiles
            .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .map(p => (
              <div
                key={p.id}
                className={`contact-item ${activeChatId === p.id ? 'active' : ''}`}
                onClick={() => { setActiveChatId(p.id); setIsClosing(false); }}
              >
                <div className="avatar-main">{p.name[0]}</div>
                <div className="contact-info">
                  <span className="name">{p.name}</span>
                  <p className="last-msg">{p.status}</p>
                </div>
              </div>
            ))}
        </div>
      </aside>

      {/* JANELA DE CHAT */}
      {activeChat && (
        <main className={`chat-window ${isClosing ? 'slide-out' : 'slide-in'}`}>
          <header className="chat-header">
            <button className="back-button" onClick={() => { setIsClosing(true); setTimeout(() => setActiveChatId(null), 300); }}>
              <img src={iconVoltar} alt="voltar" className='btnVoltar' />
            </button>
            <div className="header-user">
              <div className="avatar-small">{activeChat.name[0]}</div>
              <div className="user-details">
                <h3>{activeChat.name}</h3>
                <span>{activeChat.status}</span>
              </div>
            </div>
          </header>

          <div className="messages-container" style={{ backgroundColor: chatBackground }}>
            {activeChat.messages.map((msg, idx) => (
              <div key={idx} className={`message-wrapper ${msg.sender}`}>
                <div className="message-bubble">
                  {msg.text && <span className="msg-text">{msg.text}</span>}
                  {msg.image && <img src={msg.image} alt="Enviada" className="chat-sent-img" />}
                  <span className="msg-time">{msg.time}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="input-area" onSubmit={(e) => {
            e.preventDefault();
            if(newMessage.trim()) { addMessageToChat(newMessage, 'text'); setNewMessage(''); }
          }}>
            <div className="input-wrapper">
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => addMessageToChat(reader.result, 'image');
                  reader.readAsDataURL(file);
                }}
              />

              <div className="kebab-container" ref={kebabRef}>
                <button type="button" className="kebab-btn" onClick={() => setShowMenu(!showMenu)}>
                  <img src={kebabIcon} className="kebab-icon-img" alt="menu"/>
                </button>
                {showMenu && (
                  <div className="kebab-menu-floating">
                    <button type="button" onClick={() => { setIsCameraOpen(true); setShowMenu(false); }} className="menu-item-btn">
                      <img src={cameraIcon} alt=""/><span>Câmera</span>
                    </button>
                    <button type="button" onClick={() => fileInputRef.current.click()} className="menu-item-btn">
                      <img src={fileIcon} alt=""/><span>Arquivos</span>
                    </button>
                    <button type="button" onClick={() => setIsConfigOpen(true)} className="menu-item-btn">
                      <img src={iconConfiguracao} alt=""/><span>Configuração</span>
                    </button>
                  </div>
                )}
              </div>

              <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Mensagem..." />
              <button type="submit" className="send-btn"><img src={sendIcon} className="send-icon-img" alt="send"/></button>
            </div>
          </form>
        </main>
      )}

      {/* MODAL DA CÂMERA */}
      {isCameraOpen && (
        <div className="camera-modal">
          <button className="close-camera" onClick={() => setIsCameraOpen(false)}>✕</button>
          <video ref={videoRef} autoPlay playsInline />
          <button className="take-photo-btn" onClick={takePhoto}>Tirar Foto</button>
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>
      )}

      <ConfiguracaoChat isOpen={isConfigOpen} onClose={() => setIsConfigOpen(false)} onChangeBackground={setChatBackground} />
    </div>
  );
};

export default Chat;
