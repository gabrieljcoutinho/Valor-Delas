import React, { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import "../../CSS/Login/btns/btnGoogleLogin.css";
import iconeGoogle from "../../imgs/iconeGoogle.svg";

const BtnLogarGoogle = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        // Pega os dados do usuário usando a API do Google
        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: {
            Authorization: `Bearer ${tokenResponse.access_token}`,
          },
        });

        const profile = await res.json();

        // Salva email e nome real no localStorage
        localStorage.setItem("userEmail", profile.email.toLowerCase());
        localStorage.setItem("userName", profile.name); // Nome real da conta Google

        // Redireciona para a intro
        navigate("/intro");
      } catch (err) {
        console.error("Erro ao buscar perfil Google:", err);
      } finally {
        setLoading(false);
      }
    },
    onError: (error) => {
      console.log('Falha no Login:', error);
    },
    flow: 'implicit', // necessário para alguns erros de CORS
  });

  return (
    <button
      type="button"
      className='btnLogarGoogle'
      onClick={() => login()}
      style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
      disabled={loading}
    >
      <img src={iconeGoogle} alt="Google" />
      <span style={{ marginLeft: '8px' }}>
        {loading ? "Carregando..." : "Logar com Google"}
      </span>
    </button>
  );
};

export default BtnLogarGoogle;
