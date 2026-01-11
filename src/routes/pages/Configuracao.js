import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import cameraIcon from "../../imgs/iconeCamera Perfil.png";

// CSS
import "../../CSS/Setting/index.css";
import "../../CSS/Setting/btnDeslogar.css";
import "../../CSS/Setting/profile.css";
import "../../CSS/Setting/camera.css";
import "../../CSS/Setting/preview.css";
import "../../CSS/Setting/nomeUsuario.css";

// COMPONENTES
import InfoUsuario from "../../components/Configuracao/InfoUsuario";
import ProfileCircle from "../../components/Configuracao/ProfileCircle";

const Configuracao = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");

  /* =======================
     PROTEÇÃO DE ROTA
  ======================= */
  useEffect(() => {
    if (!userEmail) navigate("/login");
  }, [userEmail, navigate]);

  /* =======================
     NOME DO USUÁRIO
  ======================= */
  const gerarNome = (email) => {
    if (!email) return "";
    const partes = email.split("@")[0].match(/[A-Z]?[a-z]+/g);
    return partes
      ? partes.map((p) => p[0].toUpperCase() + p.slice(1)).join(" ")
      : email;
  };

  const nomeUsuario = gerarNome(userEmail);

  /* =======================
     FOTO DE PERFIL
  ======================= */
  const fotoKey = `perfil_foto_${userEmail}`;
  const [imagem, setImagem] = useState(null);
  const [menuAberto, setMenuAberto] = useState(false);
  const [cameraAberta, setCameraAberta] = useState(false);

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const menuRef = useRef(null);
  const circleRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    const fotoSalva = localStorage.getItem(fotoKey);
    if (fotoSalva) setImagem(fotoSalva);
  }, [fotoKey]);

  /* =======================
     FECHAR MENU AO CLICAR FORA
  ======================= */
  useEffect(() => {
    const fecharMenu = (e) => {
      if (
        menuAberto &&
        !menuRef.current?.contains(e.target) &&
        !circleRef.current?.contains(e.target)
      ) {
        setMenuAberto(false);
      }
    };
    document.addEventListener("mousedown", fecharMenu);
    return () => document.removeEventListener("mousedown", fecharMenu);
  }, [menuAberto]);

  /* =======================
     ESCOLHER IMAGEM
  ======================= */
  const escolherImagem = () => {
    fileInputRef.current.click();
    setMenuAberto(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => processarImagem(reader.result);
    reader.readAsDataURL(file);
  };

  const processarImagem = (base64) => {
    const img = new Image();
    img.src = base64;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const tamanho = 300;
      canvas.width = tamanho;
      canvas.height = tamanho;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, tamanho, tamanho);

      const fotoReduzida = canvas.toDataURL("image/jpeg", 0.5);

      try {
        localStorage.setItem(fotoKey, fotoReduzida);
        setImagem(fotoReduzida);
      } catch {
        alert("A foto é muito grande para salvar localmente.");
      }
    };
  };

  /* =======================
     CÂMERA
  ======================= */
  const abrirCamera = async () => {
    setMenuAberto(false);
    setCameraAberta(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      videoRef.current.play();
    } catch {
      alert("Não foi possível acessar a câmera.");
      setCameraAberta(false);
    }
  };

  const capturarFoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    const tamanho = 300;
    canvas.width = tamanho;
    canvas.height = tamanho;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, tamanho, tamanho);

    const fotoBase64 = canvas.toDataURL("image/jpeg", 0.5);

    try {
      localStorage.setItem(fotoKey, fotoBase64);
      setImagem(fotoBase64);
    } catch {
      alert("A foto é muito grande.");
    }

    fecharCamera();
  };

  const fecharCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setCameraAberta(false);
  };

  const removerFoto = () => {
    setImagem(null);
    localStorage.removeItem(fotoKey);
    setMenuAberto(false);
  };

  /* =======================
     DESLOGAR
  ======================= */
  const deslogar = () => {
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="config-container">
      <div className="profile-wrapper">
        <ProfileCircle
          ref={circleRef}
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <img
            src={imagem || cameraIcon}
            alt="Perfil"
            className={imagem ? "profile-img" : "camera-icon"}
          />
        </ProfileCircle>

        <span className="profile-nome">{nomeUsuario}</span>

        <InfoUsuario />
      </div>

      {menuAberto && (
        <div className="opcoes-box" ref={menuRef}>
          <button onClick={abrirCamera}>Tirar foto</button>
          <button onClick={escolherImagem}>Escolher foto</button>
          {imagem && (
            <button className="btn-remover" onClick={removerFoto}>
              Remover foto
            </button>
          )}
        </div>
      )}

      {cameraAberta && (
        <div className="camera-overlay">
          <video ref={videoRef} className="video-preview" />
          <canvas ref={canvasRef} hidden />

          <div className="camera-botoes">
            <button className="btnDaCamera pequeno" onClick={capturarFoto}>
              Capturar
            </button>
            <button className="btnDaCamera pequeno" onClick={fecharCamera}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        hidden
        onChange={handleFileChange}
      />

      <button className="deslogar-btn" onClick={deslogar}>
        Deslogar
      </button>
    </div>
  );
};

export default Configuracao;
