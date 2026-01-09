import React from "react";
import "../CSS/Cadastro/btnGoogleCadastro.css";

const CLIENT_ID = "SEU_CLIENT_ID";
const REDIRECT_URI = "http://localhost:3000/oauth/callback";
const SCOPE = "openid email profile";

const BtnCadastroGoogle = () => {
  const handleGoogleCadastro = () => {
    const authUrl =
      "https://accounts.google.com/o/oauth2/v2/auth" +
      `?client_id=${CLIENT_ID}` +
      `&redirect_uri=${REDIRECT_URI}` +
      `&response_type=code` +
      `&scope=${encodeURIComponent(SCOPE)}` +
      `&access_type=offline` +
      `&prompt=select_account` +
      `&state=cadastro`; // 👈 identifica cadastro

    window.location.href = authUrl;
  };

  return (
    <button className="btn-google-cadastro" onClick={handleGoogleCadastro}>
      <img
        src="https://developers.google.com/identity/images/g-logo.png"
        alt="Google"
      />
      Cadastrar com Google
    </button>
  );
};

export default BtnCadastroGoogle;
