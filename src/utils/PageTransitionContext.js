import React, { createContext, useContext, useState } from "react";

const PageTransitionContext = createContext();

export const PageTransitionProvider = ({ children }) => {
  const [active, setActive] = useState(false);

  const startTransition = (callback) => {
    setActive(true);

    setTimeout(() => {
      callback(); // troca de rota
    }, 500);

    setTimeout(() => {
      setActive(false);
    }, 900);
  };

  return (
    <PageTransitionContext.Provider value={{ active, startTransition }}>
      {children}
    </PageTransitionContext.Provider>
  );
};

export const usePageTransition = () => useContext(PageTransitionContext);
