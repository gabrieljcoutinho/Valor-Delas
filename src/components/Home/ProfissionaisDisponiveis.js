import React, { useState } from "react";
import LocalizacaoInput from "../../components/Home/LocalizacaoInput";
import "../../CSS/Contratar/cardBusca.css";
import "../../CSS/Contratar/avisoSemProfisional.css";

const ProfissionaisDisponiveis = ({
  servicos,
  removerServico,
  cidade,
  setCidade,
  distancia,
  setDistancia,
  perfisEncontrados = []
}) => {
  const [modalDistancia, setModalDistancia] = useState(false);

  // Filtra os perfis de acordo com os serviços selecionados
  const perfisFiltrados = perfisEncontrados.filter((perfil) =>
    perfil.servicos.some((s) => servicos.includes(s))
  );

  return (
    <div className="container-contratar">
      {/* CARD DE BUSCA */}
      <div className="card-busca">
        <h2>Encontre uma Oportunidade de Contratar</h2>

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
              <span className="placeholder">Sem contrato...</span>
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
          <button className="btn-buscar">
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

      {/* LISTA DE PROFISSIONAIS */}
      <div className="lista-resultados">
        {perfisFiltrados.length > 0 ? (
          perfisFiltrados.map((perfil, index) => (
            <div key={index} className="card-resultado-perfil">
              <div className="info">
                <h3>{perfil.name}</h3>
                <p>
                  <strong>Faz:</strong> {perfil.servicos.join(", ")}
                </p>
                <span className="email-contato">{perfil.email}</span>
              </div>
              <button className="btn-contato">Conversar</button>
            </div>
          ))
        ) : (
          <p className="aviso-vazio">Nenhum profissional disponível no momento.</p>
        )}
      </div>
    </div>
  );
};

export default ProfissionaisDisponiveis;
