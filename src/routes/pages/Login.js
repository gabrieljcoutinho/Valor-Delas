import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../../CSS/Login/index/index.css";
import "../../CSS/Login/areaLogin/loginContainer.css";
import "../../CSS/Login/areaLogin/loginBox.css";
import "../../CSS/Login/btns/btnLogar.css";
import "../../CSS/Login/animacao/animacaoDeArrastar.css";

import BtnLogarGoogle from "../../components/Login/BtnLogarGoogle";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [showSenha, setShowSenha] = useState(false);

  // animação inicial = entrando da esquerda
  const [anim, setAnim] = useState("slide-in-left");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    if (!email || !senha) {
      setErro("Preencha todos os campos!");
      return;
    }

    localStorage.setItem("userEmail", email.toLowerCase());
    navigate("/intro");
  };

  const irParaCadastro = () => {
    // login sai para esquerda
    setAnim("slide-out-left");

    // navega NO MEIO da animação
    setTimeout(() => {
      navigate("/cadastro", { state: { from: "login" } });
    }, 300);
  };

  return (
    <div className="login-container">
      <div className={`login-box ${anim}`}>
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="input-senha">
            <input
              type={showSenha ? "text" : "password"}
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
            <span
              className="olhinho"
              onClick={() => setShowSenha(!showSenha)}
              style={{ cursor: "pointer" }}
            >
              {showSenha ? "🙈" : "👁️"}
            </span>
          </div>

          {/* MENSAGEM DE ERRO EM VERMELHO */}
          {erro && (
            <div
              className="erro-mensagem"
              style={{ color: "red", fontWeight: "bold", marginBottom: "10px", textAlign: "center" }}
            >
              {erro}
            </div>
          )}

          <button type="submit" className="btnEntrarLogin">
            Entrar
          </button>

          <br />

          <BtnLogarGoogle />
        </form>

        <p className="cadastro-texto">
          Não tem conta?{" "}
          <span onClick={irParaCadastro} className="link-login">
            Cadastre-se
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;