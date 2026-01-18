import React, { useState } from "react";
import "../../CSS/Chat/reset.css";
import "../../CSS/Chat/cahtRoot.css";
import "../../CSS/Chat/busca.css";
import "../../CSS/Chat/listaPerfil.css";
import "../../CSS/Chat/perfilCard.css";
import "../../CSS/Chat/avatar.css";
import "../../CSS/Chat/estato.css";
import "../../CSS/Chat/nehumResultado.css";


import searchIcon from "../../imgs/Chat/lupa.png";

const Chat = () => {
  const [busca, setBusca] = useState("");

  const perfis = [
    { id: 1, nome: "João", status: "Online" },
    { id: 2, nome: "Maria", status: "Offline" },
    { id: 3, nome: "Ana", status: "Offline" },
    { id: 4, nome: "Carlos", status: "Online" },
  ];

  const perfisFiltrados = perfis.filter((perfil) =>
    perfil.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="chat-root">

      {/* BUSCA */}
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
      <div className="lista-perfis">
        {perfisFiltrados.map((perfil) => {
          const isOnline = perfil.status.toLowerCase() === "online";

          return (
            <div key={perfil.id} className="perfil-card">

              {/* AVATAR */}
              <div className={`avatar ${isOnline ? "online" : "offline"}`}>
                {perfil.nome.charAt(0)}
              </div>

              {/* INFO */}
              <div className="perfil-info">
                <span className="perfil-nome">{perfil.nome}</span>
                <span className={`perfil-status ${isOnline ? "online" : "offline"}`}>
                  {isOnline ? "Online" : "Offline"}
                </span>
              </div>
            </div>
          );
        })}

       {perfisFiltrados.length === 0 && (
  <div className="nenhum-resultado">
    <span>🔍</span>
    <p>Nenhuma conversa encontrada</p>
    <small>Tente buscar por outro nome</small>
  </div>
)}

      </div>

    </div>
  );
};

export default Chat;
