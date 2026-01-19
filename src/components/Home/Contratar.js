import React, { useState, useEffect } from "react";
import EscolhaServicos from "../Home/EscolhaServico";
import ProfissionaisDisponiveis from "../Home/ProfissionaisDisponiveis";

import "../../CSS/Contratar/index.css";
import "../../CSS/Contratar/headerImg.css";
import "../../CSS/Contratar/filtro/filtroServico.css";
import "../../CSS/Contratar/mediaScrenn/mediaScrenn.css";
import "../../CSS/Contratar/banner/bannerParaTrocarTrabalho.css";
import "../../CSS/Contratar/btn/btnBusca.css";

const Contratar = ({ matches }) => {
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
    // Opcional: recarregar a página para atualizar os matches do servidor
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
          tipo="contratar"
          onConfirm={handleConfirm}
          onVoltar={handleVoltar}
        />
      )}

      <div className="header-imagemContratar"></div>

      <div className="servicos-selecionados-banner" onClick={abrirEscolha}>
        {servicos.length > 0
          ? `Serviços selecionados: ${servicos.join(", ")} (Clique para alterar)`
          : "Clique aqui para escolher serviços"}
      </div>

      {/* Passamos os matches vindos do backend para o componente que renderiza os cards */}
      <ProfissionaisDisponiveis
        servicos={servicos}
        removerServico={removerServico}
        cidade={cidade}
        setCidade={setCidade}
        distancia={distancia}
        setDistancia={setDistancia}
        perfisEncontrados={matches}
      />
    </div>
  );
};

export default Contratar;