import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../../CSS/Cadastro/video/videoAposCadastro.css";

const VideoAposCadastro = ({ onClose }) => {
  const videoRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.play().catch(() => {
          videoRef.current.muted = true;
          videoRef.current.play();
        });
      }
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const fecharVideo = () => {
    if (onClose) onClose();
    navigate("/intro");
  };

  return (
    <div className="video-container">
      <button className="btn-fechar-video" onClick={fecharVideo}>✕</button>

      <video
        ref={videoRef}
        src="/video/intro.mp4"
        className="video-full"
        playsInline
        onEnded={fecharVideo}
      />
    </div>
  );
};

export default VideoAposCadastro;
