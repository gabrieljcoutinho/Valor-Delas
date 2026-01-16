import { useState } from "react";
import "../../CSS/Setting/btnPremium.css";
import "../../CSS/Setting/btnPremiumTrabalhador.css";

const PremiumTrabalhador = () => {
  const [showPlan, setShowPlan] = useState(false);

  const togglePlan = () => {
    setShowPlan((prev) => !prev);
  };

  return (
    <>
      <button
        className="premium-btn premium-trabalhador"
        type="button"
        onClick={togglePlan}
      >
        Modos Premiuns Trabalhador ✨
      </button>


    </>
  );
};

export default PremiumTrabalhador;
