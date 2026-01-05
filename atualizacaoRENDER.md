# 🚀 Projeto Valor Delas - Sistema de Autenticação

Este repositório contém o sistema de login e cadastro do projeto **Valor Delas**, com o frontend hospedado na **Vercel** e o backend (Python/Flask) hospedado no **Render**.

## 🔗 Links Oficiais
* **Frontend (Site):** `https://valor-delas.vercel.app` (Substitua pelo seu link da Vercel)
* **Backend (API):** `https://backend-valor-delas.onrender.com`
* **Lista de Usuários (JSON):** `https://backend-valor-delas.onrender.com/usuarios`

---

## 🛠️ Configuração de Ambiente (Importante)

Para que o sistema funcione corretamente, os arquivos `Login.js` e `Cadastro.js` devem apontar para a URL correta do backend no Render.

**No código React:**
```javascript
const API_URL = "[https://backend-valor-delas.onrender.com](https://backend-valor-delas.onrender.com)";