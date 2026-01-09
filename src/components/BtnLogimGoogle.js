import React from "react";
import "../CSS/Cadastro/btnGoogleCadastro.css"; // opcional, se quiser estilo separado

const BtnLoginGoogle = () => {
  const handleGoogleLogin = () => {
    // AQUI depois você pode integrar Firebase / OAuth / etc
    console.log("Login com Google clicado");
  };

  return (
    <button className="btn-google" onClick={handleGoogleLogin}>
      <img
        src="https://developers.google.com/identity/images/g-logo.png"
        alt="Google"
        style={{ width: "18px", marginRight: "10px" }}
      />
      Entrar com Google
    </button>
  );
};

export default BtnLoginGoogle;
