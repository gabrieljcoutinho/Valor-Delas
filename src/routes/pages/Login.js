import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../../CSS/Login/index/index.css";
import "../../CSS/Login/areaLogin/loginContainer.css";
import "../../CSS/Login/areaLogin/loginBox.css";
import "../../CSS/Login/btns/btnLogar.css";
import "../../CSS/Login/animacao/animacaoDeArrastar.css";
import "../../CSS/Login/animacao/erroMessagem.css";

import BtnLogarGoogle from "../../components/Login/BtnLogarGoogle";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [showSenha, setShowSenha] = useState(false);
  const [anim, setAnim] = useState("slide-in-left");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");

    if (!email || !senha) {
      setErro("Preencha todos os campos!");
      return;
    }

    try {
      // PERGUNTA PARA O PYTHON SE ESSE CARA EXISTE
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.toLowerCase(),
          password: senha,
          auth_type: "manual"
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // SE O PYTHON DISSER OK, ELE ENTRA
        localStorage.setItem("userEmail", email.toLowerCase());
        localStorage.setItem("userName", data.name);
        navigate("/intro");
      } else {
        // SE NÃO, MOSTRA O ERRO DO PYTHON (CONTA NÃO ENCONTRADA OU SENHA INCORRETA)
        setErro(data.message);
      }
    } catch (err) {
      setErro("Servidor Python offline!");
    }
  };

  const irParaCadastro = () => {
    setAnim("slide-out-left");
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
            <span className="olhinho" onClick={() => setShowSenha(!showSenha)}>
              {showSenha ? "🙈" : "👁️"}
            </span>
          </div>

          {erro && <div className="erro-mensagem">{erro}</div>}

          <button type="submit" className="btnEntrarLogin">Entrar</button>
          <br />
          <BtnLogarGoogle setErroExterno={setErro} />
        </form>
        <p className="cadastro-texto">
          Não tem conta? <span onClick={irParaCadastro} className="link-login">Cadastre-se</span>
        </p>
      </div>
    </div>
  );
};

export default Login;