// ConfiguracaoChat.js
import React, { useState } from "react";
import '../CSS/ConfigChat/index.css';

import '../CSS/ConfigChat/headerChat.css';
import '../CSS/ConfigChat/botao.css';
import '../CSS/ConfigChat/paleta.css';

const coresDisponiveis = [
  "#252525", "#4169E1", "#66CDAA", "#A020F0", "#DC143C", "#FFD700", "rgba(15, 240, 252)", "#ffffff", "#EE82EE", "#FFA500"
];

const ConfiguracaoChat = ({ isOpen, onClose, onChangeBackground }) => {
  const [mostrarCores, setMostrarCores] = useState(false);

  if (!isOpen) return null;

  const handleSelecionarCor = (cor) => {
    onChangeBackground(cor);
    setMostrarCores(false); // fecha a lista ao selecionar
  };

  return (
    <div className="configuracao-overlay">
      <div className="configuracao-header">
        <h1>Configurações do Chat</h1>
        <button className="config-close-btn" onClick={onClose}>✕</button>
      </div>

      <div className="configuracao-body">
        <button
          className="btn-mudar-fundo"
          onClick={() => setMostrarCores(!mostrarCores)}
        >
          Mudar Fundo Chat
        </button>

        {mostrarCores && (
          <div className="paleta-wrapper">
            <div className="cores-container">
              {coresDisponiveis.map((cor, idx) => (
                <button
                  key={idx}
                  className="cor-btn"
                  style={{ backgroundColor: cor }}
                  onClick={() => handleSelecionarCor(cor)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfiguracaoChat;
