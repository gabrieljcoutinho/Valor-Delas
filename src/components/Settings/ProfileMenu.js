const ProfileMenu = ({ imagem, abrirCamera, escolherImagem, removerFoto, menuRef }) => (
  <div className="opcoes-box" ref={menuRef}>
    <button onClick={abrirCamera}>Tirar foto</button>
    <button onClick={escolherImagem}>Escolher foto</button>

    {imagem && (
      <button className="btn-remover" onClick={removerFoto}>
        Remover foto
      </button>
    )}
  </div>
);

export default ProfileMenu;
