import React, { useState, useEffect } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumContratante.css";
import "../../CSS/PremiumModalContratante/index.css"

const PremiumContratante = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Fecha com a tecla Esc e trava o scroll do fundo
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === "Escape") setIsOpen(false); };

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
      {/* Botão Principal */}
      <button
        className="premium-btn premium-contratante"
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Modos Premiuns Contratante ✨
      </button>

      {/* Tela Branca (Modal Fullscreen) */}
      {isOpen && (
        <div className="fullscreen-overlay-contratante">
          {/* Botão de fechar no canto superior direito */}
          <button className="close-fullscreen-btn" onClick={() => setIsOpen(false)}>
            &times;
          </button>

          <div className="conteudo-contratante">
            <h2>Tudo sobre o Premium Contratante</h2>
            <p>Destaque suas vagas e encontre os melhores profissionais rapidamente.</p>

            {/* Espaço para seus futuros cards ou informações */}
            <div className="info-premium-box">
              <p>✨ Benefício 1: Suas vagas no topo</p>
              <p>✨ Benefício 2: Filtros avançados</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PremiumContratante;