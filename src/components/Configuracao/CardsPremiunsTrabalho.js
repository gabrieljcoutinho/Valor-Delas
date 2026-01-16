import React from "react";
import "../../CSS/Setting/cardsPremiumTrabalho.css";

const CardsPremiunsTrabalho = () => {
  return (
    <div className="cards-container">
      {/* BOX BRONZE */}
      <div className="card card-bronze">
        <div className="card-title">Modo Essencial</div>
        <small>Acesso inicial</small>
        <button className="btn-comprar">Comprar</button>
      </div>

      {/* BOX PRATA */}
      <div className="card card-prata">
        <div className="card-title">Modo Pro</div>
        <small>Acesso parcial</small>
        <button className="btn-comprar">Comprar</button>
      </div>

      {/* BOX DOURADO */}
      <div className="card card-dourado">
        <div className="card-title">Modo Premium ⭐</div>
        <small>Acesso total</small>
        <button className="btn-comprar">Comprar</button>
      </div>
    </div>
  );
};

export default CardsPremiunsTrabalho;
