import React, { useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import "../../CSS/Cadastro/btns/btnGoogleCadastro.css";
import iconeGoogle from "../../imgs/iconeGoogle.svg";

const BtnCadastrarGoogle = ({ onGoogleSuccess }) => {
  const [loading, setLoading] = useState(false);

  const cadastrar = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        // Busca os dados do perfil do Google
        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: {
            Authorization: `Bearer ${tokenResponse.access_token}`,
          },
        });

        const profile = await res.json();

        // Organiza os dados para enviar ao componente pai (Cadastro.js)
        const userData = {
          name: profile.name || profile.email.split("@")[0],
          email: profile.email.toLowerCase()
        };

        // Salva no navegador por precaução
        localStorage.setItem("userEmail", userData.email);
        localStorage.setItem("userName", userData.name);

        // AQUI ESTAVA O ERRO: Agora passamos os dados para o Cadastro.js
        if (onGoogleSuccess) {
          onGoogleSuccess(userData);
        }

      } catch (err) {
        console.error("Erro ao obter dados do Google:", err);
      } finally {
        setLoading(false);
      }
    },
    onError: () => {
      console.error("Erro ao tentar cadastrar com Google");
    },
  });

  return (
    <button
      type="button"
      className="btnCadastrarGoogle"
      onClick={cadastrar}
      disabled={loading}
    >
      <img src={iconeGoogle} alt="Google" />
      <span>{loading ? "Carregando..." : "Cadastrar com Google"}</span>
    </button>
  );
};

export default BtnCadastrarGoogle;