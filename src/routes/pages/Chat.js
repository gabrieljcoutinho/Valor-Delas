import React from "react";
import "../../CSS/Chat/index.css";

const Chat = () => {
  const mensagens = [
    {
      id: 1,
      nome: "João",
      texto: "Oi pessoal, tudo bem?",
      tipo: "outro"
    },
    {
      id: 2,
      nome: "Maria",
      texto: "Oi João! Tudo sim 😊",
      tipo: "outro"
    },
    {
      id: 3,
      nome: "Ana",
      texto: "Boa tarde gente!",
      tipo: "outro"
    },
    {
      id: 4,
      nome: "Você",
      texto: "Oi pessoal, como vocês estão?",
      tipo: "meu"
    },
    {
      id: 5,
      nome: "João",
      texto: "Estamos bem! E você?",
      tipo: "outro"
    }
  ];

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>Chat</h2>
        <span>João, Maria e Ana</span>
      </div>

      <div className="chat-messages">
        {mensagens.map((msg) => (
          <div
            key={msg.id}
            className={`mensagem ${msg.tipo}`}
          >
            {msg.tipo === "outro" && (
              <span className="nome">{msg.nome}</span>
            )}
            <p>{msg.texto}</p>
          </div>
        ))}
      </div>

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
