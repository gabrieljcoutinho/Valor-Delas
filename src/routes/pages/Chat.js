import React, { useState, useRef, useEffect } from "react";

// --- ÍCONES ---
import sendIcon from "../../imgs/iconeEnvio.png";
import kebabIcon from "../../imgs/kebab.png";
import cameraIcon from "../../imgs/camera.png";
import fileIcon from "../../imgs/file.png";
import iconConfiguracao from "../../imgs/configuracao.png";
import iconVoltar from "../../imgs/sair.png";

// --- COMPONENTE ---
import ConfiguracaoChat from "../../../src/components/ConfiguracaoChat";

// --- CSS ---
import "../../CSS/Chat/resetChat.css";
import "../../CSS/Chat/camera.css";
import "../../CSS/Chat/mediaScreen.css";
import "../../CSS/Chat/chatContainer.css";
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
import "../../CSS/Chat/btnVoltarAConversa.css";
import "../../CSS/Chat/status.css"; // ⬅️

const Chat = () => {
  // --- ESTADOS ---
  const [profiles, setProfiles] = useState([
    { id: "1", name: "Alice", status: "Online", messages: [] },
    { id: "2", name: "Bob", status: "Offline", messages: [] },
    { id: "3", name: "Carol", status: "Online", messages: [] },
    { id: "4", name: "Joao", status: "Offline", messages: [] }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [activeChatId, setActiveChatId] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState("user");
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [chatBackground, setChatBackground] = useState("#ffffff");

  // --- REFS ---
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // --- CHAT ATIVO ---
  const activeChat = profiles.find(p => p.id === activeChatId);

  // --- ADD MENSAGEM ---
  const addMessageToChat = (content, type = "text") => {
    if (!activeChatId) return;

    const now = new Date();
    const time = `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`;

    const message = {
      sender: "me",
      time,
      text: type === "text" ? content : null,
      image: type === "image" ? content : null
    };

    setProfiles(prev =>
      prev.map(p =>
        p.id === activeChatId
          ? { ...p, messages: [...p.messages, message] }
          : p
      )
    );
  };

  // --- SCROLL AUTOMÁTICO ---
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages]);

  // --- CÂMERA ---
  const startStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode }
      });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      alert("Erro ao acessar a câmera");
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

    if (!video || !canvas || video.videoWidth === 0) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const img = canvas.toDataURL("image/png");

    addMessageToChat(img, "image");
    setIsCameraOpen(false);
    stopStream();
  };

  useEffect(() => {
    isCameraOpen ? startStream() : stopStream();
  }, [isCameraOpen, facingMode]);

  return (
    <div className="chat-app-container">

      {/* SIDEBAR */}
      <aside className="chat-sidebar">
        <div className="sidebar-header">
          <input
            type="text"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="contacts-list">
          {profiles
            .filter(p =>
              p.name.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map(p => (
              <div
                key={p.id}
                className={`contact-item ${activeChatId === p.id ? "active" : ""}`}
                onClick={() => {
                  setActiveChatId(p.id);
                  setIsClosing(false);
                }}
              >
                <div className="avatar-main">{p.name[0]}</div>

                <div className="contact-info">
                  <span className="name">{p.name}</span>

                  {/* STATUS VISUAL */}
                  <div className="status-wrapper">
                    <span className={`status-dot ${p.status.toLowerCase()}`}></span>
                    <span className={`status-text ${p.status.toLowerCase()}`}>
                      {p.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </aside>

      {/* JANELA DE CHAT */}
      {activeChat && (
        <main className={`chat-window ${isClosing ? "slide-out" : "slide-in"}`}>
          <header className="chat-header">
            <button
              className="back-button"
              onClick={() => {
                setIsClosing(true);
                setTimeout(() => setActiveChatId(null), 300);
              }}
            >
              <img src={iconVoltar} alt="voltar" />
            </button>

            <div className="header-user">
              <div className="avatar-small">{activeChat.name[0]}</div>

              <div className="user-details">
                <h3>{activeChat.name}</h3>

                {/* STATUS NO HEADER */}
                <div className="status-wrapper">
                  <span className={`status-dot ${activeChat.status.toLowerCase()}`}></span>
                  <span className={`status-text ${activeChat.status.toLowerCase()}`}>
                    {activeChat.status}
                  </span>
                </div>
              </div>
            </div>
          </header>

          <div
            className="messages-container"
            style={{ backgroundColor: chatBackground }}
          >
            {activeChat.messages.map((msg, i) => (
              <div key={i} className={`message-wrapper ${msg.sender}`}>
                <div className="message-bubble">
                  {msg.text && <span>{msg.text}</span>}
                  {msg.image && (
                    <img src={msg.image} alt="img" className="chat-sent-img" />
                  )}
                  <span className="msg-time">{msg.time}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* INPUT */}
          <form
            className="input-area"
            onSubmit={e => {
              e.preventDefault();
              if (newMessage.trim()) {
                addMessageToChat(newMessage);
                setNewMessage("");
              }
            }}
          >
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              hidden
              onChange={e => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => addMessageToChat(reader.result, "image");
                reader.readAsDataURL(file);
              }}
            />

            <button type="button" onClick={() => setIsCameraOpen(true)}>
              <img src={cameraIcon} alt="" />
            </button>

            <input
              type="text"
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              placeholder="Mensagem..."
            />

            <button type="submit">
              <img src={sendIcon} alt="send" />
            </button>
          </form>
        </main>
      )}

      {/* MODAL CÂMERA */}
      {isCameraOpen && (
        <div className="camera-modal">
          <button onClick={() => setIsCameraOpen(false)}>✕</button>
          <video ref={videoRef} autoPlay />
          <button onClick={takePhoto}>Tirar Foto</button>
          <canvas ref={canvasRef} hidden />
        </div>
      )}

      <ConfiguracaoChat
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        onChangeBackground={setChatBackground}
      />
    </div>
  );
};

export default Chat;
