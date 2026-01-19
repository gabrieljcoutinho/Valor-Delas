import React, { useState } from "react";

// ===== CSS =====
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
import "../../CSS/CardsContrato/medalhas.css";
import "../../CSS/CardsContrato/precoBronze.css";
import "../../CSS/CardsContrato/precoPrata.css";

// ===== IMAGENS =====
import imgBronze from "../../imgs/Medalhas/medalhaBronze.png";
import imgPrata from "../../imgs/Medalhas/medalhaPrata.png";
import imgDourado from "../../imgs/Medalhas/medalhaOuro.png";

// ===== DADOS DOS PLANOS =====
const planos = [
  {
    id: "bronze",
    titulo: "Plano Bronze 🥉",
    subtitulo: "Visibilidade Básica",
    preco: "R$ 12,00",
    periodo: "/mês",
    img: imgBronze,
    descricao: "Para quem está começando ou contrata poucos serviços",
    beneficios: [
      "10 Mensagens/dia",
      "Prioridade nas buscas",
      "Perfil simples",
      "Pode fechar 3 trabalhos por mês",
      "Medalha de Bronze no perfil",
    ],
    selos: { verde: ["Serviço recorrente"], amarelo: ["Cliente confiável"], vermelho: ["Trabalho pausado"] },
  },
  {
    id: "prata",
    titulo: "Plano Prata 🥈",
    subtitulo: "Profissional ⭐",
    destaque: true,
    preco: "R$ 20,00",
    periodo: "/mês",
    img: imgPrata,
    descricao: "Para quem quer ser contratada com frequência",
    beneficios: [
      "20 Mensagens/dia",
      "Todos os planos de fundo desbloqueados",
      "Pode fechar 5 trabalhos por mês",
      "Medalha de Prata no perfil",
    ],
    selos: { verde: ["Poucas vagas", "Horário flexível"], amarelo: ["Contratada com frequência"], vermelho: ["Trabalho pausado"] },
  },
  {
    id: "dourado",
    titulo: "Plano Dourado 🥇",
    subtitulo: "Top Profissional 🚀",
    preco: "R$ 50,00",
    periodo: "/mês",
    img: imgDourado,
    descricao: "Para quem quer lotar a agenda",
    beneficios: [
      "Mensagens ilimitadas",
      "Recomendados",
      "Pode fechar trabalhos ilimitados por mês",
      "Medalha de Ouro no perfil",
    ],
    selos: { verde: ["Disponível amanhã"], amarelo: ["Atendimento excelente"], vermelho: ["Agenda cheia"] },
  },
];

// ===== COMPONENTE =====
const CardsPremiunsContrato = () => {
  const [planoAssinado, setPlanoAssinado] = useState(null);

  return (
    <div className="premium-container">
      {/* HEADER */}
      <div className="premium-header">
        <h1>Escolha seu Plano</h1>
        <p>Destaque-se e conquiste mais oportunidades</p>
      </div>

      {/* CARDS */}
      <div className="cards-grid">
        {planos.map((plano) => {
          const isAssinado = planoAssinado === plano.id;

          return (
            <div
              key={plano.id}
              className={`card-wrapper ${plano.destaque ? "destaque" : ""}`}
              style={{ position: "relative" }}
            >
              {plano.destaque && <div className="badge-popular">Mais Vendido</div>}

              {/* Medalha fixa se assinado */}
              {isAssinado && (
                <div className="medalha-container-fixo">
                  <img src={plano.img} alt="Medalha" className="medalha-img-animada" />
                </div>
              )}

              <div className={`card card-${plano.id} ${isAssinado ? "card-ativo-flash" : ""}`}>
                {/* HEADER DO CARD */}
                <div className="card-header">
                  <h2>{plano.titulo}</h2>
                  <small className="sub-plano">{plano.subtitulo}</small>

                  <div className="preco-container">
                    <span
                      className={`preco ${
                        plano.id === "bronze"
                          ? "preco-bronze"
                          : plano.id === "prata"
                          ? "preco-prata"
                          : ""
                      }`}
                    >
                      {plano.preco}
                    </span>
                    <span className="periodo">{plano.periodo}</span>
                  </div>
                </div>

                {/* BODY DO CARD */}
                <div className="card-body">
                  <p className="descricao">{plano.descricao}</p>

                  <div className="secao-beneficios">
                    <h3>✓ Benefícios</h3>
                    <ul>
                      {plano.beneficios.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="secao-selos">
                    <h3>Selos Disponíveis</h3>
                    {Object.entries(plano.selos).map(([cor, lista]) =>
                      lista.length > 0 ? (
                        <div key={cor} className="selo-linha">
                          <span className={`selo-dot ${cor}`}></span>
                          <span>{lista.join(", ")}</span>
                        </div>
                      ) : null
                    )}
                  </div>
                </div>

                {/* FOOTER */}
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

      {/* GARANTIA */}
      <div className="garantia">
        <span className="garantia-icone">🔒</span>
        <span>Cancele quando quiser • Sem fidelidade</span>
      </div>
    </div>
  );
};

export default CardsPremiunsContrato;
