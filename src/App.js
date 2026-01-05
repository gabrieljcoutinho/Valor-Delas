import React, { useState } from "react";
import Header from "./components/Header";

// Páginas
import Login from "./routes/pages/Login";
import Cadastro from "./routes/pages/Cadastro";
import Home from "./routes/pages/Home";
import Chat from "./routes/pages/Chat";
import Configuracao from "./routes/pages/Configuracao";
import Intro from "./components/Intro";

function App() {
  // Estado para controlar qual "página" mostrar
  const [paginaAtual, setPaginaAtual] = useState("login"); // default: login

  // Função para mudar "página"
  const mudarPagina = (novaPagina) => {
    setPaginaAtual(novaPagina);
  };

  // Decide se mostra Header
  const hideHeader = ["login", "cadastro"].includes(paginaAtual);

  return (
    <div className="App">
      {!hideHeader && <Header />}

      {/* Renderiza componentes com base no estado */}
      {paginaAtual === "login" && <Login irPara={mudarPagina} />}
      {paginaAtual === "cadastro" && <Cadastro irPara={mudarPagina} />}
      {paginaAtual === "intro" && <Intro irPara={mudarPagina} />}
      {paginaAtual === "home" && <Home irPara={mudarPagina} />}
      {paginaAtual === "chat" && <Chat irPara={mudarPagina} />}
      {paginaAtual === "configuracao" && <Configuracao irPara={mudarPagina} />}
    </div>
  );
}

export default App;
