import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../CSS/Login/index.css";
import "../../CSS/Login/loginContainer.css";
import "../../CSS/Login/loginBox.css";
import "../../CSS/Login/inputSenha.css";

// IMPORTAÇÃO DA BIBLIOTECA DO GOOGLE
import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [showSenha, setShowSenha] = useState(false);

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

  // FUNÇÃO PARA LOGIN COM GOOGLE
  const handleGoogleLoginSuccess = (credentialResponse) => {
    // credentialResponse contém o token JWT do Google
    console.log("Login bem-sucedido:", credentialResponse);

    // Aqui você pode decodificar o JWT para pegar o email ou id do usuário
    localStorage.setItem("userEmail", "googleUser@example.com"); // Exemplo
    navigate("/intro");
  };

  const handleGoogleLoginFailure = () => {
    console.log("Falha no login com Google");
    setErro("Não foi possível logar com o Google.");
  };

  return (
    <div className="login-container">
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

          <button type="submit">Entrar</button>
        </form>

        <div style={{ margin: "10px 0" }}>
          <GoogleLogin
            onSuccess={handleGoogleLoginSuccess}
            onError={handleGoogleLoginFailure}
          />
        </div>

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
