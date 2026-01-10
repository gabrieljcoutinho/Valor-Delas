import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

// Componentes
import Header from "./components/Header";
import Intro from "./components/Intro";

// Páginas
import Login from "./routes/pages/Login";
import Cadastro from "./routes/pages/Cadastro";
import Home from "./routes/pages/Home";
import Chat from "./routes/pages/Chat";
import Configuracao from "./routes/pages/Configuracao";

function App() {
  const location = useLocation();

  // Oculta Header em rotas específicas
  const hideHeader = ["/", "/login", "/cadastro"].includes(location.pathname);

  // O CLIENT ID abaixo foi extraído da sua imagem do Google Cloud
  const GOOGLE_CLIENT_ID = "793731772958-8ls80s6ck6jhdrccppkhjap7unr3hvt0.apps.googleusercontent.com";

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="App">
        {/* Renderiza o Header apenas se não estiver nas rotas de login/cadastro */}
        {!hideHeader && <Header />}

        <Routes>
          {/* Redirecionamento padrão: quem entra na raiz '/' vai para '/login' */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Rotas de Autenticação */}
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          {/* Rota de Introdução */}
          <Route path="/intro" element={<Intro />} />

          {/* Páginas principais do sistema */}
          <Route path="/home" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/configuracao" element={<Configuracao />} />

          {/* Rota coringa: qualquer endereço inexistente manda para o login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;