import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import "../CSS/Cadastro/btnGoogleCadastro.css";
import iconeGoogle from "../imgs/iconeGoogle.svg";

const BtnCadastrarGoogle = () => {

  // Configuração do login/cadastro
  const cadastrar = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log("Cadastro/Login realizado!", tokenResponse);
      // Aqui você pode redirecionar o usuário ou salvar os dados
    },
    onError: () => {
      console.log('Erro ao tentar cadastrar com Google');
    },
  });

  return (
    <div>
      {/* Mantive a tag <a> como você pediu, adicionando o evento de clique */}
      <a
        className='btnCadastrarGoogle'
        onClick={() => cadastrar()}
        style={{ cursor: 'pointer', textDecoration: 'none' }}
      >
        <img src={iconeGoogle} alt="Google" />
        Cadastrar com Google
      </a>
    </div>
  );
};

export default BtnCadastrarGoogle;