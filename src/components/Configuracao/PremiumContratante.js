import React, { useState, useEffect } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumContratante.css";
import "../../CSS/OverlayModoPremiumContratante/overlayBtnPremiunsModo.css";
import "../../CSS/OverlayModoPremiumContratante/aniamcaoAbrirModoPremiuns.css";

// Importa o componente dos cards
import CardsPremiunsContrato from "./CardsPremiunsContrato";

const PremiumContratante = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [animate, setAnimate] = useState(false); // Estado para animação

  // Fecha com Esc e trava o scroll do fundo
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      setAnimate(true); // dispara a animação
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "auto";
      setAnimate(false);
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen]);

  return (
    <>
      {/* Botão principal */}
      <button
        className="premium-btn premium-contratante"
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Modos Premium Contratante ✨
      </button>

      {/* Modal fullscreen com animação */}
      {isOpen && (
        <div
          className={`fullscreen-overlay-contratante ${animate ? "fade-in" : ""}`}
        >
          <button
            className="close-fullscreen-btn"
            onClick={() => setIsOpen(false)}
          >
            &times;
          </button>

          {/* Renderiza os cards dentro do modal */}
          <CardsPremiunsContrato />
        </div>
      )}
    </>
  );
};

export default PremiumContratante;
