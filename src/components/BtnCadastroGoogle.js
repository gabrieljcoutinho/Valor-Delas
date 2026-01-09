import React from "react";
import "../CSS/Cadastro/btnGoogleCadastro.css";



const BtnCadastroGoogle = () => {
  const handleGoogleCadastro = () => {
    console.log("Cadastro com Google clicado");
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
