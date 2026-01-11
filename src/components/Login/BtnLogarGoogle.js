import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import "../../CSS/Login/btnGoogleLogin.css"; // CSS do botão
import "../../CSS/Login/animacaoApgarEacender.css";
import iconeGoogle from "../../imgs/iconeGoogle.svg";

const BtnLogarGoogle = () => {
  const navigate = useNavigate();

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => {
      console.log("Login realizado com sucesso!", codeResponse);

      // Salva algo no storage para simular o login
      localStorage.setItem("userEmail", "google-user@auth.com");

      // Adiciona animação de fade-out ao body
      document.body.classList.add("fade-out");

      // Aguarda a animação terminar antes de navegar
      setTimeout(() => {
        navigate("/intro");
      }, 600); // tempo igual ao da animação em ms
    },
    onError: (error) => {
      console.log('Falha no Login:', error);
    },
    flow: 'implicit',
  });

  return (
    <button
      type="button"
      className='btnLogarGoogle'
      onClick={() => login()}
      style={{
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <img src={iconeGoogle} alt="Google" style={{ marginRight: '8px' }} />
      Logar com Google
    </button>
  );
};

export default BtnLogarGoogle;
