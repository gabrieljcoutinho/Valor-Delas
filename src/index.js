import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import './CSS/Reset.css';
import { GoogleOAuthProvider } from "@react-oauth/google";

// Substitua pelo seu CLIENT_ID do Google
const CLIENT_ID = "SEU_CLIENT_ID_DO_GOOGLE";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <GoogleOAuthProvider clientId={CLIENT_ID}>
    <HashRouter>
      <App />
    </HashRouter>
  </GoogleOAuthProvider>
);
