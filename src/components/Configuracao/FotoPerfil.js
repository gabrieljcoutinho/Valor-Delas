import React, {
  useRef,
  useState,
  useEffect,
  forwardRef
} from "react";
import cameraIcon from "../../imgs/iconeCamera Perfil.png";

// COMPONENTE VISUAL DO CÍRCULO
import ProfileCircle from "./ProfileCircle";

// CSS
import "../../CSS/Setting/Photo/profile.css";
import "../../CSS/Setting/Photo/camera.css";
import "../../CSS/Setting/Photo/preview.css";
import "../../CSS/Setting/btns/btnFoto.css";

const FotoPerfil = forwardRef(({ userEmail }, circleRef) => {
  const fotoKey = `perfil_foto_${userEmail}`;

  const [imagem, setImagem] = useState(null);
  const [menuAberto, setMenuAberto] = useState(false);
  const [cameraAberta, setCameraAberta] = useState(false);

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const menuRef = useRef(null);
  const streamRef = useRef(null);

  /* =======================
     CARREGAR FOTO
  ======================= */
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
  }, [menuAberto, circleRef]);

  /* =======================
     UPLOAD DE IMAGEM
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

      const fotoFinal = canvas.toDataURL("image/jpeg", 0.5);
      localStorage.setItem(fotoKey, fotoFinal);
      setImagem(fotoFinal);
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
      alert("Erro ao acessar a câmera");
      setCameraAberta(false);
    }
  };

  const capturarFoto = () => {
    const tamanho = 300;
    canvasRef.current.width = tamanho;
    canvasRef.current.height = tamanho;

    const ctx = canvasRef.current.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, tamanho, tamanho);

    const foto = canvasRef.current.toDataURL("image/jpeg", 0.5);
    localStorage.setItem(fotoKey, foto);
    setImagem(foto);

    fecharCamera();
  };

  const fecharCamera = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    setCameraAberta(false);
  };

  const removerFoto = () => {
    localStorage.removeItem(fotoKey);
    setImagem(null);
    setMenuAberto(false);
  };

  return (
    <>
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

      {menuAberto && (
        <div className="opcoes-box" ref={menuRef}>
          <button onClick={abrirCamera} className="btnDaFoto">Tirar foto</button>
          <button onClick={escolherImagem} className="btnDaFoto">Escolher foto</button>
          {imagem && (
            <button className="btnDaFoto" onClick={removerFoto}>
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
            <button onClick={capturarFoto}>Capturar</button>
            <button onClick={fecharCamera}>Cancelar</button>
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
    </>
  );
});

export default FotoPerfil;
