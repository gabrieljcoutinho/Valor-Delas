import React from "react";
import "../../CSS/Chat/index.css";

const Chat = () => {
  const perfis = [
    { id: 1, nome: "João", status: "Online" },
    { id: 2, nome: "Maria", status: "Visto por último há 5 min" },
    { id: 3, nome: "Ana", status: "Digitando..." }
  ];

  return (
    <div className="chat-root">
      {perfis.map((perfil) => (
        <div key={perfil.id} className="perfil">
          <span className="nome">{perfil.nome}</span>
          <span className="status">{perfil.status}</span>
        </div>
      ))}
    </div>
  );
};

export default Chat;
