import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";


import "../CSS/Header/header.css";
import "../CSS/Header/nav.css";
import "../CSS/Header/mediaScreen.css";


import "../CSS/Header/configContent.css";

import "../CSS/Header/configLink.css";
import "../CSS/Header/configModal.css";



import "../CSS/Header/configCloser.css"





import Configuracao from "../../src/routes/pages/Configuracao";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [animClass, setAnimClass] = useState("");
  const [icon, setIcon] = useState(<i className="ri-global-line"></i>);
  const [prevPath, setPrevPath] = useState("/home"); // Página inicial agora é /home
  const [configOpen, setConfigOpen] = useState(false);
  const [configAnimating, setConfigAnimating] = useState(false);
  const location = useLocation();
  const modalRef = useRef(null);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // Ajusta a rota ativa, considerando que a Home é /home
  const isActive = (path) =>
    path === "/home" ? location.pathname === "/home" : location.pathname === path;

  const chooseIcon = (pathname) => {
    switch (pathname) {
      case "/home":
        return <i className="ri-global-line"></i>;
      case "/chat":
        return <i className="ri-chat-ai-2-line"></i>;
      default:
        return <i className="ri-global-line"></i>;
    }
  };

  // Animação de troca de ícone
  useEffect(() => {
    if (location.pathname === prevPath) return;
    const pathsOrder = ["/home", "/chat"];
    const prevIndex = pathsOrder.indexOf(prevPath);
    const currIndex = pathsOrder.indexOf(location.pathname);
    setAnimClass(currIndex > prevIndex ? "subindo-fade" : "descendo-fade");
    const timeout = setTimeout(() => {
      setIcon(chooseIcon(location.pathname));
      setAnimClass("");
      setPrevPath(location.pathname);
    }, 500);
    return () => clearTimeout(timeout);
  }, [location.pathname, prevPath]);

  // Fechar modal ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        closeConfig();
      }
    };
    if (configOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [configOpen]);

  const openConfig = () => {
    setConfigOpen(true);
    setConfigAnimating(true);
    closeMenu();
  };

  const closeConfig = () => {
    setConfigAnimating(false);
    setTimeout(() => setConfigOpen(false), 300); // tempo da animação
  };

  return (
    <header className="header container">
      <nav className="nav">
        {/* Logo */}
        <Link to="/home" className={`nav__logo`}>
          <span className={`logo-icon ${animClass}`}>{icon}</span>
        </Link>

        {/* Menu */}
        <div className={`nav__menu ${menuOpen ? "show-menu" : ""}`} id="nav-menu">
          <ul className="nav__list">
            {/* Home */}
            <li>
              <Link
                to="/home"
                onClick={closeMenu}
                className={`nav__link ${isActive("/home") ? "active" : ""}`}
              >
                <span>Home</span>
                <span>Home</span>
              </Link>
            </li>

            {/* Chat */}
            <li>
              <Link
                to="/chat"
                onClick={closeMenu}
                className={`nav__link ${isActive("/chat") ? "active" : ""}`}
              >
                <span>Chat</span>
                <span>Chat</span>
              </Link>
            </li>

            {/* Configuração */}
            <li>
              <Link
                to="/configuracao"
                onClick={(e) => {
                  e.preventDefault();
                  openConfig();
                }}
                className={`nav__link ${configOpen ? "active" : ""}`}
              >
                <span>
                  <i className="ri-settings-3-line config-icon"></i> Configuração
                </span>
                <span>
                  <i className="ri-settings-3-line config-icon"></i> Configuração
                </span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Botão hamburger */}
        <div className="nav__buttons">
          <button
            className={`nav__toggle ${menuOpen ? "show-icon" : ""}`}
            onClick={toggleMenu}
            id="nav-toggle"
          >
            <i className="ri-menu-line nav__burger"></i>
            <i className="ri-close-line nav__close"></i>
          </button>
        </div>
      </nav>

      {/* Modal Configuração com animação */}
      {configOpen && (
        <div className={`config-modal ${configAnimating ? "slide-in" : "slide-out"}`}>
          <div className="config-content" ref={modalRef}>
            <button className="config-close" onClick={closeConfig}>
              <i className="ri-close-line"></i>
            </button>
            <Configuracao />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
