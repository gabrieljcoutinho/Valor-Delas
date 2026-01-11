// src/components/CardBuscaTrabalho.jsx
import React from "react";
import LocalizacaoInput from "./LocalizacaoInput";

const CardBuscaTrabalho = ({
  cidade,
  setCidade,
  servicos,
  removerServico,
  distancia,
  setDistancia,
  onBuscar
}) => {
  return (
    <div className="card-busca">
      <h2>Encontre uma Oportunidade de Trabalho</h2>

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
            <span className="placeholder">Sem trabalho...</span>
          )}
        </div>



        <button className="btn-buscar" onClick={onBuscar}>
          <i className="ri-search-line"></i>
        </button>
      </div>
    </div>
  );
};

export default CardBuscaTrabalho;
