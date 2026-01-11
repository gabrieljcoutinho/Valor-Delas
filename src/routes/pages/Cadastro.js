import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../../CSS/Cadastro/index.css";
import "../../CSS/Cadastro/cadastroBox.css";
import "../../CSS/Cadastro/cadastro.css";
import "../../CSS/Cadastro/input.css";
import "../../CSS/Cadastro/linkLogin.css";
import "../../CSS/Cadastro/btnEntrarCadastrar.css";
import "../../CSS/Cadastro/animacaoDeArrastar.css";

import BtnCadastrarGoogle from "../../components/Cadastro/BtnCadastrarGoogle";
import VideoAposCadastro from "../../components/Cadastro/VideoAposCadastro";

const Cadastro = () => {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const [erro, setErro] = useState("");
  const [slide, setSlide] = useState("");
  const [mostrarVideo, setMostrarVideo] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    if (!nome || !email || !senha || !confirmSenha) {
      setErro("Preencha todos os campos!");
      return;
    }

    if (senha !== confirmSenha) {
      setErro("As senhas não coincidem");
      return;
    }

    localStorage.setItem("userEmail", email.toLowerCase());
    setMostrarVideo(true);
  };

  const voltarLogin = () => {
    setSlide("slide-right");

    setTimeout(() => {
      navigate("/login");
    }, 600);
  };

  return (
    <div className="cadastro-container">
      {mostrarVideo ? (
        <VideoAposCadastro onClose={() => setMostrarVideo(false)} />
      ) : (
        <div className={`cadastro-box ${slide}`}>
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
