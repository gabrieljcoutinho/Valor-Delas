import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../../CSS/Cadastro/index.css";
import "../../CSS/Cadastro/cadastroBox.css";
import "../../CSS/Cadastro/cadastro.css";
import "../../CSS/Cadastro/input.css";
import "../../CSS/Cadastro/linkLogin.css";
import "../../CSS/Cadastro/btnEntrarCadastrar.css";
import "../../CSS/Cadastro/videoAposCadastro.css";

import BtnCadastrarGoogle from "../../components/BtnCadastrarGoogle";

const Cadastro = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const [erro, setErro] = useState("");
  const [mostrarVideo, setMostrarVideo] = useState(false);

  // Função centralizada para iniciar o vídeo
  const iniciarFluxoVideo = () => {
    setMostrarVideo(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = 1;
        videoRef.current.play().catch(err => console.error("Erro ao tocar vídeo:", err));
      }
    }, 300); // Pequeno delay para o DOM renderizar o vídeo
  };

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
    iniciarFluxoVideo();
  };

  const fecharVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    navigate("/intro");
  };

  return (
    <div className="cadastro-container">
      {mostrarVideo ? (
        <div className="video-container">
          <button className="btn-fechar-video" onClick={fecharVideo}>✕</button>
          <video
            ref={videoRef}
            src="/video/intro.mp4"
            className="video-full"
            onEnded={fecharVideo}
            playsInline
            controls={false}
          />
        </div>
      ) : (
        <div className="cadastro-box">
          <h2>Cadastro</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
            <input type="password" placeholder="Confirmar" value={confirmSenha} onChange={(e) => setConfirmSenha(e.target.value)} />
            {erro && <div className="erro">{erro}</div>}
            <button type="submit" className="btnEntrarCadastrar">Cadastrar</button>
          </form>
          <br />

          {/* PASSANDO A FUNÇÃO PARA O FILHO */}
          <BtnCadastrarGoogle onGoogleSuccess={iniciarFluxoVideo} />

          <p>
            Já tem conta?{" "}
            <span className="link-login" onClick={() => navigate("/login")}>Entrar</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default Cadastro;