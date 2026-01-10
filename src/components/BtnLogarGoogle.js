import React from 'react'

import "../CSS/Login/btnGoogleLogin.css"

import iconeGoogle from "../imgs/iconeGoogle.svg"

const BtnLogarGoogle = () => {
  return (
    <div>
      <a className='btnLogarGoogle'>
        <img
          src={iconeGoogle} alt="Google"
        />
        Logar com Google
      </a>
    </div>
  )
}

export default BtnLogarGoogle
