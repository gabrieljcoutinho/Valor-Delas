import React from "react";
import "../CSS/Home/intro.css";
import { useNavigate } from "react-router-dom";

const Intro = () => {
  const navigate = useNavigate(); // <-- hook do React Router

  const handleClick = (tipo) => {
    // Adiciona animação ao body
    document.body.classList.add(`anim-${tipo}`);

    setTimeout(() => {
      // Salva escolha do usuário
      localStorage.setItem("userChoice", tipo);
      localStorage.removeItem("confirmado");
      localStorage.removeItem("servicosSelecionados");

      // Remove animação
      document.body.classList.remove(`anim-${tipo}`);

      // Redireciona para Home
      navigate("/home");
    }, 600); // duração da animação
  };

  return (
    <div className="intro-overlay">
      <div className="intro-background"></div>
      <div className="intro-content">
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
