import React, { useMemo } from "react";
import "../../CSS/Setting/nomeUsuario.css";

const NomeUsuario = ({ email }) => {
  const nomeUsuario = useMemo(() => {
    if (!email) return "";

    const partes = email
      .split("@")[0]
      .match(/[A-Z]?[a-z]+/g);

    return partes
      ? partes.map(p => p[0].toUpperCase() + p.slice(1)).join(" ")
      : email;
  }, [email]);

  return <span className="profile-nome">{nomeUsuario}</span>;
};

export default NomeUsuario;
