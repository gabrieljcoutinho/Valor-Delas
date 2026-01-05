import React from "react";
import { useGoogleLogin } from "@react-oauth/google";
import iconGoogle from "../imgs/google.png";
import "../CSS/Login/contaGoogle.css";

const GoogleButton = ({ onLoginSuccess }) => {
  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log("Login bem-sucedido!", tokenResponse);
      if (onLoginSuccess) onLoginSuccess(tokenResponse);
    },
    onError: () => {
      console.log("Erro ao fazer login");
    },
    flow: "implicit",           // Retorna token direto no front-end
    prompt: "select_account",   // 👈 força mostrar a tela de seleção de contas
  });

  return (
    <button className="google-btn" onClick={() => login()}>
      <img src={iconGoogle} alt="Google" className="google-icon" />
      Entrar com Google
    </button>
  );
};

export default GoogleButton;
