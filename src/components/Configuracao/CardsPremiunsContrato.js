import React, { useState } from "react";
// Importações de CSS mantidas conforme sua estrutura
import "../../CSS/Setting/cardsPremiunsContrato.css";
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

const planos = [
  {
    id: "bronze",
    titulo: "Plano Bronze 🥉",
    subtitulo: "Visibilidade Básica",
    preco: "R$ 10,00",
    periodo: "/mês",
    descricao: "Para quem está começando ou pega poucos serviços",
    beneficios: ["10 Mensagens/dia", "Buscas padrão", "Perfil simples"],
    selos: { verde: ["Serviço recorrente"], amarelo: ["Cliente confiável"], vermelho: ["Trabalho pausado"] },
  },
  {
    id: "prata",
    titulo: "Plano Prata 🥈",
    subtitulo: "Profissional ⭐",
    destaque: true,
    preco: "R$ 20,00",
    periodo: "/mês",
    descricao: "Para quem quer ser contratada com frequência",
    beneficios: ["Aparece primeiro", "Selo 'Verificada'", "Fotos desbloqueadas"],
    selos: { verde: ["Poucas vagas", "Horário flexível"], amarelo: ["Contratada com frequência"], vermelho: ["Trabalho pausado"] },
  },
  {
    id: "dourado",
    titulo: "Plano Dourado 🥇",
    subtitulo: "Top Profissional 🚀",
    preco: "R$ 50,00",
    periodo: "/mês",
    descricao: "Para quem quer lotar a agenda",
    beneficios: ["Prioridade máxima", "Recomendados", "Mensagens ilimitadas"],
    selos: { verde: ["Disponível amanhã"], amarelo: ["Atendimento excelente"], vermelho: ["Agenda cheia"] },
  },
];

const CardsPremiunsContrato = () => {
  const [planoAssinado, setPlanoAssinado] = useState(null);
  const [status, setStatus] = useState("idle"); // 'idle', 'loading', 'success'

  const handleAssinar = (id) => {
    if (planoAssinado === id) return;

    setStatus("loading");
    setPlanoAssinado(id);

    // Simula processamento de 800ms antes de mostrar o sucesso
    setTimeout(() => {
      setStatus("success");
    }, 800);
  };

  return (
    <div className="premium-container">
      <div className="premium-header">
        <h1>Escolha seu Plano</h1>
        <p>Destaque-se e conquiste mais oportunidades</p>
      </div>

      <div className="cards-grid">
        {planos.map((plano) => {
          const isSelected = planoAssinado === plano.id;
          const isSuccess = isSelected && status === "success";
          const isLoading = isSelected && status === "loading";

          return (
            <div key={plano.id} className={`card-wrapper ${plano.destaque ? "destaque" : ""}`}>
              {plano.destaque && <div className="badge-popular">Mais Vendido</div>}

              <div className={`card card-${plano.id} ${isSuccess ? "card-assinando-efeito" : ""}`}>
                <div className="card-header">
                  <h2>{plano.titulo}</h2>
                  <small>{plano.subtitulo}</small>
                  <div className="preco-container">
                    <span className="preco">{plano.preco}</span>
                    <span className="periodo">{plano.periodo}</span>
                  </div>
                </div>

                <div className="card-body">
                  <p className="descricao">{plano.descricao}</p>

                  <div className="secao-beneficios">
                    <h3>✓ Benefícios</h3>
                    <ul>
                      {plano.beneficios.map((b, idx) => <li key={idx}>{b}</li>)}
                    </ul>
                  </div>

                  <div className="secao-selos">
                    <h3>Selos Inclusos</h3>
                    {Object.entries(plano.selos).map(([cor, lista]) => (
                      lista.length > 0 && (
                        <div key={cor} className="selo-linha">
                          <span className={`selo-dot ${cor}`}></span>
                          <span>{lista.join(", ")}</span>
                        </div>
                      )
                    ))}
                  </div>
                </div>

                <div className="card-footer">
                  <button
                    className={`btn-assinar ${isSuccess ? "btn-sucesso" : ""} ${isLoading ? "btn-carregando" : ""}`}
                    onClick={() => handleAssinar(plano.id)}
                    disabled={status === "loading" || (status === "success" && isSelected)}
                  >
                    {isSuccess ? (
                      <span className="fade-in">✓ PLANO ATIVO</span>
                    ) : isLoading ? (
                      <span className="spinner"></span>
                    ) : (
                      "Assinar Agora"
                    )}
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

export default CardsPremiunsContrato;