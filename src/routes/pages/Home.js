import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EscolhaServicos from "../../components/EscolhaServico";
import Contratar from "../../components/Contratar";
import Trabalhar from "../../components/Trabalhar";

const API_URL = "https://backend-valor-delas.onrender.com";

const Home = () => {
  const navigate = useNavigate();

  const [choice, setChoice] = useState(
    localStorage.getItem("userChoice") || ""
  );

  const [servicosSelecionados, setServicosSelecionados] = useState(
    JSON.parse(localStorage.getItem("servicosSelecionados") || "[]")
  );

  const [confirmado, setConfirmado] = useState(
    localStorage.getItem("confirmado") === "true"
  );

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem("userEmail");

    if (!choice || !email) {
      navigate("/intro");
      return;
    }

    if (confirmado) {
      buscarMatches(choice, servicosSelecionados);
    }
  }, [confirmado, choice]);

  // ===============================
  // BUSCAR MATCHES
  // ===============================
  const buscarMatches = async (tipo, servs) => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/usuarios`);
      const todos = await res.json();

      const meuEmail = (
        localStorage.getItem("userEmail") || ""
      ).toLowerCase();

      const filtrados = todos.filter(u =>
        u.email.toLowerCase() !== meuEmail &&
        u.tipo !== tipo &&
        (
          u.servicos?.includes("faz-tudo") ||
          servs.includes("faz-tudo") ||
          u.servicos?.some(s => servs.includes(s))
        )
      );

      setMatches(filtrados);
    } catch (err) {
      console.error("Erro ao buscar matches:", err);
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // CONFIRMAR SERVIÇOS
  // ===============================
  const handleConfirmar = (servicos) => {
    const email = localStorage.getItem("userEmail");

    // 🔥 ATUALIZA IMEDIATA (UX)
    setServicosSelecionados(servicos);
    setConfirmado(true);

    localStorage.setItem(
      "servicosSelecionados",
      JSON.stringify(servicos)
    );
    localStorage.setItem("confirmado", "true");

    // 🔥 BACKEND EM SEGUNDO PLANO
    fetch(`${API_URL}/atualizar-perfil`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        tipo: choice,
        servicos
      }),
    })
      .then(() => buscarMatches(choice, servicos))
      .catch(err => console.error("Erro backend:", err));
  };

  // ===============================
  // REMOVER SERVIÇO (IMPORTANTE)
  // ===============================
  const removerServico = (servico) => {
    const novosServicos = servicosSelecionados.filter(
      s => s !== servico
    );

    setServicosSelecionados(novosServicos);
    localStorage.setItem(
      "servicosSelecionados",
      JSON.stringify(novosServicos)
    );

    fetch(`${API_URL}/atualizar-perfil`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: localStorage.getItem("userEmail"),
        servicos: novosServicos
      })
    });
  };

  return (
    <div className="home-page">
      {!confirmado ? (
        <EscolhaServicos
          tipo={choice}
          servicosAtuais={servicosSelecionados}
          onConfirm={handleConfirmar}
          onVoltar={() => navigate("/intro")}
        />
      ) : (
        <div className="content-area">
          {loading && <p>Carregando matches...</p>}

          {choice === "contratar" ? (
            <Contratar
              matches={matches}
              removerServico={removerServico}
            />
          ) : (
            <Trabalhar
              matches={matches}
              removerServico={removerServico}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
