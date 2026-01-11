import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../CSS/Login/index.css";
import "../../CSS/Login/loginContainer.css";
import "../../CSS/Login/loginBox.css";
import "../../CSS/Login/inputSenha.css";
import "../../CSS/Login/btnLogar.css";
import "../../CSS/Login/animacaoAPagarApaginaAoFazerLogim.css"

import BtnLogarGoogle from "../../components/Login/BtnLogarGoogle"

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [showSenha, setShowSenha] = useState(false);
  const [fadeOut, setFadeOut] = useState(false); // <-- novo estado

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    if (!email || !senha) {
      setErro("Preencha todos os campos!");
      return;
    }

    localStorage.setItem("userEmail", email.toLowerCase());

    // Inicia a animação de fade-out
    setFadeOut(true);

    // Espera 600ms (duração da animação) e então navega
    setTimeout(() => {
      navigate("/intro");
    }, 600);
  };

  return (
    <div className={`login-container ${fadeOut ? "fade-out" : ""}`}>
      <div className="login-box">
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

          {erro && (
            <div
              className="erro-mensagem"
              style={{ color: "red", fontSize: "14px", marginBottom: "10px" }}
            >
              {erro}
            </div>
          )}

          <button type="submit" className="btnEntrarLogin">Entrar</button>
          <br />

          <BtnLogarGoogle />
        </form>

        <p className="cadastro-texto">
          Não tem conta?{" "}
          <span
            onClick={() => navigate("/cadastro")}
            style={{ cursor: "pointer", color: "#4ae0e0" }}
          >
            Cadastre-se
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
