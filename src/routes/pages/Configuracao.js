import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

// CSS
import "../../CSS/Setting/btnDeslogar.css";

// COMPONENTES
import InfoUsuario from "../../components/Configuracao/InfoUsuario";
import NomeUsuario from "../../components/Configuracao/NomeUsuario";
import FotoPerfil from "../../components/Configuracao/FotoPerfil";

// PREMIUM
import PremiumTrabalhador from "../../components/Configuracao/PremiumTrabalhador";
import PremiumContratante from "../../components/Configuracao/PremiumContratante";



const Configuracao = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");
  const userChoice = localStorage.getItem("userChoice"); // trabalhar | contratar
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

  return (
    <div className="config-container">
      <div className="profile-wrapper">
        <FotoPerfil userEmail={userEmail} ref={circleRef} />
        <NomeUsuario email={userEmail} />
        <InfoUsuario />

        {/* 👇 BOTÃO PREMIUM COMO COMPONENTE */}
        {userChoice === "trabalhar" && <PremiumTrabalhador />}
        {userChoice === "contratar" && <PremiumContratante />}
      </div>

      <button className="deslogar-btn" onClick={deslogar}>
        Deslogar
      </button>
    </div>
  );
};

export default Configuracao;
