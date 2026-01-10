import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import "../CSS/Login/btnGoogleLogin.css";
import iconeGoogle from "../imgs/iconeGoogle.svg";

const BtnLogarGoogle = () => {

  // Função que será disparada ao clicar
  const login = useGoogleLogin({
    onSuccess: (codeResponse) => {
      console.log("Login realizado com sucesso!", codeResponse);
      // Aqui você recebe o token para autenticar o usuário
    },
    onError: (error) => {
      console.log('Falha no Login:', error);
    },
  });

  return (
    <div>
      {/* Alterado para <button> para funcionar corretamente o clique */}
      <a
        className='btnLogarGoogle'
        onClick={() => login()}
        style={{ border: 'none', background: 'none', cursor: 'pointer' }}
      >
        <img src={iconeGoogle} alt="Google" />
        Logar com Google
      </a>
    </div>
  );
};

export default BtnLogarGoogle;