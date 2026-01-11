import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

// CSS
import "../../CSS/Setting/index.css";
import "../../CSS/Setting/btnDeslogar.css";

// COMPONENTES
import InfoUsuario from "../../components/Configuracao/InfoUsuario";
import NomeUsuario from "../../components/Configuracao/NomeUsuario";
import FotoPerfil from "../../components/Configuracao/FotoPerfil";

const Configuracao = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");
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
        {/* 👇 FOTO DE PERFIL ISOLADA */}
        <FotoPerfil userEmail={userEmail} ref={circleRef} />

        <NomeUsuario email={userEmail} />
        <InfoUsuario />
      </div>

      <button className="deslogar-btn" onClick={deslogar}>
        Deslogar
      </button>
    </div>
  );
};

export default Configuracao;
