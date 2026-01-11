import React from "react";
import { useNavigate } from "react-router-dom";
import "../../CSS/Setting/btnDeslogar.css";

const BtnDeslogar = () => {
  const navigate = useNavigate();

  const deslogar = () => {
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="deslogar-container">
      <button className="deslogar-btn" onClick={deslogar}>
        Deslogar
      </button>
    </div>
  );
};

export default BtnDeslogar;
