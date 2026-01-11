const CameraModal = ({ videoRef, canvasRef, capturarFoto, fecharCamera }) => (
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
);

export default CameraModal;
