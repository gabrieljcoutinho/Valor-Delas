import React, { useState, useEffect } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumContratante.css";
import "../../CSS/OverlayModoPremiumContratante/overlayBtnPremiunsModo.css";
import "../../CSS/OverlayModoPremiumContratante/modosPremiunsDivs.css";

const PremiumContratante = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Fecha com Esc e trava o scroll do fundo
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "auto";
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

      {/* Modal fullscreen */}
      {isOpen && (
        <div className="fullscreen-overlay-contratante">
          <button
            className="close-fullscreen-btn"
            onClick={() => setIsOpen(false)}
          >
            &times;
          </button>


          <div className="flexboxModosPremiuns">

            <div className="div1">
sadfas
            </div>

                        <div className="div2">
sadfas
            </div>

                        <div className="div2">
sadfas
            </div>

          </div>



        </div>
      )}
    </>
  );
};

export default PremiumContratante;
