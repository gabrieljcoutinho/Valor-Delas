import { useState } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumContratante.css";
import "../../CSS/Setting/premiumModal.css";

const PremiumContratante = () => {
  const [abrir, setAbrir] = useState(false);

  return (
    <>
      <button
        className="premium-btn premium-contratante"
        type="button"
        onClick={() => setAbrir(true)}
      >
        Modo Premium Contratante ✨
      </button>

      {abrir && (
        <div className="premium-overlay">
          <div className="premium-modal">
            <h2>🌟 Modo Premium Contratante</h2>
            <p>Tenha acesso a recursos exclusivos.</p>

            <ul>
              <li>✔ Destaque no perfil</li>
              <li>✔ Mais visualizações</li>
              <li>✔ Prioridade nas buscas</li>
            </ul>

            <button className="fechar-btn" onClick={() => setAbrir(false)}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PremiumContratante;
