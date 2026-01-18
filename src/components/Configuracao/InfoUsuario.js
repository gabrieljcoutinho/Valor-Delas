import React, { useState, useEffect } from "react";

// ===== CSS =====
import "../../CSS/InformacoesUsuario/btn/botaoSalvar.css";
import "../../CSS/InformacoesUsuario/card/CardUsuario.css";
import "../../CSS/InformacoesUsuario/photo/FotoPerfil.css";
import "../../CSS/InformacoesUsuario/inputs/InputsUsuario.css";
import "../../CSS/InformacoesUsuario/overlay/OverlayUsuario.css";
import "../../CSS/InformacoesUsuario/mostrarFundos.css";
import "../../CSS/InformacoesUsuario/btnSalvarFundo.css";

// ===== IMAGENS IMPORTADAS =====
import fundo1 from "../../imgs/FundoInfoUser/arvores.webp";
import fundo2 from "../../imgs/FundoInfoUser/campo.jpg";
import fundo3 from "../../imgs/FundoInfoUser/chuvaEarvore.jpg";
import fundo4 from "../../imgs/FundoInfoUser/entrada.png";
import fundo5 from "../../imgs/FundoInfoUser/fundoCaverna.jpg";
import fundo6 from "../../imgs/FundoInfoUser/fundoPlantaSimples.avif";
import fundo7 from "../../imgs/FundoInfoUser/gelo.jpg";
import fundo8 from "../../imgs/FundoInfoUser/madeira.jpg";
import fundo9 from "../../imgs/FundoInfoUser/montanha.jpg";
import fundo10 from "../../imgs/FundoInfoUser/neve.jpg";
import fundo11 from "../../imgs/FundoInfoUser/nuvens.avif";
import fundo12 from "../../imgs/FundoInfoUser/praia.jpg";
import fundo13 from "../../imgs/FundoInfoUser/trigo.jpg";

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

  const [fundoCard, setFundoCard] = useState(null);
  const [mostrarFundos, setMostrarFundos] = useState(false);

  // Mudei para iniciar como preto ("black") para aparecer no card vazio
  const [corLetra, setCorLetra] = useState("black");

  const fundos = [
    fundo1, fundo2, fundo3, fundo4, fundo5, fundo6, fundo7,
    fundo8, fundo9, fundo10, fundo11, fundo12, fundo13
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

    setDadosUsuario({ nome, idade, telefone, preco, estado, uf });
    fecharOverlay();
  };

  return (
    <>
      <div
        className={`info-usuario-card ${dadosUsuario ? "preenchido" : "vazio"}`}
        onClick={abrirOverlay}
        style={{
          backgroundImage: fundoCard ? `url(${fundoCard})` : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: corLetra, // Controla a cor de tudo que estiver lá dentro
        }}
      >
        {fotoPerfil && (
          <div
            className="foto-perfil-lateral"
            style={{ backgroundImage: `url(${fotoPerfil})` }}
          />
        )}

        <div className="info-resumo" style={{ color: corLetra }}>
          {dadosUsuario ? (
            <>
              <strong style={{ color: "inherit" }}>{dadosUsuario.nome}</strong>
              <div style={{ color: "inherit" }}>{dadosUsuario.idade} anos • {dadosUsuario.telefone}</div>
              <div style={{ color: "inherit" }}>{dadosUsuario.estado} ({dadosUsuario.uf})</div>
              <div style={{ color: "inherit" }}>R$ {dadosUsuario.preco}</div>
            </>
          ) : (
            <span style={{ color: "inherit", fontWeight: "bold" }}>
              ➕ Adicionar informações do usuário
            </span>
          )}
        </div>
      </div>

      {abrir && (
        <div className={`info-overlay ${animacao}`}>
          <div className="info-overlay-header">
            <h2>Informações do Usuário</h2>
            <button onClick={fecharOverlay}>✕</button>
          </div>

          <div className="info-overlay-conteudo">
            {[
              ["nome", nome, setNome, "Nome"],
              ["idade", idade, setIdade, "Idade"],
              ["telefone", telefone, setTelefone, "Telefone"],
              ["preco", preco, setPreco, "Preço"],
              ["estado", estado, setEstado, "Estado"],
              ["uf", uf, setUf, "UF"],
            ].map(([campo, valor, setter, placeholder]) => (
              <div className="campo" key={campo}>
                <input
                  value={valor}
                  placeholder={placeholder}
                  maxLength={campo === "uf" ? 2 : undefined}
                  onChange={(e) =>
                    setter(campo === "uf" ? e.target.value.toUpperCase() : e.target.value)
                  }
                />

                {campo === "uf" && (
                  <div style={{ marginTop: "15px" }}>

                    {/* SELETOR DE COR DA LETRA - EXATAMENTE ABAIXO DO UF */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
                      <span style={{ fontWeight: "bold", fontSize: "14px", color: "#333" }}>Cor da Letra:</span>
                      <div
                        onClick={() => setCorLetra("white")}
                        style={{
                          width: "25px", height: "25px", borderRadius: "50%", backgroundColor: "white",
                          border: corLetra === "white" ? "2px solid #007bff" : "1px solid #ccc", cursor: "pointer"
                        }}
                      />
                      <div
                        onClick={() => setCorLetra("black")}
                        style={{
                          width: "25px", height: "25px", borderRadius: "50%", backgroundColor: "black",
                          border: corLetra === "black" ? "2px solid #007bff" : "1px solid #ccc", cursor: "pointer"
                        }}
                      />
                    </div>

                    <div className="wrapper-botao-fundo">
                      <button
                        type="button"
                        className="btn-fundo-card"
                        onClick={() => setMostrarFundos(!mostrarFundos)}
                      >
                        Fundo Card
                      </button>

                      {mostrarFundos && (
                        <div className="container-selecao-fundos">
                          {fundos.map((img, index) => (
                            <div
                              key={index}
                              onClick={() => setFundoCard(img)}
                              className={`fundo-opcao ${fundoCard === img ? "selecionado" : ""}`}
                              style={{ backgroundImage: `url(${img})` }}
                            />
                          ))}
                        </div>
                      )}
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