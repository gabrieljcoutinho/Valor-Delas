import express from "express";
import fetch from "node-fetch";
import jwt from "jsonwebtoken";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

/**
 * ROTA OAUTH GOOGLE
 */
app.post("/auth/google", async (req, res) => {
  const { code, state } = req.body;

  try {
    // 🔁 Troca code por tokens
    const tokenResponse = await fetch(
      "https://oauth2.googleapis.com/token",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code,
          client_id: process.env.CLIENT_ID,
          client_secret: process.env.CLIENT_SECRET,
          redirect_uri: process.env.REDIRECT_URI,
          grant_type: "authorization_code",
        }),
      }
    );

    const tokenData = await tokenResponse.json();

    if (!tokenData.id_token) {
      return res.status(400).json({ error: "Token inválido" });
    }

    // 🔍 Decodifica o ID TOKEN
    const userInfo = JSON.parse(
      Buffer.from(tokenData.id_token.split(".")[1], "base64").toString()
    );

    const user = {
      googleId: userInfo.sub,
      nome: userInfo.name,
      email: userInfo.email,
      foto: userInfo.picture,
    };

    // 🔐 Cria JWT da sua aplicação
    const appToken = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      action: state === "cadastro" ? "cadastro" : "login",
      user,
      token: appToken,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro no OAuth Google" });
  }
});

app.listen(4000, () =>
  console.log("🔥 Backend OAuth rodando em http://localhost:4000")
);
