// CardsPremiumTrabalho.jsx
import React, { useState } from "react";
import "../../CSS/Setting/cardsPremiunsContrato.css"; // supondo que o CSS com o flash está aqui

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
        "Prioridade média no algoritmo",
        "Pode responder primeiro às propostas",
            "Medalha de Prata no perfil"
      ],
      selos: {
        verde: ["Serviço recorrente", "Poucas vagas", "Disponível a partir de amanhã", "Horário flexível"],
        amarelo: ["Cliente confiável", "Bom trabalhador", "Contratada com frequência"],
        vermelho: ["Não aceito serviço hoje", "Trabalho pausado"],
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
        "Destaque visual avançado (borda dourada)",
        "Mensagens ilimitadas",
        "Profissionais aparecem em 'recomendados'",
            "Medalha de Ouro no perfil"
      ],
      selos: {
        verde: ["Serviço recorrente", "Poucas vagas", "Disponível a partir de amanhã", "Horário flexível"],
        amarelo: ["Cliente confiável", "Bom trabalhador", "Contratada com frequência", "Profissional pontual", "Atendimento excelente"],
        vermelho: ["Agenda cheia", "Voltarei em breve"],
      },
    },
  ];

  const [planoAssinado, setPlanoAssinado] = useState(null);

  const handleAssinar = (id) => {
    setPlanoAssinado(id);
  };

  return (
    <div className="premium-container">
      <div className="premium-header">
        <h1>Escolha seu Plano</h1>
        <p>Destaque-se e conquiste mais oportunidades</p>
      </div>

      <div className="cards-grid">
        {planos.map((plano) => {
          const isAssinado = planoAssinado === plano.id;

          return (
            <div
              key={plano.id}
              className={`card-wrapper ${plano.destaque ? "destaque" : ""} ${isAssinado ? "card-ativo-flash" : ""}`}
            >
              {plano.destaque && <div className="badge-popular">Mais Popular</div>}

              <div className={`card card-${plano.id}`}>
                <div className="card-header">
                  <h2>{plano.titulo}</h2>
                  <div className="preco-container">
                    <span className="preco">{plano.preco}</span>
                    {plano.periodo && <span className="periodo">{plano.periodo}</span>}
                  </div>
                </div>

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
                </div>

                <div className="card-footer">
                  <button
                    className={`btn-assinar ${isAssinado ? "btn-sucesso" : ""}`}
                    onClick={() => handleAssinar(plano.id)}
                  >
                    {isAssinado ? "ASSINADO" : "Assinar Agora"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="garantia">
        <span className="garantia-icone">🔒</span>
        <span>Cancele quando quiser • Sem fidelidade</span>
      </div>
    </div>
  );
};

export default CardsPremiumTrabalho;
