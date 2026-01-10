import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import "../CSS/Login/btnGoogleLogin.css";
import iconeGoogle from "../imgs/iconeGoogle.svg";

// Receba a prop onLoginSuccess
const BtnLogarGoogle = ({ onLoginSuccess }) => {

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => {
      console.log("Login realizado com sucesso!", codeResponse);

      // 1. Opcional: Salvar algo no localStorage como você fez no manual
      localStorage.setItem("userEmail", "google-user@auth.com");

      // 2. Chama a função de redirecionamento que veio do pai
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    },
    onError: (error) => {
      console.log('Falha no Login:', error);
    },
  });

  return (
    <div>
      <button
        type="button" // Use button em vez de <a> para melhor semântica
        className='btnLogarGoogle'
        onClick={() => login()}
        style={{ border: 'none', background: 'none', cursor: 'pointer' }}
      >
        <img src={iconeGoogle} alt="Google" />
        Logar com Google
      </button>
    </div>
  );
};

export default BtnLogarGoogle;