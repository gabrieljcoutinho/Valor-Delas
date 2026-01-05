import React, { useState, useEffect } from "react";
import EscolhaServicos from "../components/EscolhaServico";
import ProfissionaisDisponiveis from "../components/ProfissionaisDisponiveis";

import "../../src/CSS/Contratar/index.css";
import "../../src/CSS/Contratar/headerImg.css";
import "../../src/CSS/Contratar/filtroServico.css";
import "../../src/CSS/Contratar/mediaScrenn.css";
import "../../src/CSS/Contratar/bannerParaTrocarTrabalho.css";
import "../../src/CSS/Contratar/btnBusca.css";

const Contratar = () => {
  const [servicos, setServicos] = useState([]);
  const [distancia, setDistancia] = useState(50);
  const [cidade, setCidade] = useState("");
  const [showEscolha, setShowEscolha] = useState(false);

  // Ao carregar a página, pegar do localStorage
  useEffect(() => {
    const servicosSalvos = localStorage.getItem("servicosSelecionados");
    if (servicosSalvos) {
      setServicos(JSON.parse(servicosSalvos));
    } else {
      // Se não tiver salvo, abrir overlay de escolha
      setShowEscolha(true);
    }
  }, []);

  const handleConfirm = (selecionados) => {
    setServicos(selecionados);
    setShowEscolha(false);
    localStorage.setItem("servicosSelecionados", JSON.stringify(selecionados));
  };

  const handleVoltar = () => setShowEscolha(false);

  const removerServico = (id) => {
    const novos = servicos.filter((s) => s !== id);
    setServicos(novos);
    localStorage.setItem("servicosSelecionados", JSON.stringify(novos));
  };

  // Permitir abrir novamente a escolha de serviços
  const abrirEscolha = () => setShowEscolha(true);

  return (
    <div className="pagina-contratar">
      {showEscolha && (
        <EscolhaServicos
          tipo="contratar"
          onConfirm={handleConfirm}
          onVoltar={handleVoltar}
        />
      )}

      <div className="header-imagemContratar"></div>

      {/* Mostrar os serviços selecionados e permitir abrir novamente */}
      <div className="servicos-selecionados-banner" onClick={abrirEscolha}>
        {servicos.length > 0
          ? `Serviços selecionados: ${servicos.join(", ")} (Clique para alterar)`
          : "Clique aqui para escolher serviços"}
      </div>

      <ProfissionaisDisponiveis
        servicos={servicos}
        removerServico={removerServico}
        cidade={cidade}
        setCidade={setCidade}
        distancia={distancia}
        setDistancia={setDistancia}
      />
    </div>
  );
};

export default Contratar;
