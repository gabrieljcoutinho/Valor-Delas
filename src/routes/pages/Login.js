import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

  // Função para lidar com o login do Google futuramente
  const handleGoogleLogin = () => {
    console.log("Iniciando login com Google...");
    // Aqui você integraria com Firebase ou Google Auth SDK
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

          {/* NOVO BOTÃO DO GOOGLE ABAIXO DA SENHA/BOTÃO ENTRAR */}
          <button
            type="button"
            className="google-btn"
            onClick={handleGoogleLogin}
            style={{
              marginTop: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              backgroundColor: "#fff",
              color: "#444",
              border: "1px solid #ddd"
            }}
          >
            <img
              src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg"
              alt="Google logo"
              style={{ width: "18px" }}
            />
            Logar com Google
          </button>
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