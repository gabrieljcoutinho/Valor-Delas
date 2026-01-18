import React, { useState, useEffect } from "react";

import "../../CSS/InformacoesUsuario/btn/botao.css";
import "../../CSS/InformacoesUsuario/card/CardUsuario.css";
import "../../CSS/InformacoesUsuario/photo/FotoPerfil.css";
import "../../CSS/InformacoesUsuario/inputs/InputsUsuario.css";
import "../../CSS/InformacoesUsuario/overlay/OverlayUsuario.css";

const InfoUsuario = ({ fotoPerfil: fotoPerfilProp }) => {
  const [abrir, setAbrir] = useState(false);
  const [animacao, setAnimacao] = useState("");

  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [telefone, setTelefone] = useState("");
  const [preco, setPreco] = useState("");
  const [estado, setEstado] = useState("");
  const [uf, setUf] = useState("");

  const [fotoPerfil, setFotoPerfil] = useState(fotoPerfilProp || null);
  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [erros, setErros] = useState({});

  // 👉 FUNDO DO CARD
  const [fundoCard, setFundoCard] = useState(null);

  // 👉 IMAGENS DISPONÍVEIS
  const fundos = [
    "../../imgs/FundoInfoUser/arvores.webp",
    "../../imgs/FundoInfoUser/campo.jpg",
    "../../imgs/FundoInfoUser/",
        "../../imgs/FundoInfoUser/",
    "../../imgs/FundoInfoUser/",
    "../../imgs/FundoInfoUser/",
        "../../imgs/FundoInfoUser/",
    "../../imgs/FundoInfoUser/",
    "../../imgs/FundoInfoUser/",
        "../../imgs/FundoInfoUser/",
    "../../imgs/FundoInfoUser/",
    "../../imgs/FundoInfoUser/",
        "../../imgs/FundoInfoUser/",
  ];

  useEffect(() => {
    if (fotoPerfilProp) setFotoPerfil(fotoPerfilProp);
  }, [fotoPerfilProp]);

  const abrirOverlay = () => {
    setAbrir(true);
    setAnimacao("abrir");
  };

  const fecharOverlay = () => {
    setAnimacao("fechar");
    setTimeout(() => {
      setAbrir(false);
      setAnimacao("");
    }, 300);
  };

  const formatarTelefone = (numero) => {
    const numeros = numero.replace(/\D/g, "");
    if (numeros.length <= 2) return numeros;

    const ddd = numeros.slice(0, 2);
    const corpo = numeros.slice(2);

    return `(${ddd}) ${corpo.slice(0, corpo.length - 4)}-${corpo.slice(-4)}`;
  };

  const salvarInformacoes = () => {
    const novosErros = {};

    if (!nome) novosErros.nome = "Informe seu nome";
    if (!idade) novosErros.idade = "Informe sua idade";
    if (!telefone) novosErros.telefone = "Informe seu telefone";
    if (!preco) novosErros.preco = "Informe o preço";
    if (!estado) novosErros.estado = "Informe o estado";
    if (!uf) novosErros.uf = "Informe a UF";

    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    setDadosUsuario({
      nome,
      idade,
      telefone: formatarTelefone(telefone),
      preco: preco.includes(",") ? preco : `${preco},00`,
      estado,
      uf,
    });

    fecharOverlay();
  };

  return (
    <>
      {/* ===== CARD ===== */}
      <div
        className={`info-usuario-card ${
          dadosUsuario ? "preenchido" : "vazio"
        }`}
        onClick={abrirOverlay}
        style={{
          backgroundImage: fundoCard ? `url(${fundoCard})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {fotoPerfil && (
          <div
            className="foto-perfil-lateral"
            style={{ backgroundImage: `url(${fotoPerfil})` }}
          />
        )}

        <div className="info-resumo">
          {dadosUsuario ? (
            <>
              <strong>{dadosUsuario.nome}</strong>
              <div className="linha-detalhe">
                {dadosUsuario.idade} anos • {dadosUsuario.telefone} •{" "}
                {dadosUsuario.estado} ({dadosUsuario.uf})
              </div>
              <div className="linha-preco">R$ {dadosUsuario.preco}</div>
            </>
          ) : (
            <span className="texto-vazio">
              ➕ Adicionar informações do usuário
            </span>
          )}
        </div>
      </div>

      {/* ===== OVERLAY ===== */}
      {abrir && (
        <div className={`info-overlay ${animacao}`}>
          <div className="info-overlay-header">
            <h2>Informações do Usuário</h2>
            <button className="btn-fechar" onClick={fecharOverlay}>
              ✕
            </button>
          </div>

          <div className="info-overlay-conteudo">
            {[
              ["nome", nome, setNome, "Nome completo"],
              ["idade", idade, setIdade, "Idade"],
              ["telefone", telefone, setTelefone, "Telefone / WhatsApp"],
              ["preco", preco, setPreco, "Preço do serviço (R$)"],
              ["estado", estado, setEstado, "Estado"],
              ["uf", uf, setUf, "UF"],
            ].map(([campo, valor, setter, placeholder]) => (
              <div className="campo" key={campo}>
                <input
                  value={valor}
                  placeholder={placeholder}
                  maxLength={campo === "uf" ? 2 : undefined}
                  onChange={(e) =>
                    setter(
                      campo === "uf"
                        ? e.target.value.toUpperCase()
                        : e.target.value
                    )
                  }
                  className={erros[campo] ? "input-erro" : ""}
                />

                {erros[campo] && (
                  <span className="erro">{erros[campo]}</span>
                )}

                {/* 👉 FUNDO DO CARD ABAIXO DO UF */}
                {campo === "uf" && (
                  <div style={{ marginTop: "14px" }}>
                    <strong>Fundo do card</strong>

                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        marginTop: "8px",
                      }}
                    >
                      {fundos.map((img, index) => (
                        <div
                          key={index}
                          onClick={() => setFundoCard(img)}
                          style={{
                            width: "70px",
                            height: "50px",
                            backgroundImage: `url(${img})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            borderRadius: "8px",
                            cursor: "pointer",
                            border:
                              fundoCard === img
                                ? "2px solid red"
                                : "1px solid #000",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <button className="btn-salvar" onClick={salvarInformacoes}>
              Salvar informações
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default InfoUsuario;
