import React, { useState } from "react";
import "../../CSS/Chat/index.css";
import searchIcon from "../../imgs/Chat/lupa.png";

const Chat = () => {
  const [busca, setBusca] = useState("");

  const perfis = [
    { id: 1, nome: "João", status: "Online" },
    { id: 2, nome: "Maria", status: "Offline" },
    { id: 3, nome: "Ana", status: "Offline" },
  ];

  const perfisFiltrados = perfis.filter((perfil) =>
    perfil.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="chat-root">

      {/* INPUT DE BUSCA */}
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
      {perfisFiltrados.map((perfil) => {
        const isOnline = perfil.status.toLowerCase().includes("online");

        return (
          <div key={perfil.id} className="perfil">
            <span className="nome">{perfil.nome}</span>

            <span
              className={`status ${
                isOnline ? "statusOnline" : "statusOffline"
              }`}
            >
              {perfil.status}
            </span>
          </div>
        );
      })}

      {/* NENHUM RESULTADO */}
      {perfisFiltrados.length === 0 && (
        <p className="nenhum-resultado">Nenhuma conversa encontrada</p>
      )}
    </div>
  );
};

export default Chat;
