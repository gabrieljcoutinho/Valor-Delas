import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

  // Função para lidar com o cadastro via Google
  const handleGoogleSignup = () => {
    console.log("Iniciando cadastro com Google...");
    // Integração futura aqui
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

          {/* BOTÃO CADASTRAR COM GOOGLE */}
          <button
            type="button"
            className="google-btn"
            onClick={handleGoogleSignup}
            style={{
              marginTop: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              backgroundColor: "#fff",
              color: "#444",
              border: "1px solid #ddd",
              width: "100%",
              padding: "10px",
              cursor: "pointer",
              borderRadius: "5px",
              fontWeight: "bold"
            }}
          >
            <img
              src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg"
              alt="Google logo"
              style={{ width: "18px" }}
            />
            Cadastrar com Google
          </button>
        </form>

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