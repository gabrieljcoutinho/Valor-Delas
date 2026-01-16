import React, { useState } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumContratante.css";
import "../../CSS/Setting/modalPremium.css";

const PremiumContratante = () => {
  // Estado para controlar se a tela (modal) está aberta
  const [isOpen, setIsOpen] = useState(false);

  // Função para abrir/fechar
  const toggleModal = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Botão Principal */}
      <button
        className="premium-btn premium-contratante"
        type="button"
        onClick={toggleModal}
      >
        Modos Premiuns Contratante ✨
      </button>

      {/* Tela Branca (Modal) */}
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            {/* Botão de fechar no canto superior direito */}
            <button className="close-btn" onClick={toggleModal}>
              &times;
            </button>

            <h2>Tudo sobre o Premium</h2>
            <p>Aqui você coloca o conteúdo que deseja exibir.</p>
          </div>
        </div>
      )}
    </>
  );
};

export default PremiumContratante;