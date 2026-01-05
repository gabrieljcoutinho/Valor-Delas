import { useState } from "react";

const LocalizacaoInput = ({ value, onChange }) => {
  const [loading, setLoading] = useState(false);

  const obterCidade = () => {
    if (loading) return;

    if (!navigator.geolocation) {
      alert("Seu navegador não suporta geolocalização");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
          );

          const data = await response.json();

          const cidade =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "";

          onChange(cidade); // 🔥 PREENCHE AUTOMATICAMENTE
        } catch (error) {
          console.error("Erro ao detectar cidade", error);
        } finally {
          setLoading(false);
        }
      },
      () => setLoading(false)
    );
  };

  return (
    <div className="field">
      <input
        type="text"
        placeholder={loading ? "Detectando sua cidade..." : "Sua cidade"}
        value={value}
        onFocus={obterCidade}   // 👈 AO CLICAR, DETECTA
        readOnly               // 👈 evita digitação manual (opcional)
      />
    </div>
  );
};

export default LocalizacaoInput;
