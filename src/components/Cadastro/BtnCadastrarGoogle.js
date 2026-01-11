import React from "react";
import { useGoogleLogin } from "@react-oauth/google";
import "../../CSS/Cadastro/btnGoogleCadastro.css";
import iconeGoogle from "../../imgs/iconeGoogle.svg";

const BtnCadastrarGoogle = ({ onGoogleSuccess }) => {
  const cadastrar = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log("Google Login OK", tokenResponse);

      // Simulação de usuário salvo
      localStorage.setItem("userEmail", "google-user@auth.com");

      if (onGoogleSuccess) {
        onGoogleSuccess();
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
    >
      <img src={iconeGoogle} alt="Google" />
      <span>Cadastrar com Google</span>
    </button>
  );
};

export default BtnCadastrarGoogle;
