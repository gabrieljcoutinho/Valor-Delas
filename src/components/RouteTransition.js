import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import "../CSS/TrocaLogimParaCadastro/index.css";

const RouteTransition = ({ children }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [direction, setDirection] = useState("");

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      const from = displayLocation.pathname;
      const to = location.pathname;

      if (from === "/login" && to === "/cadastro") {
        setDirection("slide-left");
      }

      if (from === "/cadastro" && to === "/login") {
        setDirection("slide-right");
      }

      setTimeout(() => {
        setDisplayLocation(location);
      }, 10);
    }
  }, [location, displayLocation]);

  return (
    <div className="auth-content-wrapper">
      <div key={displayLocation.pathname} className={`auth-content ${direction}`}>
        {children}
      </div>
    </div>
  );
};

export default RouteTransition;
