import React, { useState } from "react";
import "../../CSS/Chat/index.css";
import searchIcon from "../../imgs/Chat/lupa.png"; // sua imagem

const Chat = () => {
  const [busca, setBusca] = useState("");

  const perfis = [
    { id: 1, nome: "João", status: "Online" },
    { id: 2, nome: "Maria", status: "Offline" },
    { id: 3, nome: "Ana", status: "Offline..." },
        { id: 4, nome: "Gabriel", status: "Offline..." },
  ];

  const perfisFiltrados = perfis.filter((perfil) =>
    perfil.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="chat-root">

      {/* INPUT COM ÍCONE */}
      <div className="input-container">
        <input
          type="text"
          className="input-busca"
          placeholder="Buscar conversa..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <img src={searchIcon} alt="Buscar" className="icon-input" />
      </div>

      {/* LISTA DE PERFIS */}
      {perfisFiltrados.map((perfil) => (
        <div key={perfil.id} className="perfil">
          <span className="nome">{perfil.nome}</span>
          <span className="status">{perfil.status}</span>
        </div>
      ))}

      {perfisFiltrados.length === 0 && (
        <p className="nenhum-resultado">Nenhuma conversa encontrada</p>
      )}
    </div>
  );
};

export default Chat;
