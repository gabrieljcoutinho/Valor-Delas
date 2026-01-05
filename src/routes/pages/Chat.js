import React, { useState, useEffect, useRef } from 'react';

// --- IMPORTAÇÃO DE ÍCONES ---
import sendIcon from '../../imgs/iconeEnvio.png';
import kebabIcon from '../../imgs/kebab.png';
import cameraIcon from '../../imgs/camera.png';
import fileIcon from '../../imgs/file.png';
import iconVirarCamera from '../../imgs/virarCamera.png';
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

const Chat = () => {
  const [profiles, setProfiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeChatId, setActiveChatId] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState('user');
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [chatBackground, setChatBackground] = useState('#ffffff');

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const kebabRef = useRef(null);

  const API_BASE_URL = "https://backend-valor-delas.onrender.com";

  // --- BUSCA DE USUÁRIOS ---
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const endpoint = searchTerm.trim()
          ? `${API_BASE_URL}/buscar-usuarios?q=${encodeURIComponent(searchTerm)}`
          : `${API_BASE_URL}/usuarios`;

        const response = await fetch(endpoint);
        const contentType = response.headers.get("content-type");
        if (!response.ok || !contentType || !contentType.includes("application/json")) return;

        const data = await response.json();
        if (Array.isArray(data)) {
          setProfiles(data.map(u => ({
            id: u.email,
            name: u.nome || "Usuário",
            status: u.tipo || 'Online',
            messages: []
          })));
        }
      } catch (err) { console.error("Erro API:", err); }
    };
    const timer = setTimeout(fetchUsers, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // --- LÓGICA DA CÂMERA (CORRIGIDA) ---
  const startStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Erro ao abrir câmera:", err);
      alert("Não foi possível acessar a câmera.");
      setIsCameraOpen(false);
    }
  };

  // Efeito para ligar a câmera assim que o modal abrir ou virar a câmera
  useEffect(() => {
    if (isCameraOpen) {
      startStream();
    } else {
      stopStream();
    }
  }, [isCameraOpen, facingMode]);

  const stopStream = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      // Ajusta o tamanho do canvas para o tamanho real do vídeo
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Desenha o frame atual do vídeo no canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Converte para Base64 e envia para o chat
      const imageData = canvas.toDataURL('image/png');
      addMessageToChat(imageData, 'image');

      setIsCameraOpen(false); // Fecha a câmera após tirar a foto
    }
  };

  // --- FUNÇÕES DE MENSAGEM ---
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
    setProfiles(prev => prev.map(p => p.id === activeChatId ? { ...p, messages: [...p.messages, newMsgObj] } : p ));
  };

  const activeChat = profiles.find(p => p.id === activeChatId);

  return (
    <div className="chat-app-container">
      {/* SIDEBAR */}
      <aside className="chat-sidebar">
        <div className="sidebar-header">
          <br /><br /><br /><br />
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
          {profiles.map(p => (
            <div key={p.id} className={`contact-item ${activeChatId === p.id ? 'active' : ''}`} onClick={() => setActiveChatId(p.id)}>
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
              <span className="iconVoltar"><img src={iconVoltar} alt="voltar" /></span>
            </button>
            <div className="header-user">
              <div className="avatar-small">{activeChat.name[0]}</div>
              <div className="user-details"><h3>{activeChat.name}</h3><span>{activeChat.status}</span></div>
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
            if(newMessage.trim()){ addMessageToChat(newMessage, 'text'); setNewMessage(''); }
          }}>
            <div className="input-wrapper">
              <input type="file" accept="image/*" ref={fileInputRef} style={{ display: 'none' }} onChange={(e) => {
                const reader = new FileReader();
                reader.onload = () => addMessageToChat(reader.result, 'image');
                if(e.target.files[0]) reader.readAsDataURL(e.target.files[0]);
              }} />

              <div className="kebab-container" ref={kebabRef}>
                <button type="button" className="kebab-btn" onClick={() => setShowMenu(!showMenu)}>
                  <img src={kebabIcon} className="kebab-icon-img" alt="menu"/>
                </button>
                {showMenu && (
                  <div className="kebab-menu-floating">
                    <button type="button" onClick={() => { setIsCameraOpen(true); setShowMenu(false); }} className="menu-item-btn"><img src={cameraIcon} alt=""/><span>Câmera</span></button>
                    <button type="button" onClick={() => fileInputRef.current.click()} className="menu-item-btn"><img src={fileIcon} alt=""/><span>Arquivos</span></button>
                    <button type="button" onClick={() => setIsConfigOpen(true)} className="menu-item-btn"><img src={iconConfiguracao} alt=""/><span>Configuração</span></button>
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
        <div className="camera-modal" style={{display: 'flex', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: '#000', zIndex: 1000}}>
          <div className="camera-content" style={{position: 'relative', width: '100%', height: '100%'}}>
            <button onClick={() => setIsCameraOpen(false)} className="btn-close-top" style={{position: 'absolute', top: '20px', right: '20px', zIndex: 1001, color: '#fff', fontSize: '30px', background: 'none', border: 'none'}}>✕</button>

            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            ></video>

            <div className="camera-actions" style={{position: 'absolute', bottom: '40px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '30px'}}>
              <button onClick={() => setFacingMode(f => f === 'user' ? 'environment' : 'user')} className="btn-toggle" style={{background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '10px', border: 'none'}}>
                <img src={iconVirarCamera} alt="Virar" style={{width: '30px'}} />
              </button>

              <button onClick={takePhoto} className="btn-capture" style={{width: '70px', height: '70px', borderRadius: '50%', border: '5px solid #fff', background: 'red'}}></button>

              <div style={{ width: '50px' }}></div>
            </div>
            <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
          </div>
        </div>
      )}

      <ConfiguracaoChat isOpen={isConfigOpen} onClose={() => setIsConfigOpen(false)} onChangeBackground={setChatBackground} />
    </div>
  );
};

export default Chat;