import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

// CSS
import "../../CSS/Setting/btnDeslogar.css";
import "../../CSS/Setting/btnPremium.css";

// COMPONENTES
import InfoUsuario from "../../components/Configuracao/InfoUsuario";
import NomeUsuario from "../../components/Configuracao/NomeUsuario";
import FotoPerfil from "../../components/Configuracao/FotoPerfil";

const Configuracao = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");
  const userChoice = localStorage.getItem("userChoice"); // contratar | trabalhar
  const circleRef = useRef(null);

  /* =======================
     PROTEÇÃO DE ROTA
  ======================= */
  useEffect(() => {
    if (!userEmail) navigate("/login");
  }, [userEmail, navigate]);

  const deslogar = () => {
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const ativarPremium = () => {
    alert(
      userChoice === "trabalhar"
        ? "Modo Premium Trabalhador ativado!"
        : "Modo Premium Contratante ativado!"
    );
  };

  return (
    <div className="config-container">
      <div className="profile-wrapper">
        <FotoPerfil userEmail={userEmail} ref={circleRef} />
        <NomeUsuario email={userEmail} />
        <InfoUsuario />

        {/* 👇 BOTÃO PREMIUM DINÂMICO */}
        {userChoice && (
          <button
            className={`premium-btn ${
              userChoice === "trabalhar"
                ? "premium-trabalhador"
                : "premium-contratante"
            }`}
            onClick={ativarPremium}
          >
            {userChoice === "trabalhar"
              ? "Modo Premium Trabalhador"
              : "Modo Premium Contratante"}
          </button>
        )}
      </div>

      <button className="deslogar-btn" onClick={deslogar}>
        Deslogar
      </button>
    </div>
  );
};

export default Configuracao;
