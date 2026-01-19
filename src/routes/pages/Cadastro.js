import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// SEUS CSS MANTIDOS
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

  // FUNÇÃO QUE MANDA PRO PYTHON SALVAR NO JSON
  const salvarNoArquivo = async (dadosUsuario) => {
    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dadosUsuario),
      });

      const data = await response.json();

      if (response.ok) {
        setMostrarVideo(true);
      } else {
        setErro(data.message || "Erro ao salvar usuário.");
      }
    } catch (err) {
      setErro("Servidor Python offline! Rode 'python app.py'");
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

    salvarNoArquivo({
      name: nome,
      email: email.toLowerCase(),
      password: senha,
      auth_type: "manual",
    });
  };

  // Função disparada quando o Botão Google retorna sucesso
  const handleGoogleSuccess = (userData) => {
    salvarNoArquivo({
      name: userData.name,
      email: userData.email,
      auth_type: "google",
      password: null // Google não usa senha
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
            <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
            <input type="password" placeholder="Confirmar senha" value={confirmSenha} onChange={(e) => setConfirmSenha(e.target.value)} />

            {erro && <div className="erro">{erro}</div>}

            <button type="submit" className="btnEntrarCadastrar">Cadastrar</button>
          </form>

          <br />

          {/* Agora o componente recebe a função correta que passamos os dados */}
          <BtnCadastrarGoogle onGoogleSuccess={handleGoogleSuccess} />

          <p>
            Já tem conta?{" "}
            <span className="link-login" onClick={voltarLogin}>Entrar</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default Cadastro;