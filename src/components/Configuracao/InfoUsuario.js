import React, { useState, useEffect } from "react";

// ===== CSS =====
import "../../CSS/InformacoesUsuario/btn/botaoSalvar.css";
import "../../CSS/InformacoesUsuario/card/CardUsuario.css";
import "../../CSS/InformacoesUsuario/photo/FotoPerfil.css";
import "../../CSS/InformacoesUsuario/inputs/InputsUsuario.css";
import "../../CSS/InformacoesUsuario/overlay/OverlayUsuario.css";
import "../../CSS/InformacoesUsuario/mostrarFundos.css";
import "../../CSS/InformacoesUsuario/btnSalvarFundo.css";
import "../../CSS/InformacoesUsuario/seletorCores.css";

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
import fundo14 from "../../imgs/FundoInfoUser/espaco.jpg" ;
import fundo15 from "../../imgs/FundoInfoUser/ceuEstrelado.jpg" ;

const InfoUsuario = ({ fotoPerfil: fotoPerfilProp }) => {
  const [abrir, setAbrir] = useState(false);
  const [animacao, setAnimacao] = useState("");

  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [telefone, setTelefone] = useState("");
  const [preco, setPreco] = useState("");
  const [estado, setEstado] = useState("");
  const [uf, setUf] = useState("");

  const [corSelecionada, setCorSelecionada] = useState("#000000");
  const [corSalva, setCorSalva] = useState("#000000");

  const [fotoPerfil, setFotoPerfil] = useState(fotoPerfilProp || null);
  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [erros, setErros] = useState({});

  const [fundoCard, setFundoCard] = useState(null);
  const [mostrarFundos, setMostrarFundos] = useState(false); // Esse controla a tela cheia agora

  const fundos = [
    fundo1, fundo2, fundo3, fundo4, fundo5, fundo6, fundo7,
    fundo8, fundo9, fundo10, fundo11, fundo12, fundo13, fundo14,
    fundo15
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

    setCorSalva(corSelecionada);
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
          color: corSalva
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
              <strong style={{ color: corSalva }}>{dadosUsuario.nome}</strong>
              <div>{dadosUsuario.idade} anos • {dadosUsuario.telefone}</div>
              <div>{dadosUsuario.estado} ({dadosUsuario.uf})</div>
              <div>R$ {dadosUsuario.preco}</div>
            </>
          ) : (
            <span>➕ Adicionar informações do usuário</span>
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
                  className={erros[campo] ? "input-erro" : ""}
                  maxLength={campo === "uf" ? 2 : undefined}
                  onChange={(e) =>
                    setter(campo === "uf" ? e.target.value.toUpperCase() : e.target.value)
                  }
                />

                {campo === "uf" && (
                  <div className="container-opcoes-estilo">
                    <div className="linha-seletor-cor">
                      <span className="label-cor">Cor da Letra:</span>
                      <div className="container-circulos">
                        <div
                          className={`circulo-cor cor-preto ${corSelecionada === "#000000" ? "ativo" : ""}`}
                          onClick={() => setCorSelecionada("#000000")}
                        />
                        <div
                          className={`circulo-cor cor-branco ${corSelecionada === "#ffffff" ? "ativo" : ""}`}
                          onClick={() => setCorSelecionada("#ffffff")}
                        />
                        <div
                          className={`circulo-cor cor-vermelho ${corSelecionada === "#FF0000" ? "ativo" : ""}`}
                          onClick={() => setCorSelecionada("#FF0000")}
                        />
                      </div>
                    </div>

                    <div className="wrapper-botao-fundo">
                      <button
                        className="btn-fundo-card"
                        type="button"
                        onClick={() => setMostrarFundos(true)}
                      >
                        Fundo Card
                      </button>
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

      {/* TELA CHEIA PARA ESCOLHER O FUNDO (SÓ ABRE SE MOSTRARFUNDOS FOR TRUE) */}
      {mostrarFundos && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "#ffffff",
          zIndex: 99999,
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxSizing: "border-box"
        }}>
          <div style={{ width: "100%", maxWidth: "1200px", display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
            <h1 style={{ color: "#333", margin: 0 }}>Escolha uma imagem de fundo</h1>
            <button
              onClick={() => setMostrarFundos(false)}
              style={{ padding: "10px 20px", cursor: "pointer", background: "#333", color: "#fff", border: "none", borderRadius: "5px" }}
            >
              FECHAR [X]
            </button>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
            width: "100%",
            maxWidth: "1200px",
            overflowY: "auto"
          }}>
            {fundos.map((img, index) => (
              <div
                key={index}
                onClick={() => {
                  setFundoCard(img);
                  setMostrarFundos(false);
                }}
                className={`fundo-opcao ${fundoCard === img ? "selecionado" : ""}`}
                style={{
                  backgroundImage: `url(${img})`,
                  height: "180px",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: "10px",
                  cursor: "pointer",
                  border: fundoCard === img ? "4px solid #007bff" : "2px solid #eee"
                }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default InfoUsuario;