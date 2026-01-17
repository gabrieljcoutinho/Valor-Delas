import { useState, useEffect } from "react";
import "../../CSS/Setting/btns/btnPremium.css";
import "../../CSS/Setting/btns/btnPremiumTrabalhador.css";
import "../../CSS/OverlayModoPremiumTrabalhador/overlayFullScreen.css";
import "../../CSS/OverlayModoPremiumTrabalhador/aniamacaoAbrirModoPremium.css";

import CardsPremiunsTrabalho from "../../components/Configuracao/CardsPremiunsTrabalho";

const PremiumTrabalhador = () => {
  const [showTela, setShowTela] = useState(false);
  const [animate, setAnimate] = useState(false); // controla animação

  // Bloqueia o scroll da página de fundo e animação
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };

    if (showTela) {
      document.body.style.overflow = "hidden";
      setAnimate(true); // animação de entrada
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [showTela]);

  const closeModal = () => {
    setAnimate(false); // dispara animação de saída
    setTimeout(() => {
      setShowTela(false); // remove do DOM após animação
    }, 400); // tempo igual ao transition no CSS
  };

  return (
    <div className="container-premium-botao">
      {/* Botão Principal */}
      <button
        className="premium-btn premium-trabalhador"
        onClick={() => setShowTela(true)}
        type="button"
      >
        Modo Premium Trabalhador 🛠️
      </button>

      {/* Tela Branca Sobre Tudo */}
      {showTela && (
        <div
          className={`full-screen-white-overlay ${animate ? "fade-in" : "fade-out"}`}
        >
          {/* Botão de Fechar no Canto Superior Direito */}
          <button
            className="close-full-screen-btn"
            onClick={closeModal}
            title="Fechar"
          >
            &times;
          </button>

          {/* Conteúdo Centralizado */}
          <div className="conteudo-premium-central">
            <CardsPremiunsTrabalho />
          </div>
        </div>
      )}
    </div>
  );
};

export default PremiumTrabalhador;
