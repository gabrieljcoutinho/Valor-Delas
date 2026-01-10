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

// Definição do ID fora do componente para evitar re-renderizações desnecessárias
const GOOGLE_CLIENT_ID = "793731772958-8ls80s6ck6jhdrccppkhjap7unr3hvt0.apps.googleusercontent.com";

function App() {
  const location = useLocation();

  // Rotas que não devem exibir o Header
  const hideHeaderRoutes = ["/", "/login", "/cadastro"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="App">
        {/* Renderiza o Header apenas se não estiver nas rotas ocultas */}
        {!shouldHideHeader && <Header />}

        <Routes>
          {/* Redirecionamento inicial */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Rotas de Autenticação */}
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          {/* Fluxo de Entrada */}
          <Route path="/intro" element={<Intro />} />

          {/* Dashboard e Funcionalidades */}
          <Route path="/home" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/configuracao" element={<Configuracao />} />

          {/* Fallback: Se a rota não existir, volta para o login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;