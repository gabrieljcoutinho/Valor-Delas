import React, { useState, useEffect } from "react";

// ===== CSS =====
import "../../CSS/InformacoesUsuario/btn/botaoSalvar.css";
import "../../CSS/InformacoesUsuario/card/CardUsuario.css";
import "../../CSS/InformacoesUsuario/photo/FotoPerfil.css";
import "../../CSS/InformacoesUsuario/inputs/InputsUsuario.css";
import "../../CSS/InformacoesUsuario/overlay/OverlayUsuario.css";
import "../../CSS/InformacoesUsuario/btnSalvarFundo.css";
import "../../CSS/InformacoesUsuario/seletorCores.css";
import "../../CSS/InformacoesUsuario/overlayEscolherFundo.css";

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
import fundo14 from "../../imgs/FundoInfoUser/espaco.jpg";
import fundo15 from "../../imgs/FundoInfoUser/ceuEstrelado.jpg";
import fundo16 from "../../imgs/FundoInfoUser/cidade.jpg";
import fundo17 from "../../imgs/FundoInfoUser/cidadeNoite.jpg";
import fundo18 from "../../imgs/FundoInfoUser/pecas.png";
import fundo19 from "../../imgs/FundoInfoUser/neveEarvore.png";

const InfoUsuario = ({ fotoPerfil: fotoPerfilProp }) => {
  // Estados do Modal Principal
  const [abrir, setAbrir] = useState(false);
  const [animacao, setAnimacao] = useState("");

  // Estados dos Dados
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [telefone, setTelefone] = useState("");
  const [preco, setPreco] = useState("");
  const [estado, setEstado] = useState("");
  const [uf, setUf] = useState("");

  // Estados de Estilo
  const [corSelecionada, setCorSelecionada] = useState("#000000");
  const [corSalva, setCorSalva] = useState("#000000");
  const [fundoCard, setFundoCard] = useState(null);

  // Controle da Galeria Tela Cheia
  const [mostrarGaleria, setMostrarGaleria] = useState(false);

  const [fotoPerfil, setFotoPerfil] = useState(fotoPerfilProp || null);
  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [erros, setErros] = useState({});

  // Lista de Fundos com status de bloqueio
  // Você pode alterar 'bloqueado: true' para os fundos que deseja trancar
  const fundosGaleria = [
    { id: 1, img: fundo1, bloqueado: false },
    { id: 2, img: fundo2, bloqueado: false },
    { id: 3, img: fundo3, bloqueado: true },
    { id: 4, img: fundo4, bloqueado: false },
    { id: 5, img: fundo5, bloqueado: true },
    { id: 6, img: fundo6, bloqueado: false },
    { id: 7, img: fundo7, bloqueado: false },
    { id: 8, img: fundo8, bloqueado: false },
    { id: 9, img: fundo9, bloqueado: true },
    { id: 10, img: fundo10, bloqueado: false },
    { id: 11, img: fundo11, bloqueado: false },
    { id: 12, img: fundo12, bloqueado: false },
    { id: 13, img: fundo13, bloqueado: true },
    { id: 14, img: fundo14, bloqueado: false },
    { id: 15, img: fundo15, bloqueado: false },
    { id: 16, img: fundo16, bloqueado: true },
    { id: 17, img: fundo17, bloqueado: false },
    { id: 18, img: fundo18, bloqueado: false },
    { id: 19, img: fundo19, bloqueado: true },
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
      {/* CARD PRINCIPAL */}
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

      {/* MODAL DE FORMULÁRIO */}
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
                        {["#000000", "#ffffff", "#FF0000"].map((cor) => (
                          <div
                            key={cor}
                            className={`circulo-cor ${cor === "#000000" ? "cor-preto" : cor === "#ffffff" ? "cor-branco" : "cor-vermelho"} ${corSelecionada === cor ? "ativo" : ""}`}
                            onClick={() => setCorSelecionada(cor)}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="wrapper-botao-fundo">
                      <button
                        type="button"
                        className="btn-fundo-card"
                        onClick={() => setMostrarGaleria(true)}
                      >
                        Mudar Fundo do Card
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

      {/* GALERIA TELA CHEIA */}
      {mostrarGaleria && (
        <div className="overlay-galeria-full">
          <div className="galeria-content">
            <div className="galeria-header">
              <h3>Selecione uma imagem de fundo</h3>
              <button className="btn-confirmar-galeria" onClick={() => setMostrarGaleria(false)}>
                Confirmar Seleção
              </button>
            </div>

            <div className="galeria-grid">
              {fundosGaleria.map((item) => (
                <div
                  key={item.id}
                  className={`fundo-item-galeria ${fundoCard === item.img ? "ativo" : ""} ${item.bloqueado ? "fundo-bloqueado" : ""}`}
                  style={{
                    backgroundImage: `url(${item.img})`,
                    opacity: item.bloqueado ? 0.5 : 1,
                    cursor: item.bloqueado ? "not-allowed" : "pointer"
                  }}
                  onClick={() => {
                    if (!item.bloqueado) {
                      setFundoCard(item.img);
                    }
                  }}
                >
                  {/* Ícone de Cadeado */}
                  {item.bloqueado && (
                    <div className="cadeado-overlay">
                      <span>🔒</span>
                    </div>
                  )}

                  {/* Checkmark apenas se selecionado e não bloqueado */}
                  {fundoCard === item.img && !item.bloqueado && (
                    <div className="badge-selecionado">✓</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InfoUsuario;