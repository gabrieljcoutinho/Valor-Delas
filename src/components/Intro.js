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
    const userEmail = localStorage.getItem("userEmail");

    if (userEmail) {
      try {
        await fetch("http://localhost:5000/escolher_acao", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: userEmail,
            acao: tipo
          }),
        });
      } catch (err) {
        console.error("Erro ao salvar ação:", err);
      }
    }

    setFade(true);
    setTimeout(() => {
      localStorage.setItem("userChoice", tipo);
      localStorage.removeItem("confirmado");
      localStorage.removeItem("servicosSelecionados");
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