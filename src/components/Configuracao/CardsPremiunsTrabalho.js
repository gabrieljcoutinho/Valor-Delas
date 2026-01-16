import React from "react";
import "../../CSS/Setting/cardsPremiumTrabalho.css"; // Certifique-se de que o caminho está correto

const CardsPremiumTrabalho = () => {
  const planos = [
    {
      id: "bronze",
      titulo: "Modo Essencial 🥉",
      preco: "Grátis",
      precoOpcional: "(ou R$ 9,90 opcional)",
      descricao: "Para quem está começando ou pega poucos serviços.",
      beneficios: ["Perfil ativo no app", "Pode receber propostas", "Mensagens limitadas", "Buscas padrão"],
      selos: { verde: ["Serviço recorrente"], amarelo: ["Cliente confiável"], vermelho: ["Trabalho pausado"] }
    },
    {
      id: "prata",
      titulo: "Modo Pro ⭐",
      preco: "R$ 15,00",
      periodo: "/mês",
      descricao: "Para quem quer ser contratado com frequência.",
      beneficios: ["Perfil no topo", "Selo 'verificada'", "Mensagens ilimitadas", "Prioridade média", "Resposta imediata"],
      selos: { verde: ["Recorrente", "Disponível"], amarelo: ["Bom trabalhador"], vermelho: ["Pausado"] },
      descontos: ["3 meses: R$ 27,90", "6 meses: R$ 49,90"],
      destaque: true
    },
    {
      id: "dourado",
      titulo: "Modo Premium ⭐🏆",
      preco: "R$ 29,90",
      periodo: "/mês",
      descricao: "Para quem quer lotar a agenda com prioridade.",
      beneficios: ["Prioridade Máxima", "Selo Profissional Premium", "Borda animada", "Estatísticas", "Recomendados"],
      selos: { verde: ["Vagas abertas", "Flexível"], amarelo: ["Excelente", "Pontual"], vermelho: ["Agenda cheia"] }
    }
  ];

  return (
    <div className="premium-container">
      <header className="premium-header">
        <h1>Escolha seu Plano</h1>
        <p>Aumente sua visibilidade e conquiste mais clientes hoje mesmo.</p>
      </header>

      <div className="cards-grid">
        {planos.map((plano) => (
          <div key={plano.id} className={`card-wrapper ${plano.destaque ? 'destaque' : ''}`}>
            {plano.destaque && <div className="badge-popular">MAIS POPULAR</div>}

            <div className={`card card-${plano.id}`}>
              <div className="card-header">
                <h2>{plano.titulo}</h2>
                <div className="preco-container">
                  <span className="preco">{plano.preco}</span>
                  {plano.periodo && <span className="periodo">{plano.periodo}</span>}
                </div>
                {plano.precoOpcional && <small className="preco-opcional">{plano.precoOpcional}</small>}
              </div>

              <div className="card-body">
                <p className="descricao">{plano.descricao}</p>

                <div className="secao-beneficios">
                  <h3>Benefícios</h3>
                  <ul>
                    {plano.beneficios.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>

                {plano.descontos && (
                  <div className="secao-descontos">
                    {plano.descontos.map((d, i) => <p key={i}>● {d}</p>)}
                  </div>
                )}
              </div>

              <div className="card-footer">
                <button className="btn-assinar">Assinar Agora</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="garantia">
        <span>🔒 Pagamento Seguro • Cancele quando quiser</span>
      </div>
    </div>
  );
};

export default CardsPremiumTrabalho;