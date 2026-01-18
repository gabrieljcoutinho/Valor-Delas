import React, { useState } from "react";
// Certifique-se de criar este arquivo CSS específico
import "../../CSS/CardsTrabalho/CardsPremiumTrabalho.css";

const CardsPremiumTrabalho = () => {
  const planos = [
    {
      id: "bronze",
      titulo: "Modo Essencial 🥉",
      preco: "R$: 10,00",
      periodo: "/mês",
      descricao: "Para quem está começando ou pega poucos serviços.",
      beneficios: [
        "Mensagens limitadas (10/dia)",
        "Fotos e arquivos bloqueados",
        "Aparece nas buscas padrão",
        "Medalha de Bronze no perfil"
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
      preco: "R$ 15,00",
      periodo: "/mês",
      descricao: "Para quem quer ser contratado com frequência.",
      beneficios: [
        "Perfil aparece primeiro",
        "Destaque visual no perfil",
        "Selo 'verificada'",
        "Mensagens limitadas (20/dia)",
        "Fotos e arquivos desbloqueados",
        "Medalha de Prata no perfil"
      ],
      selos: {
        verde: ["Serviço recorrente", "Horário flexível"],
        amarelo: ["Bom trabalhador", "Contratada com frequência"],
        vermelho: ["Trabalho pausado"],
      },
      destaque: true,
    },
    {
      id: "dourado",
      titulo: "Modo Premium ⭐🏆",
      preco: "R$ 32,00",
      periodo: "/mês",
      descricao: "Para quem quer lotar a agenda.",
      beneficios: [
        "Prioridade máxima nas buscas",
        "Selo 'Profissional Premium'",
        "Destaque visual avançado",
        "Mensagens ilimitadas",
        "Medalha de Ouro no perfil"
      ],
      selos: {
        verde: ["Disponível amanhã", "Horário flexível"],
        amarelo: ["Profissional pontual", "Atendimento excelente"],
        vermelho: ["Agenda cheia"],
      },
    },
  ];

  const [planoAssinado, setPlanoAssinado] = useState(null);

  return (
    <div className="trabalhador-premium-container">
      <div className="trabalhador-premium-header">
        <h1>Escolha seu Plano</h1>
        <p>Destaque-se e conquiste mais oportunidades</p>
      </div>

      <div className="trabalhador-cards-grid">
        {planos.map((plano) => {
          const isAssinado = planoAssinado === plano.id;

          return (
            <div
              key={plano.id}
              className={`trabalhador-card-wrapper ${plano.destaque ? "trabalhador-destaque" : ""}`}
            >
              {plano.destaque && <div className="trabalhador-badge-popular">Mais Popular</div>}

              <div className={`trabalhador-card trabalhador-card-${plano.id} ${isAssinado ? "trabalhador-ativo-flash" : ""}`}>
                <div className="trabalhador-card-header">
                  <h2>{plano.titulo}</h2>
                  <div className="trabalhador-preco-container">
                    <span className="trabalhador-preco">{plano.preco}</span>
                    <span className="trabalhador-periodo">{plano.periodo}</span>
                  </div>
                </div>

                <div className="trabalhador-card-body">
                  <p className="trabalhador-descricao">{plano.descricao}</p>

                  <div className="trabalhador-secao-beneficios">
                    <h3>✓ Benefícios</h3>
                    <ul>
                      {plano.beneficios.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="trabalhador-secao-selos">
                    <h3>Selos Disponíveis</h3>
                    {Object.entries(plano.selos).map(([cor, lista]) => (
                      lista.length > 0 && (
                        <div key={cor} className="trabalhador-selo-linha">
                          <span className={`trabalhador-selo-dot trabalhador-dot-${cor}`}></span>
                          <span>{lista.join(", ")}</span>
                        </div>
                      )
                    ))}
                  </div>
                </div>

                <div className="trabalhador-card-footer">
                  <button
                    className={`trabalhador-btn-assinar ${isAssinado ? "trabalhador-btn-sucesso" : ""}`}
                    onClick={() => setPlanoAssinado(plano.id)}
                    disabled={isAssinado}
                  >
                    {isAssinado ? "ASSINADO" : "Assinar Agora"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="trabalhador-garantia">
        <span>🔒 Cancele quando quiser • Sem fidelidade</span>
      </div>
    </div>
  );
};

export default CardsPremiumTrabalho;