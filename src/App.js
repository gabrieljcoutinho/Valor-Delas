import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

// SILENCIADOR DE ERRO (Coloque logo após os imports)
const originalError = console.error;
console.error = (...args) => {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('Cross-Origin-Opener-Policy')) return;
  originalError(...args);
};

// Componentes e Páginas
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