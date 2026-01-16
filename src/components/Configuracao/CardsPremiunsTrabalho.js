import React from "react";
import "../../CSS/Setting/cardsPremiumTrabalho.css";

const CardsPremiunsTrabalho = () => {
  return (
    <div className="cards-container">
      {/* CARD BRONZE */}
      <div className="card card-bronze">
        <div className="card-header">
          <div className="card-title">Modo Essencial 🥉</div>
          <div className="card-price">Grátis (ou R$ 9,90 opcional)</div>
        </div>
        <div className="card-body">
          <p>Para quem está começando ou pega poucos serviços.</p>
          <ul>
            <li>Perfil ativo no app</li>
            <li>Pode receber propostas</li>
            <li>Mensagens limitadas</li>
            <li>Aparece nas buscas padrão</li>
            <li>Selos básicos:</li>
            <li>🟢 Serviço recorrente</li>
            <li>🟡 Cliente confiável</li>
            <li>🔴 Trabalho pausado</li>
          </ul>
        </div>
        <button className="btn-comprar">Comprar</button>
      </div>

      {/* CARD PRATA */}
      <div className="card card-prata">
        <div className="card-header">
          <div className="card-title">Modo Pro ⭐</div>
          <div className="card-price">R$ 15,00/mês</div>
        </div>
        <div className="card-body">
          <p>Para quem quer ser contratado com frequência.</p>
          <ul>
            <li>Perfil aparece primeiro</li>
            <li>Destaque visual no perfil</li>
            <li>Selo “verificada”</li>
            <li>Mensagens ilimitadas</li>
            <li>Prioridade média no algoritmo</li>
            <li>Pode responder primeiro às propostas</li>
            <li>Selos disponíveis:</li>
            <li>🟢 Serviço recorrente, Poucas vagas, Disponível a partir de amanhã, Horário flexível</li>
            <li>🟡 Cliente confiável, Bom trabalhador, Contratada com frequência</li>
            <li>🔴 Não aceito serviço hoje, Trabalho pausado</li>
          </ul>
          <p>Descontos: 3 meses R$ 27,90 → R$ 9,30/mês, 6 meses R$ 49,90 → R$ 8,30/mês</p>
        </div>
        <button className="btn-comprar">Comprar</button>
      </div>

      {/* CARD DOURADO */}
      <div className="card card-dourado">
        <div className="card-header">
          <div className="card-title">Modo Premium ⭐🏆</div>
          <div className="card-price">R$ 29,90/mês</div>
        </div>
        <div className="card-body">
          <p>Para quem quer lotar a agenda.</p>
          <ul>
            <li>Prioridade máxima nas buscas</li>
            <li>Selo “Profissional Premium”</li>
            <li>Destaque visual avançado (borda dourada + animação)</li>
            <li>Mensagens ilimitadas</li>
            <li>Estatísticas avançadas (visualizações, cliques)</li>
            <li>Notificação antecipada de novos pedidos</li>
            <li>Profissionais aparecem em “recomendados”</li>
            <li>Selos exclusivos do Dourado:</li>
            <li>🟢 Serviço recorrente, Poucas vagas, Disponível a partir de amanhã, Horário flexível</li>
            <li>🟡 Cliente confiável, Bom trabalhador, Contratada com frequência, Profissional pontual, Atendimento excelente</li>
            <li>🔴 Agenda cheia, Voltarei em breve</li>
          </ul>
        </div>
        <button className="btn-comprar">Comprar</button>
      </div>
    </div>
  );
};

export default CardsPremiunsTrabalho;
