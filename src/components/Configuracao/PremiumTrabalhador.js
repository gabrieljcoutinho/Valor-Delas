import { useState, useEffect } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumTrabalhador.css";
import "../../CSS/PremiumModal/modalPremiumTrabalhador.css";

const PremiumTrabalhador = () => {
  const [showTela, setShowTela] = useState(false);

  // Bloqueia o scroll da página de fundo quando a tela branca abre
  useEffect(() => {
    if (showTela) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => (document.body.style.overflow = "auto");
  }, [showTela]);

  return (
    <div className="container-premium-botao">
      {/* Botão Principal */}
      <button
        className="premium-btn premium-trabalhador"
        onClick={() => setShowTela(true)}
        type="button"
      >
        Modos Premiuns Trabalhador 🛠️
      </button>

      {/* Tela Branca Sobre Tudo */}
      {showTela && (
        <div className="full-screen-white-overlay">

          {/* Botão de Fechar no Canto Superior Direito */}
          <button
            className="close-full-screen-btn"
            onClick={() => setShowTela(false)}
            title="Fechar"
          >
            &times;
          </button>

          {/* Conteúdo Centralizado */}
          <div className="conteudo-premium-central">
            <h1>Premium Trabalhador</h1>
            <p>Aqui você detalha todas as vantagens para o trabalhador...</p>
            <div className="placeholder-cards">
              {/* Exemplo de conteúdo extra */}
              <div className="card-exemplo">Plano Mensal</div>
              <div className="card-exemplo">Plano Anual</div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default PremiumTrabalhador;