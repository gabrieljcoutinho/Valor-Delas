import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../CSS/Cadastro/index.css";
import "../../CSS/Cadastro/cadastroBox.css";
import "../../CSS/Cadastro/cadastro.css";
import "../../CSS/Cadastro/input.css";
import "../../CSS/Cadastro/linkLogin.css";

// IMPORTAÇÃO DO GOOGLE
import { GoogleLogin } from "@react-oauth/google";

const Cadastro = () => {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const [erro, setErro] = useState("");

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

    // Salva dados no localStorage
    localStorage.setItem("userEmail", email.toLowerCase());
    localStorage.setItem("userNome", nome);

    navigate("/intro");
  };

  // FUNÇÃO PARA CADASTRO COM GOOGLE
  const handleGoogleSuccess = (credentialResponse) => {
    console.log("Cadastro com Google bem-sucedido:", credentialResponse);

    // Aqui você pode decodificar o JWT do Google e pegar email/nome
    localStorage.setItem("userEmail", "googleUser@example.com"); // exemplo
    localStorage.setItem("userNome", "Usuário Google"); // exemplo
    navigate("/intro");
  };

  const handleGoogleFailure = () => {
    console.log("Falha no cadastro com Google");
    setErro("Não foi possível cadastrar com o Google.");
  };

  return (
    <div className="cadastro-container">
      <div className="cadastro-box">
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

          {erro && (
            <div
              className="erro"
              style={{ color: "red", fontSize: "14px", marginBottom: "10px" }}
            >
              {erro}
            </div>
          )}

          <button type="submit">Cadastrar</button>
        </form>

        {/* BOTÃO CADASTRAR COM GOOGLE */}
        <div style={{ margin: "15px 0", textAlign: "center" }}>
          <GoogleLogin
            text="signup_with"
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleFailure}
          />
        </div>

        <p>
          Já tem conta?{" "}
          <span
            className="link-login"
            onClick={() => navigate("/login")}
            style={{ cursor: "pointer", color: "#4ae0e0" }}
          >
            Entrar
          </span>
        </p>
      </div>
    </div>
  );
};

export default Cadastro;
