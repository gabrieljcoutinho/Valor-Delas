import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import EscolhaServicos from "../../components/Home/EscolhaServico";
import Contratar from "../../components/Home/Contratar";
import Trabalhar from "../../components/Home/Trabalhar";

const Home = () => {
  const navigate = useNavigate();

  // Estados principais pegando dados iniciais do localStorage
  const [choice, setChoice] = useState(localStorage.getItem("userChoice") || "");
  const [servicosSelecionados, setServicosSelecionados] = useState(
    JSON.parse(localStorage.getItem("servicosSelecionados") || "[]")
  );
  const [confirmado, setConfirmado] = useState(
    localStorage.getItem("confirmado") === "true"
  );

  // Estados para os dados vindos do Backend
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);

  // ==========================================
  // BUSCA REAL DE MATCHES NO BACKEND PYTHON
  // ==========================================
  const buscarMatchesDoServidor = useCallback(async () => {
    const email = localStorage.getItem("userEmail");
    if (!email) return;

    setLoading(true);
    try {
      // Faz a requisição para a rota que criamos no Flask
      const resp = await fetch(`http://localhost:5000/get_matches?email=${email}`);

      if (resp.ok) {
        const data = await resp.json();
        setMatches(data); // Salva os usuários opostos encontrados
      } else {
        console.error("Erro na resposta do servidor");
      }
    } catch (err) {
      console.error("Erro ao conectar com a API de matches:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // ==========================================
  // CONTROLE DE FLUXO E REDIRECIONAMENTO
  // ==========================================
  useEffect(() => {
    const email = localStorage.getItem("userEmail");

    // Se não houver escolha de ação (contratar/trabalhar) ou e-mail, volta para Intro
    if (!choice || !email) {
      navigate("/intro");
      return;
    }

    // Se o usuário já escolheu os serviços, busca os matches imediatamente
    if (confirmado) {
      buscarMatchesDoServidor();
    }
  }, [confirmado, choice, navigate, buscarMatchesDoServidor]);

  // ==========================================
  // HANDLERS PARA COMPONENTES FILHOS
  // ==========================================
  const handleConfirmar = (servicos) => {
    // Atualiza estados locais
    setServicosSelecionados(servicos);
    setConfirmado(true);

    // Persiste no navegador para não perder ao dar F5
    localStorage.setItem("servicosSelecionados", JSON.stringify(servicos));
    localStorage.setItem("confirmado", "true");

    // Dispara a busca no banco de dados
    buscarMatchesDoServidor();
  };

  const handleVoltarParaIntro = () => {
    navigate("/intro");
  };

  return (
    <div className="home-page">
      {/* PASSO 1: Se não confirmou serviços, mostra o Overlay de Escolha.
        PASSO 2: Se confirmou, mostra a Home específica (Contratar ou Trabalhar).
      */}
      {!confirmado ? (
        <EscolhaServicos
          tipo={choice}
          servicosAtuais={servicosSelecionados}
          onConfirm={handleConfirmar}
          onVoltar={handleVoltarParaIntro}
        />
      ) : (
        <div className="content-area">
          {loading ? (
            <div className="loading-screen" style={{ textAlign: "center", padding: "50px", color: "white" }}>
              <h2>Buscando perfis compatíveis...</h2>
              <div className="spinner"></div>
            </div>
          ) : (
            <>
              {/* Renderiza o componente baseado na escolha da Intro */}
              {choice === "contratar" ? (
                <Contratar matches={matches} />
              ) : (
                <Trabalhar matches={matches} />
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;