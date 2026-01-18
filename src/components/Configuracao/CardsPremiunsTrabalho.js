import React, { useState } from "react";

// ===== CSS =====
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

// ===== IMAGENS DOS PLANOS =====
import imgBronze from "../../imgs/Medalhas/medalhaBronze.png";
import imgPrata from "../../imgs/Medalhas/medalhaPrata.png";
import imgDourado from "../../imgs/Medalhas/medalhaOuro.png";

const CardsPremiumTrabalho = () => {
  const planos = [
    {
      id: "bronze",
      titulo: "Modo Essencial 🥉",
      subtitulo: "Início Rápido",
      preco: "R$ 10,00",
      periodo: "/mês",
      descricao: "Para quem está começando ou pega poucos serviços.",
      beneficios: [
        "Mensagens limitadas (10/dia)",
        "Fotos e arquivos bloqueados",
        "Aparece nas buscas padrão",
        "Medalha de Bronze no perfil",
      ],
      selos: {
        verde: ["Serviço recorrente"],
        amarelo: ["Cliente confiável"],
        vermelho: ["Trabalho pausado"],
      },
    },
    {
      id: "prata",
      titulo: "Modo Pro ⭐",
      subtitulo: "Mais Contratações",
      preco: "R$ 15,00",
      periodo: "/mês",
      descricao: "Para quem quer ser contratado com frequência.",
      beneficios: [
        "Perfil aparece primeiro",
        "Destaque visual no perfil",
        "Selo 'verificada'",
        "Mensagens limitadas (20/dia)",
        "Fotos e arquivos desbloqueados",
        "Medalha de Prata no perfil",
      ],
      selos: {
        verde: ["Serviço recorrente", "Horário flexível"],
        amarelo: ["Bom trabalhador"],
        vermelho: ["Trabalho pausado"],
      },
      destaque: true,
    },
    {
      id: "dourado",
      titulo: "Modo Premium ⭐🏆",
      subtitulo: "Agenda Lotada",
      preco: "R$ 32,00",
      periodo: "/mês",
      descricao: "Para quem quer lotar a agenda.",
      beneficios: [
        "Prioridade máxima nas buscas",
        "Selo 'Profissional Premium'",
        "Borda dourada exclusiva",
        "Mensagens ilimitadas",
        "Medalha de Ouro no perfil",
      ],
      selos: {
        verde: ["Disponível amanhã"],
        amarelo: ["Atendimento excelente"],
        vermelho: ["Agenda cheia"],
      },
    },
  ];

  const imagensPlano = {
    bronze: imgBronze,
    prata: imgPrata,
    dourado: imgDourado,
  };

  const [planoAssinado, setPlanoAssinado] = useState(null);

  const handleAssinar = (id) => setPlanoAssinado(id);

  // ===== POSIÇÕES DIFERENTES PARA CADA IMAGEM =====
  const posicoesImagem = {
    bronze: { top: "240px", left: "850px" },
    prata: { top: "240px", left: "1250px" },
    dourado: { top: "240px", left: "1700px" },
  };

  return (
    <div className="premium-container" id="trabalho-scope">
      {/* ===== HEADER ===== */}
      <div className="premium-header">
        <h1>Escolha seu Plano de Trabalho</h1>
        <p>Aumente sua visibilidade e ganhe mais clientes</p>
      </div>

      {/* ===== IMAGEM DO PLANO ATIVO (APENAS UMA) ===== */}
      {planoAssinado && (
        <img
          src={imagensPlano[planoAssinado]}
          alt={`Plano ${planoAssinado}`}
          className="plano-imagem"
          style={{
            position: "absolute",
            width: "100px",
            height: "120px",
            ...posicoesImagem[planoAssinado],
            transition: "all 0.4s ease",
            zIndex: 999,
          }}
        />
      )}

      {/* ===== CARDS ===== */}
      <div className="cards-grid">
        {planos.map((plano) => {
          const isAssinado = planoAssinado === plano.id;

          return (
            <div
              key={plano.id}
              className={`card-wrapper ${plano.destaque ? "destaque" : ""}`}
            >
              {plano.destaque && <div className="badge-popular">Destaque</div>}

              <div
                className={`card card-${plano.id} ${
                  isAssinado ? "card-ativo-flash" : ""
                }`}
              >
                <div className="card-header">
                  <h2>{plano.titulo}</h2>
                  <small className="sub-plano">{plano.subtitulo}</small>
                  <div className="preco-container">
                    <span className="preco">{plano.preco}</span>
                    <span className="periodo">{plano.periodo}</span>
                  </div>
                </div>

                <div className="card-body">
                  <p className="descricao">{plano.descricao}</p>
                  <div className="secao-beneficios">
                    <h3>✓ Vantagens</h3>
                    <ul>
                      {plano.beneficios.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="secao-selos">
                    <h3>Selos Inclusos</h3>
                    {Object.entries(plano.selos).map(([cor, lista]) =>
                      lista.length ? (
                        <div key={cor} className="selo-linha">
                          <span className={`selo-dot ${cor}`}></span>
                          <span>{lista.join(", ")}</span>
                        </div>
                      ) : null
                    )}
                  </div>
                </div>

                <div className="card-footer">
                  <button
                    className={`btn-assinar ${
                      isAssinado ? "btn-sucesso" : ""
                    }`}
                    onClick={() => handleAssinar(plano.id)}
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

      {/* ===== GARANTIA ===== */}
      <div className="garantia">
        <span className="garantia-icone">🛡️</span>
        <span>Ambiente Seguro • Alteração simples de plano</span>
      </div>
    </div>
  );
};

export default CardsPremiumTrabalho;
