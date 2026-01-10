import React from 'react'

import "../CSS/Cadastro/btnGoogleCadastro.css"

import iconeGoogle from "../imgs/iconeGoogle.svg"

const BtnCadastrarGoogle = () => {
  return (
      <div>
      <a className='btnCadastrarGoogle'>
        <img
          src={iconeGoogle} alt="Google"
        />
        Cadastrar com Google
      </a>
    </div>
  )
}

export default BtnCadastrarGoogle
