import React from "react";
import "../CSS/Cadastro/btnGoogleCadastro.css";

const BtnLoginGoogle = () => {
  const handleGoogleLogin = () => {
    console.log("Login com Google clicado");
  };

  return (
    <a className="btn-google" onClick={handleGoogleLogin}>
      <img
        src="https://developers.google.com/identity/images/g-logo.png"
        alt="Google"
        style={{ width: "18px", marginRight: "10px" }}
      />
      Logar com Google
    </a>
  );
};

export default BtnLoginGoogle;
