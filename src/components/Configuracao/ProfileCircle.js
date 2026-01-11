import React, { useEffect, useState, forwardRef } from "react";

const coresPerfil = ["#4a90e2", "#e94e77", "#4caf50", "#9b59b6", "#f5a623"];

const ProfileCircle = forwardRef(
  ({ children, onClick, className = "" }, ref) => {
    const [corBorda, setCorBorda] = useState("#4a90e2");

    useEffect(() => {
      setCorBorda(
        coresPerfil[Math.floor(Math.random() * coresPerfil.length)]
      );
    }, []);

    return (
      <div
        ref={ref}
        className={`profile-circle ${className}`}
        style={{ borderColor: corBorda }}
        onClick={onClick}
      >
        {children}
      </div>
    );
  }
);

export default ProfileCircle;
