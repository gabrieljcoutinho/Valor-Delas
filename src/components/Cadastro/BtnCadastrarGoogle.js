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
        // Pega os dados do usuário usando a API Google People
        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: {
            Authorization: `Bearer ${tokenResponse.access_token}`,
          },
        });

        const profile = await res.json();

        // profile.name tem o nome do usuário
        // profile.email tem o email
        const nome = profile.name || profile.email.split("@")[0];

        localStorage.setItem("userEmail", profile.email.toLowerCase());
        localStorage.setItem("userName", nome); // salva o nome real

        if (onGoogleSuccess) onGoogleSuccess();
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
