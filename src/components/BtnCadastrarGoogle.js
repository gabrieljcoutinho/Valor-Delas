import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import "../CSS/Cadastro/btnGoogleCadastro.css";
import iconeGoogle from "../imgs/iconeGoogle.svg";

const BtnCadastrarGoogle = ({ onGoogleSuccess }) => {

  const cadastrar = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log("Google Login OK", tokenResponse);

      // Simula o salvamento do usuário
      localStorage.setItem("userEmail", "google-user@auth.com");

      // Dispara a função que está lá no componente Cadastro
      if (onGoogleSuccess) {
        onGoogleSuccess();
      }
    },
    onError: () => {
      console.log('Erro ao tentar cadastrar com Google');
    },
  });

  return (
    <button
      type="button"
      className='btnCadastrarGoogle'
      onClick={() => cadastrar()}
      style={{
        cursor: 'pointer',
        border: 'none',
        background: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        textDecoration: 'none'
      }}
    >
      <img src={iconeGoogle} alt="Google" style={{ marginRight: '8px' }} />
      Cadastrar com Google
    </button>
  );
};

export default BtnCadastrarGoogle;