import { useState } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumContratante.css";
import "../../CSS/Setting/fundoPremium.css";

const PremiumContratante = () => {
  const [aberto, setAberto] = useState(false);

  return (
    <>
      <button
        className="premium-btn premium-contratante"
        type="button"
        onClick={() => setAberto(true)}
      >
        Modos Premium Contratante ✨
      </button>

      {aberto && (
        <div className="premium-fullscreen">
          <button className="close-btn" onClick={() => setAberto(false)}>
            ✖
          </button>

          <div className="premium-content">
            <h1>Modo Premium Contratante</h1>
            <p>Recursos exclusivos para quem contrata.</p>
          </div>
        </div>
      )}
    </>
  );
};

export default PremiumContratante;
