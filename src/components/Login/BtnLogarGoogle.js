import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom'; // Importe o navigate aqui
import "../../CSS/Login/btnGoogleLogin.css";
import iconeGoogle from "../../imgs/iconeGoogle.svg";

const BtnLogarGoogle = () => {
  const navigate = useNavigate(); // Inicialize o hook

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => {
      console.log("Login realizado com sucesso!", codeResponse);

      // Salva algo no storage para simular o login (igual ao seu manual)
      localStorage.setItem("userEmail", "google-user@auth.com");

      // REDIRECIONA PARA A INTRO
      navigate("/intro");
    },
    onError: (error) => {
      console.log('Falha no Login:', error);
    },
    // Adicione isso se o erro de Cross-Origin persistir:
    flow: 'implicit',
  });

  return (
    <button
      type="button"
      className='btnLogarGoogle'
      onClick={() => login()}
      style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
    >
      <img src={iconeGoogle} alt="Google" />
      Logar com Google
    </button>
  );
};

export default BtnLogarGoogle;