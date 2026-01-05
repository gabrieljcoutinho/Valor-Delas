import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

import "../../CSS/Login/index.css";
import "../../CSS/Login/loginContainer.css";
import "../../CSS/Login/loginBox.css";
import "../../CSS/Login/inputSenha.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [showSenha, setShowSenha] = useState(false);

  // Login normal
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

  // Login com Google
  const handleGoogleSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("Usuário Google:", decoded);

      localStorage.setItem("userEmail", decoded.email.toLowerCase());
      localStorage.setItem("userNome", decoded.name);

      navigate("/intro");
    } catch (err) {
      console.error("Erro ao decodificar token Google:", err);
      setErro("Falha ao processar login com Google");
    }
  };

  const handleGoogleError = () => {
    setErro("Falha no login com Google!");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        {/* Formulário normal */}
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

          <button type="submit">Entrar</button>
        </form>

        {/* Botão Google abaixo do botão Entrar */}
        <div style={{ marginTop: "15px" }}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            useOneTap={false} // desativa a caixinha automática
          />
        </div>

        <p className="cadastro-texto" style={{ marginTop: "15px" }}>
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
