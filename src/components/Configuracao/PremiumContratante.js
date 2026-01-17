import React, { useState, useEffect } from "react";
import "../../CSS/Setting/btns/btnPremium.css";
import "../../CSS/Setting/btns/btnPremiumContratante.css";
import "../../CSS/OverlayModoPremiumContratante/overlayBtnPremiunsModo.css";
import "../../CSS/OverlayModoPremiumContratante/aniamcaoAbrirModoPremiuns.css";

// Importa o componente dos cards
import CardsPremiunsContrato from "./CardsPremiunsContrato";

const PremiumContratante = () => {
  const [isOpen, setIsOpen] = useState(false); // controla se o modal está aberto
  const [animate, setAnimate] = useState(false); // controla animação

  // Fecha com Esc e trava o scroll do fundo
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      setAnimate(true); // dispara animação de entrada
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen]);

  const closeModal = () => {
    setAnimate(false); // dispara animação de saída
    setTimeout(() => {
      setIsOpen(false); // remove do DOM após animação
    }, 400); // tempo igual ao do transition no CSS
  };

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
          className={`fullscreen-overlay-contratante ${animate ? "fade-in" : "fade-out"}`}
        >
          <button
            className="close-fullscreen-btn"
            onClick={closeModal}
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
