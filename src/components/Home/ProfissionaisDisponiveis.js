import React from "react";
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
  return (
    <div className="card-busca">
      <h2>Encontre uma Oportunidade de Contratar</h2>

      <div className="inputs-group">
        {/* 🔥 LOCALIZAÇÃO AUTOMÁTICA AO CLICAR */}
        <LocalizacaoInput value={cidade} onChange={setCidade} />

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

        {/* 🔹 Campo de distância ao lado do botão */}
        <div className="field-range">
          <input
            type="number"
            min="0"
            value={distancia}
            onChange={(e) => setDistancia(e.target.value)}
            placeholder="Km Max"
            className="input-distancia"
          />
        </div>

        <button className="btn-buscar">
          <i className="ri-search-line"></i> Buscar
        </button>
      </div>
    </div>
  );
};

export default ProfissionaisDisponiveis;
