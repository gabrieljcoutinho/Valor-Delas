import React, { useState } from "react";

// Importações originais
import "../../CSS/CardsContrato/variables.css";
import "../../CSS/CardsContrato/reset.css";
import "../../CSS/CardsContrato/container.css";
import "../../CSS/CardsContrato/header.css";
import "../../CSS/CardsContrato/gridCards.css";
import "../../CSS/CardsContrato/card.css";
import "../../CSS/CardsContrato/cardHeader.css";
import "../../CSS/CardsContrato/cardBody.css";
import "../../CSS/CardsContrato/buttons.css";
import "../../CSS/CardsContrato/badgGarantia.css";
import "../../CSS/CardsContrato/animacaoAssinado.css";
import "../../CSS/CardsContrato/responsividade.css";

const planosContrato = [
  { id: "bronze", titulo: "Plano Bronze 🥉", preco: "R$ 10,00", periodo: "/mês", beneficios: ["10 Mensagens/dia", "Buscas padrão"], selos: { verde: ["Recorrente"], amarelo: ["Confiável"], vermelho: [] } },
  { id: "prata", titulo: "Plano Prata 🥈", preco: "R$ 20,00", periodo: "/mês", destaque: true, beneficios: ["Aparece primeiro", "Selo Verificada"], selos: { verde: ["Vagas"], amarelo: ["Frequente"], vermelho: [] } },
  { id: "dourado", titulo: "Plano Dourado 🥇", preco: "R$ 50,00", periodo: "/mês", beneficios: ["Prioridade máxima", "Mensagens ilimitadas"], selos: { verde: ["Disponível"], amarelo: ["Excelente"], vermelho: [] } }
];

const CardsPremiunsContrato = () => {
  const [planoAssinado, setPlanoAssinado] = useState(null);

  return (
    <div className="premium-container"> {/* CLASSE ORIGINAL MANTIDA */}
      <div className="premium-header">
        <h1>Escolha seu Plano</h1>
        <p>Conquiste mais oportunidades</p>
      </div>

      <div className="cards-grid">
        {planosContrato.map((plano) => {
          const isAssinado = planoAssinado === plano.id;
          return (
            <div key={plano.id} className={`card-wrapper ${plano.destaque ? "destaque" : ""}`}>
              <div className={`card card-${plano.id} ${isAssinado ? "card-ativo-flash" : ""}`}>
                <div className="card-header">
                  <h2>{plano.titulo}</h2>
                  <div className="preco-container">
                    <span className="preco">{plano.preco}</span>
                  </div>
                </div>
                <div className="card-body">
                  <ul>{plano.beneficios.map((b, idx) => <li key={idx}>{b}</li>)}</ul>
                </div>
                <div className="card-footer">
                  <button
                    className={`btn-assinar ${isAssinado ? "btn-sucesso" : ""}`}
                    onClick={() => setPlanoAssinado(plano.id)}
                    disabled={isAssinado}
                  >
                    {isAssinado ? "✓ ASSINADO" : "Assinar Agora"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CardsPremiunsContrato;