import React, { useState, useEffect } from "react";
import EscolhaServicos from "../components/EscolhaServico";
import CardBuscaTrabalho from "../components/CardBuscaTrabalho";

import "../../src/CSS/Contratar/index.css";
import "../../src/CSS/Contratar/cardBuscaTrabalho.css";

const Trabalhar = ({ servicosIniciais }) => {
  const [servicos, setServicos] = useState(servicosIniciais || []);
  const [distancia, setDistancia] = useState(50);
  const [cidade, setCidade] = useState("");
  const [showEscolha, setShowEscolha] = useState(false);

  // Ao carregar a página, verificar se já escolheu serviços
  useEffect(() => {
    const jaEscolheu = sessionStorage.getItem("escolhaServicosFeita");
    if (!jaEscolheu) setShowEscolha(true);
  }, []);

  const handleConfirm = (selecionados) => {
    setServicos(selecionados);
    setShowEscolha(false);
    sessionStorage.setItem("escolhaServicosFeita", "true");
  };

  const handleVoltar = () => setShowEscolha(false);

  const removerServico = (id) => {
    setServicos(servicos.filter((s) => s !== id));
  };

  const abrirEscolha = () => setShowEscolha(true);

  const handleBuscar = () => {
    console.log("Buscando oportunidades:", { cidade, servicos, distancia });
    // Aqui você pode implementar a busca real
  };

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

      {/* Banner de serviços selecionados */}
      <div className="servicos-selecionados-card" onClick={abrirEscolha}>
        {servicos.length > 0
          ? `Serviços selecionados: ${servicos.join(", ")} (Clique para alterar)`
          : "Clique aqui para escolher trabalhos"}
      </div>

      <CardBuscaTrabalho
        cidade={cidade}
        setCidade={setCidade}
        servicos={servicos}
        removerServico={removerServico}
        distancia={distancia}
        setDistancia={setDistancia}
        onBuscar={handleBuscar}
      />
    </div>
  );
};

export default Trabalhar;
