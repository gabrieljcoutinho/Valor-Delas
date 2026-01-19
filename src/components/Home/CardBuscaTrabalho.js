import React, { useState } from "react";
import LocalizacaoInput from "./LocalizacaoInput";
import "../../CSS/Contratar/card/cardBuscaTrabalho.css";
import "../../CSS/Contratar/modalDistancia.css";

const CardBuscaTrabalho = ({
  cidade,
  setCidade,
  servicos,
  removerServico,
  distancia,
  setDistancia,
  onBuscar,
  oportunidades = [] // Prop que vem da Home via Trabalhar
}) => {
  const [modalDistancia, setModalDistancia] = useState(false);

  // Filtra as oportunidades de acordo com os serviços selecionados
  const oportunidadesFiltradas = oportunidades.filter((op) =>
    op.servicos.some((s) => servicos.includes(s))
  );

  return (
    <div className="container-trabalhar">
      {/* CARD DE BUSCA */}
      <div className="card-busca">
        <h2>Encontre uma Oportunidade de Trabalho</h2>

        <div className="inputs-group">
          {/* Input de Cidade */}
          <LocalizacaoInput value={cidade} onChange={setCidade} />

          {/* Serviços selecionados */}
          <div className="field servicos-selecionados">
            {servicos.length > 0 ? (
              servicos.map((s) => (
                <span key={s} className="tag-servico">
                  {s}
                  <button onClick={() => removerServico(s)}>x</button>
                </span>
              ))
            ) : (
              <span className="placeholder">Sem trabalho...</span>
            )}
          </div>

          {/* Distância máxima */}
          <div className="field-range">
            <input
              type="text"
              readOnly
              value={distancia ? `${distancia} km` : ""}
              placeholder="Km Max"
              onClick={() => setModalDistancia(true)}
              className="input-distancia"
            />
          </div>

          {/* Botão de buscar */}
          <button className="btn-buscar" onClick={onBuscar}>
            <i className="ri-search-line"></i> Buscar
          </button>
        </div>

        {/* Modal de seleção de distância */}
        {modalDistancia && (
          <div className="modal-overlay" onClick={() => setModalDistancia(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setModalDistancia(false)}>✕</button>
              <h3>Escolha a distância máxima</h3>
              <div className="circular-slider">
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={distancia}
                  onChange={(e) => setDistancia(parseInt(e.target.value))}
                  className="slider-distancia"
                />
                <div
                  className="slider-circle-value"
                  style={{ left: `calc(${(distancia / 50) * 100}% - 20px)` }}
                >
                  {distancia} km
                </div>
              </div>
              <button className="confirm-btn" onClick={() => setModalDistancia(false)}>
                Confirmar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* LISTA DE OPORTUNIDADES */}
      <div className="lista-resultados">
        {oportunidadesFiltradas.length > 0 ? (
          oportunidadesFiltradas.map((op, index) => (
            <div key={index} className="card-resultado-trabalho">
              <div className="info">
                <h3>{op.name} precisa de serviço</h3>
                <p>
                  <strong>Serviço:</strong> {op.servicos.join(", ")}
                </p>
                <span className="email-contato">{op.email}</span>
              </div>
              <button className="btn-aceitar">Candidatar-me</button>
            </div>
          ))
        ) : (
          <p className="aviso-vazio">
            Aguardando pessoas que queiram contratar seus serviços.
          </p>
        )}
      </div>
    </div>
  );
};

export default CardBuscaTrabalho;
