import React from "react";

const CardsPremiumTrabalho = () => {
  const planos = [
    {
      id: "bronze",
      titulo: "Modo Essencial 🥉",
      preco: "R$ 10,00",
      periodo: "/mês",
      descricao: "Para quem está começando ou pega poucos serviços.",
      beneficios: [
        "Perfil ativo no app",
        "Mensagens limitadas (10/dia)",
        "Fotos e arquivos bloqueados",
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
        "Mensagens limitadas (20/dia)",
        "Fotos e arquivos desbloqueados",
        "Prioridade média no algoritmo",
        "Pode responder primeiro às propostas"
      ],
      selos: {
        verde: ["Serviço recorrente", "Poucas vagas", "Disponível a partir de amanhã", "Horário flexível"],
        amarelo: ["Cliente confiável", "Bom trabalhador", "Contratada com frequência"],
        vermelho: ["Não aceito serviço hoje", "Trabalho pausado"]
      },
      destaque: true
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
        "Profissionais aparecem em 'recomendados'"
      ],
      selos: {
        verde: ["Serviço recorrente", "Poucas vagas", "Disponível a partir de amanhã", "Horário flexível"],
        amarelo: ["Cliente confiável", "Bom trabalhador", "Contratada com frequência", "Profissional pontual", "Atendimento excelente"],
        vermelho: ["Agenda cheia", "Voltarei em breve"]
      }
    }
  ];

  const coresSelos = ["verde", "amarelo", "vermelho"];

  return (
    <div className="premium-container">
      <div className="premium-header">
        <h1>Escolha seu Plano</h1>
        <p>Destaque-se e conquiste mais oportunidades</p>
      </div>

      <div className="cards-grid">
        {planos.map((plano) => (
          <div key={plano.id} className={`card-wrapper ${plano.destaque ? 'destaque' : ''}`}>
            {plano.destaque && <div className="badge-popular">Mais Popular</div>}

            <div className={`card card-${plano.id}`}>
              {/* Header */}
              <div className="card-header">
                <h2>{plano.titulo}</h2>
                <div className="preco-container">
                  <span className="preco">{plano.preco}</span>
                  {plano.periodo && <span className="periodo">{plano.periodo}</span>}
                </div>
              </div>

              {/* Body */}
              <div className="card-body">
                <p className="descricao">{plano.descricao}</p>

                {/* Benefícios */}
                {plano.beneficios.length > 0 && (
                  <div className="secao-beneficios">
                    <h3>✓ Benefícios</h3>
                    <ul>
                      {plano.beneficios.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                )}

                {/* Selos */}
                <div className="secao-selos">
                  <h3>Selos Disponíveis</h3>
                  {coresSelos.map((cor) =>
                    plano.selos[cor]?.length > 0 ? (
                      <div className="selo-linha" key={cor}>
                        <span className={`selo-dot ${cor}`}></span>
                        <span>{plano.selos[cor].join(", ")}</span>
                      </div>
                    ) : null
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="card-footer">
                <button className="btn-assinar">{plano.destaque ? "Assinar Agora ⭐" : "Assinar Agora"}</button>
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
