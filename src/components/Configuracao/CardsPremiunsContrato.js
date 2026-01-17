import React from "react";
import "../../CSS/Setting/cardsPremiunsContrato.css";

import "../../CSS/CardsContrato/variables.css"
import "../../CSS/CardsContrato/reset.css"
import "../../CSS/CardsContrato/container.css"
import "../../CSS/CardsContrato/header.css"
import "../../CSS/CardsContrato/gridCards.css"
import "../../CSS/CardsContrato/card.css"
import "../../CSS/CardsContrato/cardHeader.css"
import "../../CSS/CardsContrato/cardBody.css"
import "../../CSS/CardsContrato/buttons.css"
import "../../CSS/CardsContrato/badgGarantia.css"
import "../../CSS/CardsContrato/responsividade.css"

const CardsPremiunsContrato = () => {
  const planos = [
    {
      id: "bronze",
      titulo: "Plano Bronze 🥉 – Visibilidade Básica",
      preco: "10,90",
      periodo: "/mês",
      descricao: "Para quem está começando ou pega poucos serviços",
      beneficios: [
        "Perfil ativo no app",
        "Pode receber propostas",
        "Mensagens limitadas",
        "Aparece nas buscas padrão",
        "Selos básicos"
      ],
      selos: {
        verde: ["Serviço recorrente"],
        amarelo: ["Cliente confiável"],
        vermelho: ["Trabalho pausado"]
      }
    },
    {
      id: "prata",
      titulo: "Plano Prata 🥈 – Profissional ⭐ (Mais vendido)",
      preco: "R$ 20,00",
      periodo: "/mês",
      descricao: "Para quem quer ser contratada com frequência",
      beneficios: [
        "Perfil aparece primeiro",
        "Destaque visual no perfil",
        "Selo 'verificada'",
        "Mensagens ilimitadas",
        "Prioridade média no algoritmo",
        "Pode responder primeiro às propostas"
      ],
      selos: {
        verde: ["Serviço recorrente", "Poucas vagas", "Disponível a partir de amanhã", "Horário flexível"],
        amarelo: ["Cliente confiável", "Bom trabalhador", "Contratada com frequência"],
        vermelho: ["Não aceito serviço hoje", "Trabalho pausado"]
      },
      descontos: [
        "3 meses: R$ 27,90 → R$ 9,30/mês",
        "6 meses: R$ 49,90 → R$ 8,30/mês"
      ],
      destaque: true
    },
    {
      id: "dourado",
      titulo: "Plano Dourado 🥇 – Top Profissional 🚀",
      preco: "R$ 50,00",
      periodo: "/mês",
      descricao: "Para quem quer lotar a agenda",
      beneficios: [
        "Prioridade máxima nas buscas",
        "Selo 'Profissional Premium'",
        "Destaque visual avançado (borda dourada + animação)",
        "Mensagens ilimitadas",
        "Estatísticas avançadas (visualizações, cliques)",
        "Notificação antecipada de novos pedidos",
        "Profissionais aparecem em 'recomendados'"
      ],
      selos: {
        verde: ["Serviço recorrente", "Poucas vagas", "Disponível a partir de amanhã", "Horário flexível"],
        amarelo: ["Cliente confiável", "Bom trabalhador", "Contratada com frequência", "Profissional pontual", "Atendimento excelente"],
        vermelho: ["Agenda cheia", "Voltarei em breve"]
      }
    }
  ];

  return (
    <div className="premium-container">
      <div className="premium-header">
        <h1>Escolha seu Plano</h1>
        <p>Destaque-se e conquiste mais oportunidades</p>
      </div>

      <div className="cards-grid">
        {planos.map((plano) => (
          <div key={plano.id} className={`card-wrapper ${plano.destaque ? "destaque" : ""}`}>
            {plano.destaque && <div className="badge-popular">Mais Vendido</div>}

            <div className={`card card-${plano.id}`}>
              {/* Header */}
              <div className="card-header">
                <h2>{plano.titulo}</h2>
                <div className="preco-container">
                  <span className="preco">{plano.preco}</span>
                  {plano.periodo && <span className="periodo">{plano.periodo}</span>}
                  {plano.precoOpcional && <span className="preco-opcional"> ({plano.precoOpcional})</span>}
                </div>
              </div>

              {/* Body */}
              <div className="card-body">
                <p className="descricao">{plano.descricao}</p>

                {/* Benefícios */}
                <div className="secao-beneficios">
                  <h3>✓ Benefícios</h3>
                  <ul>
                    {plano.beneficios.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                </div>

                {/* Selos */}
                <div className="secao-selos">
                  <h3>Selos Disponíveis</h3>
                  {plano.selos.verde.length > 0 && (
                    <div className="selo-linha">
                      <span className="selo-dot verde"></span>
                      <span>{plano.selos.verde.join(", ")}</span>
                    </div>
                  )}
                  {plano.selos.amarelo.length > 0 && (
                    <div className="selo-linha">
                      <span className="selo-dot amarelo"></span>
                      <span>{plano.selos.amarelo.join(", ")}</span>
                    </div>
                  )}
                  {plano.selos.vermelho.length > 0 && (
                    <div className="selo-linha">
                      <span className="selo-dot vermelho"></span>
                      <span>{plano.selos.vermelho.join(", ")}</span>
                    </div>
                  )}
                </div>

                {/* Descontos */}
                {plano.descontos && (
                  <div className="secao-descontos">
                    <h4>💰 Descontos</h4>
                    {plano.descontos.map((d, idx) => (
                      <p key={idx}>{d}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Botão */}
              <div className="card-footer">
                <button className="btn-assinar">Assinar Agora</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="garantia">
        <span className="garantia-icone">🔒</span>
        <span>Cancele quando quiser • Sem fidelidade</span>
      </div>
    </div>
  );
};

export default CardsPremiunsContrato;
