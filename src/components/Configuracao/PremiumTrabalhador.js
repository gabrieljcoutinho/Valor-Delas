import { useState } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumTrabalhador.css";
import "../../CSS/Setting/fundoPremiumTrabalhar.css";

const PremiumTrabalhador = () => {
  const [abertoTrabalhador, setAbertoTrabalhador] = useState(false);

  return (
    <>
      {/* BOTÃO */}
      <button
        className="premium-btn premium-trabalhador"
        type="button"
        onClick={() => setAbertoTrabalhador(true)}
      >
        Modos Premium Trabalhador ✨
      </button>

      {/* TELA BRANCA FULLSCREEN */}
      {abertoTrabalhador && (
        <div className="premium-trabalhador-fullscreen">
          <button
            className="close-btn-trabalhador"
            onClick={() => setAbertoTrabalhador(false)}
          >
            ✖
          </button>

          <div className="premium-trabalhador-content">
            <h1>Modo Premium Trabalhador</h1>
            <p>Ganhe mais visibilidade e prioridade nas contratações.</p>

            <ul>
              <li>✔ Perfil em destaque</li>
              <li>✔ Mais propostas</li>
              <li>✔ Prioridade nas buscas</li>
            </ul>

            <button className="assinar-btn-trabalhador">
              Assinar Premium
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PremiumTrabalhador;
