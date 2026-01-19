import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../CSS/Intro/overlay/overlay.css";
import "../CSS/Intro/fundo/background.css";
import "../CSS/Intro/content/content.css";
import "../CSS/Intro/btns/buttons.css";
import "../CSS/Intro/animacao/animations.css";

const Intro = () => {
  const navigate = useNavigate();
  const [fade, setFade] = useState(false);

  const handleClick = async (tipo) => {
    // 1. Pegamos o email que foi salvo lá no Login.js
    const userEmail = localStorage.getItem("userEmail");

    if (userEmail) {
      try {
        // 2. Enviamos a escolha para o servidor salvar no JSON
        await fetch("http://localhost:5000/escolher_acao", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: userEmail,
            acao: tipo // aqui vai "contratar" ou "trabalhar"
          }),
        });
      } catch (err) {
        console.error("Erro ao salvar ação no servidor:", err);
      }
    }

    setFade(true); // Ativa animação visual

    setTimeout(() => {
      // Salva escolha localmente para uso rápido na Home
      localStorage.setItem("userChoice", tipo);
      localStorage.removeItem("confirmado");
      localStorage.removeItem("servicosSelecionados");

      // Redireciona para Home
      navigate("/home");
    }, 600);
  };

  return (
    <div className={`intro-overlay ${fade ? "fade-active" : ""}`}>
      <div className={`intro-background ${fade ? "fade-background" : ""}`}></div>
      <div className={`intro-content ${fade ? "fade-out" : ""}`}>
        <h1 className="titulo">Bem-vinda ao Valor Delas!</h1>
        <p className="paragrafoPrincipal">
          Encontre trabalho ou contrate pessoas de forma rápida e segura.
        </p>
        <div className="home-buttons">
          <button className="contratar" onClick={() => handleClick("contratar")}>
            Quero contratar
          </button>
          <button className="trabalhar" onClick={() => handleClick("trabalhar")}>
            Quero trabalhar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Intro;