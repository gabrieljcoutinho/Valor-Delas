import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import do navigate
import EscolhaServicos from "../../components/Home/EscolhaServico";
import Contratar from "../../components/Home/Contratar";
import Trabalhar from "../../components/Home/Trabalhar";

const Home = () => {
  const navigate = useNavigate(); // ✅ Hook do React Router
  const [choice, setChoice] = useState(
    localStorage.getItem("userChoice") || ""
  );
1
  const [servicosSelecionados, setServicosSelecionados] = useState(
    JSON.parse(localStorage.getItem("servicosSelecionados") || "[]")
  );

  const [confirmado, setConfirmado] = useState(
    localStorage.getItem("confirmado") === "true"
  );

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);

  // ===============================
  // SIMULA BUSCAR MATCHES OFFLINE
  // ===============================
  const todosUsuarios = [
    { email: "ana@example.com", tipo: "contratar", servicos: ["limpeza"] },
    { email: "bruno@example.com", tipo: "trabalhar", servicos: ["faz-tudo"] },
    { email: "carla@example.com", tipo: "trabalhar", servicos: ["cozinha"] },
    { email: "daniel@example.com", tipo: "contratar", servicos: ["faz-tudo"] }
  ];

  const buscarMatches = () => {
    setLoading(true);
    const meuEmail = (localStorage.getItem("userEmail") || "").toLowerCase();

    const filtrados = todosUsuarios.filter(
      u =>
        u.email.toLowerCase() !== meuEmail &&
        u.tipo !== choice &&
        (u.servicos?.includes("faz-tudo") ||
          servicosSelecionados.includes("faz-tudo") ||
          u.servicos?.some(s => servicosSelecionados.includes(s)))
    );

    setMatches(filtrados);
    setLoading(false);
  };

  // ===============================
  // CONFIRMAR SERVIÇOS
  // ===============================
  const handleConfirmar = (servicos) => {
    setServicosSelecionados(servicos);
    setConfirmado(true);

    localStorage.setItem("servicosSelecionados", JSON.stringify(servicos));
    localStorage.setItem("confirmado", "true");

    // Atualiza matches localmente
    buscarMatches();
  };

  // ===============================
  // REMOVER SERVIÇO
  // ===============================
  const removerServico = (servico) => {
    const novosServicos = servicosSelecionados.filter(s => s !== servico);
    setServicosSelecionados(novosServicos);
    localStorage.setItem("servicosSelecionados", JSON.stringify(novosServicos));

    // Atualiza matches localmente
    buscarMatches();
  };

  // ===============================
  // useEffect inicial
  // ===============================
  useEffect(() => {
    const email = localStorage.getItem("userEmail");

    if (!choice || !email) {
      navigate("/intro"); // ✅ substituído irPara por navigate
      return;
    }

    if (confirmado) {
      buscarMatches();
    }
  }, [confirmado, choice, navigate]);

  return (
    <div className="home-page">
      {!confirmado ? (
        <EscolhaServicos
          tipo={choice}
          servicosAtuais={servicosSelecionados}
          onConfirm={handleConfirmar}
          onVoltar={() => navigate("/intro")} // ✅ substituído irPara
        />
      ) : (
        <div className="content-area">
          {loading && <p>Carregando matches...</p>}

          {choice === "contratar" ? (
            <Contratar matches={matches} removerServico={removerServico} />
          ) : (
            <Trabalhar matches={matches} removerServico={removerServico} />
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
