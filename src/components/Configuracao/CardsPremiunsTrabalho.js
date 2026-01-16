// CardsPremiumTrabalho.jsx
import React from "react";
import "../../CSS/Setting/cardsPremiumTrabalho.css";

const CardsPremiumTrabalho = () => {
  const planos = [
    {
      id: "bronze",
      titulo: "Modo Essencial 🥉",
      preco: "Grátis",
      precoOpcional: "(ou R$ 9,90 opcional)",
      descricao: "Para quem está começando ou pega poucos serviços.",
      beneficios: [
        "Perfil ativo no app",
        "Pode receber propostas",
        "Mensagens limitadas",
        "Aparece nas buscas padrão"
      ],
      selos: {
        verde: ["Serviço recorrente"],
        amarelo: ["Cliente confiável"],
        vermelho: ["Trabalho pausado"]
      }
    },
    {
      id: "prata",
      titulo: "Modo Pro ⭐",
      preco: "R$ 15,00",
      periodo: "/mês",
      descricao: "Para quem quer ser contratado com frequência.",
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
        "3 meses: R$ 27,90 (R$ 9,30/mês)",
        "6 meses: R$ 49,90 (R$ 8,30/mês)"
      ],
      destaque: true
    },
    {
      id: "dourado",
      titulo: "Modo Premium ⭐🏆",
      preco: "R$ 29,90",
      periodo: "/mês",
      descricao: "Para quem quer lotar a agenda.",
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
          <div key={plano.id} className={`card-wrapper ${plano.destaque ? 'destaque' : ''}`}>
            {plano.destaque && (
              <div className="badge-popular">Mais Popular</div>
            )}

            <div className={`card card-${plano.id}`}>
              {/* Header */}
              <div className="card-header">
                <h2>{plano.titulo}</h2>
                <div className="preco-container">
                  <span className="preco">{plano.preco}</span>
                  {plano.periodo && <span className="periodo">{plano.periodo}</span>}
                </div>
                {plano.precoOpcional && (
                  <span className="preco-opcional">{plano.precoOpcional}</span>
                )}
              </div>

              {/* Body */}
              <div className="card-body">
                <p className="descricao">{plano.descricao}</p>

                {/* Benefícios */}
                <div className="secao-beneficios">
                  <h3>✓ Benefícios</h3>
                  <ul>
                    {plano.beneficios.map((beneficio, idx) => (
                      <li key={idx}>{beneficio}</li>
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
                    <br />
                    <h4>💰 Descontos</h4>
                    {plano.descontos.map((desconto, idx) => (
                      <p key={idx}>{desconto}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Botão */}
              <div className="card-footer">
                <br />
                <button className="btn-assinar">Assinar Agora</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Garantia */}
      <div className="garantia">
        <span className="garantia-icone">🔒</span>
        <span>Cancele quando quiser • Sem fidelidade</span>
      </div>
    </div>
  );
};

export default CardsPremiumTrabalho;