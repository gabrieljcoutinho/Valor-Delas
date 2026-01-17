import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import "../../CSS/Setting/btns/btnDeslogar.css";

import InfoUsuario from "../../components/Configuracao/InfoUsuario";
import NomeUsuario from "../../components/Configuracao/NomeUsuario";
import FotoPerfil from "../../components/Configuracao/FotoPerfil";
import PremiumTrabalhador from "../../components/Configuracao/PremiumTrabalhador";
import PremiumContratante from "../../components/Configuracao/PremiumContratante";

const Configuracao = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");
  const userChoice = localStorage.getItem("userChoice"); // trabalhar | contratar
  const planoComprado = localStorage.getItem("planoComprado"); // bronze | prata | dourado
  const circleRef = useRef(null);

  useEffect(() => {
    if (!userEmail) navigate("/login");
  }, [userEmail, navigate]);

  const deslogar = () => {
    const container = document.querySelector(".config-container");
    container.classList.add("fade-out");

    setTimeout(() => {
      localStorage.removeItem("userEmail");
      localStorage.removeItem("planoComprado");
      navigate("/login");
    }, 500);
  };

  return (
    <div className="config-container">
      <div className="profile-wrapper">
        <FotoPerfil userEmail={userEmail} ref={circleRef} />
        <NomeUsuario email={userEmail} />
        <InfoUsuario planoComprado={planoComprado} fotoPerfil={null} />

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
