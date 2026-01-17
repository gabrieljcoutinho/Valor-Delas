import React from "react";
import "../../CSS/Chat/index.css";

const Chat = () => {
  return (
    <div className="chat-container">

      {/* Topo */}
      <header className="chat-header">
        <h2>Chat</h2>
        <span className="chat-status">Online</span>
      </header>

      {/* Mensagens */}
      <div className="chat-messages">
        {/* Mensagens vão entrar aqui depois */}
      </div>

      {/* Input */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Digite sua mensagem..."
        />
        <button>Enviar</button>
      </div>

    </div>
  );
};

export default Chat;
