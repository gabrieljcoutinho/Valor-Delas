import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

// --- SILENCIADOR DEFINITIVO DE ERROS DO GOOGLE ---
const suppressGoogleErrors = () => {
  const ignorePhrases = [
    "Cross-Origin-Opener-Policy",
    "window.closed",
    "block the window.closed call"
  ];

  const patchConsole = (method) => {
    const original = console[method];
    console[method] = (...args) => {
      const message = args.join(" ");
      if (ignorePhrases.some(phrase => message.includes(phrase))) {
        return; // Não mostra nada no console
      }
      original.apply(console, args);
    };
  };

  ["log", "warn", "error", "debug"].forEach(patchConsole);
};

suppressGoogleErrors(); // Executa antes de tudo
// ------------------------------------------------

// Seus imports de componentes continuam aqui...
import Header from "./components/Header";
import Intro from "./components/Intro";
import Login from "./routes/pages/Login";
import Cadastro from "./routes/pages/Cadastro";
import Home from "./routes/pages/Home";
import Chat from "./routes/pages/Chat";
import Configuracao from "./routes/pages/Configuracao";

const GOOGLE_CLIENT_ID = "793731772958-8ls80s6ck6jhdrccppkhjap7unr3hvt0.apps.googleusercontent.com";

function App() {
  const location = useLocation();
  const hideHeader = ["/", "/login", "/cadastro"].includes(location.pathname);

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="App">
        {!hideHeader && <Header />}
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/home" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/configuracao" element={<Configuracao />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;