import { useState } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumTrabalhador.css";
import "../../CSS/Setting/fundoPremiumTrabalhar.css";
import "../../CSS/Setting/modalPremiuns.css";

const PremiumTrabalhador = () => {
  // Estado para controlar a abertura da tela cheia
  const [showTela, setShowTela] = useState(false);

  const abrirTela = () => setShowTela(true);
  const fecharTela = () => setShowTela(false);

  return (
    <div>
      {/* Botão que ativa a tela */}
      <button
        className="premium-btn premium-trabalhador"
        onClick={abrirTela}
        type="button"
      >
        Modos Premiuns Trabalhador 🛠️
      </button>

      {/* Tela Branca 100% */}
      {showTela && (
        <div className="full-screen-white">
          {/* Botão de Fechar no Canto Superior Direito */}
          <button className="close-full-screen" onClick={fecharTela}>
            &times;
          </button>

          <div className="conteudo-premium">
            <h1>Premium Trabalhador</h1>
            <p>Aqui você detalha todas as vantagens para o trabalhador...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PremiumTrabalhador;