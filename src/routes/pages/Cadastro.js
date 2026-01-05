import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

import "../../CSS/Cadastro/index.css";
import "../../CSS/Cadastro/cadastroBox.css";
import "../../CSS/Cadastro/cadastro.css";
import "../../CSS/Cadastro/input.css";
import "../../CSS/Cadastro/linkLogin.css";

const Cadastro = () => {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const [erro, setErro] = useState("");

  // Cadastro normal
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
    localStorage.setItem("userNome", nome);

    navigate("/intro");
  };

  // Cadastro via Google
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

        {/* Botão Google abaixo do botão Cadastrar */}
        <div style={{ marginTop: "15px" }}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            useOneTap={false} // só abre quando o usuário clicar
          />
        </div>

        <p style={{ marginTop: "15px" }}>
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
