import React from 'react'

import "../CSS/Login/btnGoogleLogin.css"

const BtnLogarGoogle = () => {
  return (
    <div>
      <a className='btnLogarGoogle'>
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
          alt="Google"
        />
        Logar com Google
      </a>
    </div>
  )
}

export default BtnLogarGoogle
