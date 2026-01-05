import { useState } from "react";


import "../../src/CSS/EscolhaDeServico/overlay.css";
import "../../src/CSS/EscolhaDeServico/grid.css";
import "../../src/CSS/EscolhaDeServico/card.css";
import "../../src/CSS/EscolhaDeServico/btn.css";

const API_URL = "https://backend-valor-delas.onrender.com";

const opcoes = [
  { id: "cozinhar", label: "Cozinhar", icon: "ri-restaurant-line" },
  { id: "limpar", label: "Limpar", icon: "ri-home-4-line" },
  { id: "baba", label: "Babá", icon: "ri-service-line" },
  { id: "faz-tudo", label: "Faz Tudo", icon: "ri-tools-line" },
];

export default function EscolhaServicos({ tipo, servicosAtuais = [], onConfirm, onVoltar }) {
  const [selecionados, setSelecionados] = useState(servicosAtuais);

  // Atualiza backend instantaneamente
  async function atualizarBackend(servicos) {
    const email = localStorage.getItem("userEmail");
    if (!email) return;

    try {
      const res = await fetch(`${API_URL}/atualizar-perfil`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, tipo, servicos }),
      });
      const data = await res.json();
      console.log("Atualização backend:", data);
      localStorage.setItem("servicosSelecionados", JSON.stringify(servicos));
      localStorage.setItem("confirmado", "true");
    } catch (e) {
      console.error("Erro ao atualizar serviços no backend:", e);
    }
  }

  function toggleServico(id) {
    setSelecionados((prev) => {
      const individuais = opcoes.map((o) => o.id).filter((i) => i !== "faz-tudo");
      let novaLista;

      if (id === "faz-tudo") {
        novaLista = prev.includes("faz-tudo") ? [] : opcoes.map((o) => o.id);
      } else {
        novaLista = prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id];
        novaLista = novaLista.filter((s) => s !== "faz-tudo");
        const todosMarcados = individuais.every((i) => novaLista.includes(i));
        if (todosMarcados) novaLista.push("faz-tudo");
      }

      atualizarBackend(novaLista); // envia pro backend a cada clique
      return novaLista;
    });
  }

  const titulo =
    tipo === "contratar"
      ? "Qual serviço você precisa hoje?"
      : "Qual serviço deseja fazer hoje?";

  return (
    <div className="overlay-servicos">
      <div className="overlay-content">
        <h2>{titulo}</h2>
        <p>Selecione uma ou mais categorias</p>

        <div className="grid-servicos">
          {opcoes.map((opcao) => (
            <button
              key={opcao.id}
              id={opcao.id}
              className={`card-opcao ${selecionados.includes(opcao.id) ? "active" : ""}`}
              onClick={() => toggleServico(opcao.id)}
            >
              <i className={opcao.icon}></i>
              <span>{opcao.label}</span>
            </button>
          ))}
        </div>

        <div className="overlay-actions">
          {/* Botão Confirmar continua aqui, mas agora só chama onConfirm se quiser */}
          <button
            className="btn-confirmar"
            disabled={!selecionados.length}
            onClick={() => onConfirm && onConfirm(selecionados)}
          >
            Confirmar {selecionados.length > 0 && `(${selecionados.length})`}
          </button>
          <button className="btn-voltar-link" onClick={onVoltar}>Voltar</button>
        </div>
      </div>
    </div>
  );
}
