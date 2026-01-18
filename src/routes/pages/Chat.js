import React from "react";
import "../../CSS/Chat/index.css";

const Chat = () => {
  const perfis = [
    {
      id: 1,
      nome: "João",
      status: "Online"
    },
    {
      id: 2,
      nome: "Maria",
      status: "Visto por último há 5 min"
    },
    {
      id: 3,
      nome: "Ana",
      status: "Digitando..."
    }
  ];

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>Conversas</h2>
      </div>

      <div className="lista-perfis">
        {perfis.map((perfil) => (
          <div key={perfil.id} className="perfil">
            <div className="avatar">
              {perfil.nome.charAt(0)}
            </div>

            <div className="info">
              <span className="nome">{perfil.nome}</span>
              <span className="status">{perfil.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chat;
