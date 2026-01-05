import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Header from "./components/Header";

// Páginas
import Login from "./routes/pages/Login";
import Cadastro from "./routes/pages/Cadastro";
import Home from "./routes/pages/Home";
import Chat from "./routes/pages/Chat";
import Configuracao from "./routes/pages/Configuracao";
import Intro from "./components/Intro";

function App() {
  const location = useLocation();

  // Oculta Header em rotas específicas
  const hideHeader = ["/", "/login", "/cadastro"].includes(location.pathname);

  return (
    <GoogleOAuthProvider clientId="793731772958-n2aoqb2bqu6a8lqso1kip86gokl1f3r4.apps.googleusercontent.com">
      <div className="App">
        {!hideHeader && <Header />}
        <Routes>
          {/* Redirecionamento padrão */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Autenticação */}
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          {/* Introdução */}
          <Route path="/intro" element={<Intro />} />

          {/* Páginas principais */}
          <Route path="/home" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/configuracao" element={<Configuracao />} />

          {/* Rota coringa */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;
