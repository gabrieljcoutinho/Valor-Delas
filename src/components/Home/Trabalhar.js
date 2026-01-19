import React, { useState, useEffect } from "react";
import EscolhaServicos from "../Home/EscolhaServico";
import CardBuscaTrabalho from "../Home/CardBuscaTrabalho";

import "../../CSS/Contratar/index.css";
import "../../CSS/Contratar/card/cardBuscaTrabalho.css";

const Trabalhar = ({ matches }) => {
  const [servicos, setServicos] = useState([]);
  const [distancia, setDistancia] = useState(50);
  const [cidade, setCidade] = useState("");
  const [showEscolha, setShowEscolha] = useState(false);

  useEffect(() => {
    const servicosSalvos = localStorage.getItem("servicosSelecionados");
    if (servicosSalvos) {
      setServicos(JSON.parse(servicosSalvos));
    } else {
      setShowEscolha(true);
    }
  }, []);

  const handleConfirm = (selecionados) => {
    setServicos(selecionados);
    setShowEscolha(false);
    localStorage.setItem("servicosSelecionados", JSON.stringify(selecionados));
    window.location.reload();
  };

  const handleVoltar = () => setShowEscolha(false);

  const removerServico = (id) => {
    const novos = servicos.filter((s) => s !== id);
    setServicos(novos);
    localStorage.setItem("servicosSelecionados", JSON.stringify(novos));
  };

  const abrirEscolha = () => setShowEscolha(true);

  return (
    <div className="pagina-contratar">
      {showEscolha && (
        <EscolhaServicos
          tipo="trabalhar"
          onConfirm={handleConfirm}
          onVoltar={handleVoltar}
        />
      )}

      <div className="header-imagem"></div>

      <div className="servicos-selecionados-card" onClick={abrirEscolha}>
        {servicos.length > 0
          ? `Meus serviços: ${servicos.join(", ")} (Clique para alterar)`
          : "Clique aqui para escolher o que você faz"}
      </div>

      {/* Exibe os matches (quem quer contratar você) */}
      <CardBuscaTrabalho
        cidade={cidade}
        setCidade={setCidade}
        servicos={servicos}
        removerServico={removerServico}
        distancia={distancia}
        setDistancia={setDistancia}
        oportunidades={matches}
      />
    </div>
  );
};

export default Trabalhar;