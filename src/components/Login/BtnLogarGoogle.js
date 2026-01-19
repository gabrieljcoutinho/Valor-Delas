import React, { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import "../../CSS/Login/btns/btnGoogleLogin.css";
import iconeGoogle from "../../imgs/iconeGoogle.svg";

const BtnLogarGoogle = ({ setErroExterno }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });

        const profile = await res.json();
        const emailGoogle = profile.email.toLowerCase();

        // VALIDA NO SEU SERVIDOR PYTHON
        const validateRes = await fetch("http://127.0.0.1:5000/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: emailGoogle,
            auth_type: "google"
          }),
        });

        const validateData = await validateRes.json();

        if (validateRes.ok) {
          localStorage.setItem("userEmail", emailGoogle);
          localStorage.setItem("userName", profile.name);
          navigate("/intro");
        } else {
          // BLOQUEIA E MOSTRA ERRO SE NÃO ESTIVER NO JSON
          if (setErroExterno) setErroExterno(validateData.message);
        }
      } catch (err) {
        if (setErroExterno) setErroExterno("Erro ao conectar com servidor Python");
      } finally {
        setLoading(false);
      }
    },
    onError: (error) => console.log('Falha no Login Google:', error),
    flow: 'implicit',
  });

  return (
    <button type="button" className='btnLogarGoogle' onClick={() => login()} disabled={loading}>
      <img src={iconeGoogle} alt="Google" />
      <span>{loading ? "Carregando..." : "Logar com Google"}</span>
    </button>
  );
};

export default BtnLogarGoogle;