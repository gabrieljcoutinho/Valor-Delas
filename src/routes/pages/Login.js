import { useState } from "react";
import "../../CSS/Login/index.css";
import "../../CSS/Login/loginContainer.css";
import "../../CSS/Login/loginBox.css";
import "../../CSS/Login/inputSenha.css";

const Login = ({ irPara }) => {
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

    // Salva email localmente
    localStorage.setItem("userEmail", email.toLowerCase());

    // Muda para a página Intro usando a função irPara
    irPara("intro");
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

        <p className="cadastro-texto">
          Não tem conta?{" "}
          <span
            onClick={() => irPara("cadastro")}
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
