import React, { useState } from "react";
import LocalizacaoInput from "../../components/Home/LocalizacaoInput";
import "../../CSS/Contratar/cardBusca.css";

const ProfissionaisDisponiveis = ({
  servicos,
  removerServico,
  cidade,
  setCidade,
  distancia,
  setDistancia,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [tempDist, setTempDist] = useState(distancia || 10);

  const abrirModal = () => setModalOpen(true);
  const fecharModal = () => setModalOpen(false);
  const confirmarDistancia = () => {
    setDistancia(tempDist);
    fecharModal();
  };

  return (
    <div className="card-busca">
      <h2>Encontre uma Oportunidade de Contratar</h2>

      <div className="inputs-group">
        {/* Localização */}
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

        {/* Botões */}
        <div className="field-range">
          <button className="btn-distancia" onClick={abrirModal}>
            {distancia ? `${distancia} km` : "Definir Km"}
          </button>
          <button className="btn-buscar">
            <i className="ri-search-line"></i> Buscar
          </button>
        </div>
      </div>

      {/* MODAL DE DISTÂNCIA */}
      {modalOpen && (
        <div className="overlay-modal">
          <div className="modal-content">
            <h3>Escolha a distância máxima (km)</h3>
            <input
              type="range"
              min="1"
              max="100"
              value={tempDist}
              onChange={(e) => setTempDist(e.target.value)}
              className="slider"
            />
            <span className="spanKM">{tempDist} km</span>
            <div className="modal-buttons">
              <button onClick={fecharModal} className="btn-cancel">
                Cancelar
              </button>
              <button onClick={confirmarDistancia} className="btn-confirm">
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfissionaisDisponiveis;
