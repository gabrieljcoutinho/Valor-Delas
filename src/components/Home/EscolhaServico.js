import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../../CSS/EscolhaDeServico/overlay.css";
import "../../CSS/EscolhaDeServico/grid.css";
import "../../CSS/EscolhaDeServico/card.css";
import "../../CSS/EscolhaDeServico/btn.css";

const opcoes = [
  { id: "cozinhar", label: "Cozinhar", icon: "ri-restaurant-line" },
  { id: "limpar", label: "Limpar", icon: "ri-home-4-line" },
  { id: "baba", label: "Babá", icon: "ri-service-line" },
  { id: "faz-tudo", label: "Faz Tudo", icon: "ri-tools-line" },
];

export default function EscolhaServicos({ tipo, servicosAtuais = [], onConfirm }) {
  const navigate = useNavigate(); // Hook do React Router
  const [selecionados, setSelecionados] = useState(
    JSON.parse(localStorage.getItem("servicosSelecionados")) || servicosAtuais
  );

  function toggleServico(id) {
    setSelecionados((prev) => {
      const individuais = opcoes.map((o) => o.id).filter((i) => i !== "faz-tudo");
      let novaLista;

      if (id === "faz-tudo") {
        // Se "faz-tudo" já estiver selecionado, limpa tudo; senão, seleciona todos
        novaLista = prev.includes("faz-tudo") ? [] : opcoes.map((o) => o.id);
      } else {
        novaLista = prev.includes(id)
          ? prev.filter((s) => s !== id)
          : [...prev, id];

        // Remove "faz-tudo" se estava antes
        novaLista = novaLista.filter((s) => s !== "faz-tudo");

        // Se todos os serviços individuais estiverem selecionados, adiciona "faz-tudo"
        const todosMarcados = individuais.every((i) => novaLista.includes(i));
        if (todosMarcados) novaLista.push("faz-tudo");
      }

      // Salva localmente
      localStorage.setItem("servicosSelecionados", JSON.stringify(novaLista));
      localStorage.setItem("confirmado", "true");

      return novaLista;
    });
  }

  // FUNÇÃO ADICIONADA PARA SALVAR NO BACKEND ANTES DE SEGUIR
  const salvarNoBack = async () => {
    const userEmail = localStorage.getItem("userEmail");
    if (userEmail) {
      try {
        await fetch("http://localhost:5000/salvar_servicos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: userEmail,
            servicos: selecionados,
          }),
        });
      } catch (err) {
        console.error("Erro ao salvar serviços no servidor:", err);
      }
    }
    // Chama o onConfirm original que já estava no seu código
    if (onConfirm) onConfirm(selecionados);
  };

  const titulo =
    tipo === "contratar"
      ? "Qual serviço você precisa hoje?"
      : "Qual serviço deseja fazer hoje?";

  // Função para voltar para Intro com animação
  const handleVoltar = () => {
    document.body.classList.add("anim-voltar");

    setTimeout(() => {
      // Limpa estados que devem resetar
      localStorage.removeItem("servicosSelecionados");
      localStorage.removeItem("confirmado");

      // Remove animação
      document.body.classList.remove("anim-voltar");

      // Redireciona para Intro
      navigate("/intro"); // <-- aqui é o importante
    }, 600);
  };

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
          <button
            className="btn-confirmar"
            disabled={!selecionados.length}
            onClick={salvarNoBack} // TROCADO PARA SALVAR NO BACK E DEPOIS FAZER O ONCONFIRM
          >
            Confirmar {selecionados.length > 0 && `(${selecionados.length})`}
          </button>
          <button className="btn-voltar-link" onClick={handleVoltar}>
            Voltar para a tela de Trabalhar/Contratar
          </button>
        </div>
      </div>
    </div>
  );
}