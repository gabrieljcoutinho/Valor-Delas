import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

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

  // animação inicial padrão
  const [anim, setAnim] = useState("slide-in-right");

  // garante que entra da direita quando vem do login
  useEffect(() => {
    if (location.state?.from === "login") {
      setAnim("slide-in-right");
    }
  }, [location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    // Validação de campos vazios
    if (!nome || !email || !senha || !confirmSenha) {
      setErro("Preencha todos os campos!");
      return;
    }

    // Validação de senhas iguais
    if (senha !== confirmSenha) {
      setErro("As senhas não coincidem!");
      return;
    }

    // Se passar nas validações
    localStorage.setItem("userEmail", email.toLowerCase());
    setMostrarVideo(true);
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

            {/* MENSAGEM DE ERRO ESTILIZADA PELO CSS */}
            {erro && <div className="erro">{erro}</div>}

            <button type="submit" className="btnEntrarCadastrar">
              Cadastrar
            </button>
          </form>

          <br />

          <BtnCadastrarGoogle onGoogleSuccess={() => setMostrarVideo(true)} />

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