import React, { useState } from "react";

// ===== IMPORTS DE CSS =====
import "../../CSS/CardsTrabalho/variables.css";
import "../../CSS/CardsTrabalho/reset.css";
import "../../CSS/CardsTrabalho/container.css";
import "../../CSS/CardsTrabalho/header.css";
import "../../CSS/CardsTrabalho/gridCards.css";
import "../../CSS/CardsTrabalho/card.css";
import "../../CSS/CardsTrabalho/cardHeader.css";
import "../../CSS/CardsTrabalho/cardBody.css";
import "../../CSS/CardsTrabalho/buttons.css";
import "../../CSS/CardsTrabalho/badgGarantia.css";
import "../../CSS/CardsTrabalho/animacaoAssinado.css";
import "../../CSS/CardsTrabalho/responsividade.css";
import "../../CSS/CardsTrabalho/medalhas.css";

// ===== IMPORTS DE CSS ESPECÍFICOS =====
import "../../CSS/CardsTrabalho/planoBronze.css";
import "../../CSS/CardsTrabalho/planoPrata.css";

// ===== IMAGENS =====
import imgBronze from "../../imgs/Medalhas/medalhaBronze.png";
import imgPrata from "../../imgs/Medalhas/medalhaPrata.png";
import imgDourado from "../../imgs/Medalhas/medalhaOuro.png";

// ===== DADOS DOS PLANOS =====
const planos = [
  {
    id: "bronze",
    titulo: "Visibilidade básica 🥉",
    subtitulo: "Início Rápido",
    preco: "R$ 10,00",
    periodo: "/mês",
    img: imgBronze,
    descricao: "Para quem está começando ou pega poucos serviços.",
    beneficios: [
      "10 mensagens/dia",
      "Prioridade na busca",
      "Busca padrão",
      "Pode solicitar 3 trabalho por mês",
      "Medalha Bronze no perfil"
    ],
    selos: { verde: ["Recorrente"], amarelo: ["Confiável"], vermelho: ["Pausado"] },
  },
  {
    id: "prata",
    titulo: "Profissional 🥈",
    subtitulo: "Mais Contratações",
    preco: "R$ 15,00",
    periodo: "/mês",
    img: imgPrata,
    destaque: true,
    descricao: "Para quem quer ser contratado com frequência.",
    beneficios: [
      "20 mensagens/dia",
      "Todos os planos de fundo desbloqueados",
      "Pode solicitar 5 trabalho por mês",
      "Medalha Prata no perfil"
    ],
    selos: { verde: ["Recorrente", "Flexível"], amarelo: ["Bom trabalhador"], vermelho: ["Pausado"] },
  },
  {
    id: "dourado",
    titulo: "Top Profissional 🥇",
    subtitulo: "Agenda Lotada",
    preco: "R$ 32,00",
    periodo: "/mês",
    img: imgDourado,
    descricao: "Para quem quer lotar a agenda de vez.",
    beneficios: [
      "Mensagens ilimitadas",
      "Profissional Premium",
      "Borda exclusiva",
      "Pode solicitar trabalho ilimitados por mês",
      "Medalha de Ouro no perfil"
    ],
    selos: { verde: ["Disponível"], amarelo: ["Excelente"], vermelho: ["Agenda cheia"] },
  },
];

// ===== COMPONENTE =====
const CardsPremiumTrabalho = () => {
  const [planoAssinado, setPlanoAssinado] = useState(null);

  return (
    <div className="premium-container" id="trabalho-scope">
      {/* HEADER */}
      <div className="premium-header">
        <h1>Escolha seu Plano de Trabalho</h1>
        <p>Aumente sua visibilidade e ganhe mais clientes</p>
      </div>

      {/* GRID DE CARDS */}
      <div className="cards-grid">
        {planos.map((plano) => {
          const isAssinado = planoAssinado === plano.id;

          return (
            <div
              key={plano.id}
              className={`card-wrapper ${plano.destaque ? "destaque" : ""}`}
              style={{ position: 'relative' }}
            >
              {/* BADGE DE DESTAQUE */}
              {plano.destaque && <div className="badge-popular">Destaque</div>}

              {/* MEDALHA FIXA QUANDO ATIVADO */}
              {isAssinado && (
                <div className="medalha-container-fixo">
                  <img src={plano.img} alt="Medalha" className="medalha-img-animada" />
                </div>
              )}

              {/* CARD */}
              <div className={`card card-${plano.id} ${isAssinado ? "card-ativo-flash" : ""}`}>
                <div className="card-header">
                  <h2>{plano.titulo}</h2>
                  <small className="sub-plano">{plano.subtitulo}</small>
                  <div className="preco-container">
                    <span className={`preco
                      ${plano.id === "bronze" ? "bronze-preco" : ""}
                      ${plano.id === "prata" ? "prata-preco" : ""}`}
                    >
                      {plano.preco}
                    </span>
                    <span className="periodo">{plano.periodo}</span>
                  </div>
                </div>

                <div className="card-body">
                  <p className="descricao">{plano.descricao}</p>

                  <div className="secao-beneficios">
                    <h3>✓ Vantagens</h3>
                    <ul>
                      {plano.beneficios.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>

                  <div className="secao-selos">
                    <h3>Selos Inclusos</h3>
                    {Object.entries(plano.selos).map(([cor, lista]) => (
                      <div key={cor} className="selo-linha">
                        <span className={`selo-dot ${cor}`}></span>
                        <span>{lista.join(", ")}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-footer">
                  <button
                    className={`btn-assinar ${isAssinado ? "btn-sucesso" : ""}`}
                    onClick={() => setPlanoAssinado(plano.id)}
                    disabled={isAssinado}
                  >
                    {isAssinado ? "✓ ATIVADO" : "Ativar Modo"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* GARANTIA */}
      <div className="garantia">
        <span className="garantia-icone">🛡️</span>
        <span>Ambiente Seguro • Alteração simples de plano</span>
      </div>
    </div>
  );
};

export default CardsPremiumTrabalho;
