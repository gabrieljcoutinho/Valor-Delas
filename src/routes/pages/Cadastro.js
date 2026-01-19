import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// SEUS CSS MANTIDOS EXATAMENTE COMO VOCÊ MANDOU
import "../../CSS/Cadastro/index/index.css";
import "../../CSS/Cadastro/cadastroBox/cadastroBox.css";
import "../../CSS/Cadastro/cadastroBox/cadastro.css";
import "../../CSS/Cadastro/Input/input.css";
import "../../CSS/Cadastro/LinkLogim/linkLogin.css";
import "../../CSS/Cadastro/btns/btnEntrarCadastrar.css";
import "../../CSS/Cadastro/animation/animacaoDeArrastar.css";
import "../../CSS/Cadastro/animation/mensagemErro.css";

import BtnCadastrarGoogle from "../../components/Cadastro/BtnCadastrarGoogle";
import VideoAposCadastro from "../../components/Cadastro/VideoAposCadastro";

const Cadastro = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const [erro, setErro] = useState("");
  const [mostrarVideo, setMostrarVideo] = useState(false);
  const [anim, setAnim] = useState("slide-in-right");

  useEffect(() => {
    if (location.state?.from === "login") {
      setAnim("slide-in-right");
    }
  }, [location]);

  // FUNÇÃO QUE CONECTA COM O SERVER.PY PARA SALVAR NO JSON
  const salvarNoArquivo = async (dadosUsuario) => {
    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dadosUsuario),
      });

      const data = await response.json();

      if (response.ok) {
        // Se o Python salvou no users.json, mostra o vídeo e salva o email local
        localStorage.setItem("userEmail", email.toLowerCase());
        setMostrarVideo(true);
      } else {
        // Se o e-mail já existir, o Python retorna erro e mostramos aqui
        setErro(data.message);
      }
    } catch (err) {
      setErro("Servidor offline! Ligue o seu servidor Python (app.py ou server.py)");
      console.error("Erro na requisição:", err);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    if (!nome || !email || !senha || !confirmSenha) {
      setErro("Preencha todos os campos!");
      return;
    }

    if (senha !== confirmSenha) {
      setErro("As senhas não coincidem!");
      return;
    }

    // DISPARA A GRAVAÇÃO NO BACKEND
    salvarNoArquivo({
      name: nome,
      email: email.toLowerCase(),
      password: senha,
      auth_type: "manual",
    });
  };

  // Função para lidar com o sucesso do Google
  const handleGoogleSuccess = (userData) => {
    salvarNoArquivo({
      name: userData.name,
      email: userData.email,
      auth_type: "google",
    });
  };

  const voltarLogin = () => {
    setAnim("slide-out-right");
    setTimeout(() => {
      navigate("/login", { state: { from: "cadastro" } });
    }, 300);
  };

  return (
    <div className="cadastro-container">
      {mostrarVideo ? (
        <VideoAposCadastro onClose={() => setMostrarVideo(false)} />
      ) : (
        <div className={`cadastro-box ${anim}`}>
          <h2>Cadastro</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />

            <input
              type="password"
              placeholder="Confirmar senha"
              value={confirmSenha}
              onChange={(e) => setConfirmSenha(e.target.value)}
            />

            {erro && <div className="erro">{erro}</div>}

            <button type="submit" className="btnEntrarCadastrar">
              Cadastrar
            </button>
          </form>

          <br />

          {/* Adicionei o handleGoogleSuccess aqui para salvar no JSON também */}
          <BtnCadastrarGoogle onGoogleSuccess={handleGoogleSuccess} />

          <p>
            Já tem conta?{" "}
            <span className="link-login" onClick={voltarLogin}>
              Entrar
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default Cadastro;