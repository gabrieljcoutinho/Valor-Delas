import React, { useState } from "react";


import "../CSS/Intro/overlay/overlay.css";
import "../CSS/Intro/fundo/background.css";
import "../CSS/Intro/content/content.css";
import "../CSS/Intro/btns/buttons.css";
import "../CSS/Intro/animacao/animations.css";

import flor1 from "../imgs/flor.png"


import { useNavigate } from "react-router-dom";

const Intro = () => {
  const navigate = useNavigate();
  const [fade, setFade] = useState(false); // controla animação

  const handleClick = (tipo) => {
    setFade(true); // ativa animação

    setTimeout(() => {
      // Salva escolha do usuário
      localStorage.setItem("userChoice", tipo);
      localStorage.removeItem("confirmado");
      localStorage.removeItem("servicosSelecionados");

      // Redireciona para Home
      navigate("/home");
    }, 600); // mesma duração da transição
  };

  return (
    <div className={`intro-overlay ${fade ? "fade-active" : ""}`}>
      <div className={`intro-background ${fade ? "fade-background" : ""}`}></div>
      <div className={`intro-content ${fade ? "fade-out" : ""}`}>
        <img src={flor1} alt="" className="imgFlor1" />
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
