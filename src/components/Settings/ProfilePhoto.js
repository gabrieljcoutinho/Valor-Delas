import cameraIcon from "../../imgs/camera.png";

const ProfilePhoto = ({ imagem, nome, corBorda, circleRef, onClick }) => (
  <div className="profile-wrapper">
    <div
      className="profile-circle"
      ref={circleRef}
      style={{ borderColor: corBorda }}
      onClick={onClick}
    >
      <img
        src={imagem || cameraIcon}
        alt="Perfil"
        className={imagem ? "profile-img" : "camera-icon"}
      />
    </div>

    <span className="profile-nome">{nome}</span>
  </div>
);

export default ProfilePhoto;
