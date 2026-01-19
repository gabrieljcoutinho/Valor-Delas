from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Configuração de CORS
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})

repo = UserRepo()

# ROTA INICIAL
@app.route('/')
def home():
    return '''
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Backend Status</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                background: radial-gradient(circle, #1a1a2e 0%, #0f0f1a 100%);
                color: #ffffff;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            }
            .container {
                text-align: center;
                padding: 40px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 20px;
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
                box-shadow: 0 15px 35px rgba(0,0,0,0.5);
            }
            .status-circle {
                width: 20px;
                height: 20px;
                background-color: #00f2fe;
                border-radius: 50%;
                display: inline-block;
                margin-right: 10px;
                box-shadow: 0 0 15px #00f2fe;
                animation: pulse 2s infinite;
            }
            h1 {
                font-size: 2.5rem;
                background: linear-gradient(to right, #00f2fe, #4facfe);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 10px;
            }
            p { color: #888; font-size: 1.1rem; }
            .info {
                margin-top: 20px;
                padding: 10px;
                background: rgba(0, 242, 254, 0.1);
                border-radius: 8px;
                font-family: monospace;
                color: #00f2fe;
            }
            @keyframes pulse {
                0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 242, 254, 0.7); }
                70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(0, 242, 254, 0); }
                100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 242, 254, 0); }
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1><span class="status-circle"></span>Servidor Ativo</h1>
            <p>O backend está processando requisições</p>
            <div class="info">API Endpoint: http://localhost:5000</div>
        </div>
    </body>
    </html>
    '''

@app.after_request
def add_headers(response):
    response.headers['Cross-Origin-Opener-Policy'] = 'same-origin-allow-popups'
    response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization'
    response.headers['Access-Control-Allow-Methods'] = 'GET,PUT,POST,DELETE,OPTIONS'
    return response

@app.route('/register', methods=['POST', 'OPTIONS'])
def register():
    if request.method == 'OPTIONS':
        return make_response({}, 200)
    data = request.json
    new_user = User(
        email=data.get('email'),
        name=data.get('name'),
        auth_type=data.get('auth_type'),
        password=data.get('password')
    )
    if repo.save_user(new_user):
        print(f"✅ Usuário {new_user.email} salvo!")
        return jsonify({"message": "Usuário cadastrado com sucesso!"}), 201
    return jsonify({"message": "Erro: E-mail já cadastrado."}), 400

@app.route('/login', methods=['POST', 'OPTIONS'])
def login():
    if request.method == 'OPTIONS':
        return make_response({}, 200)
    data = request.json
    email = data.get('email', '').lower()
    password = data.get('password')
    auth_type = data.get('auth_type', 'manual')
    users = repo._read()
    user = next((u for u in users if u['email'] == email), None)
    if not user:
        return jsonify({"message": "Conta não cadastrada!"}), 404
    if auth_type == "google":
        if user.get('auth_type') == "google":
            return jsonify({"message": "Logado!", "name": user['name']}), 200
        return jsonify({"message": "Use senha manual para este e-mail!"}), 400
    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    if user.get('password_hash') == pw_hash:
        print(f"🔓 Login autorizado para: {email}")
        return jsonify({"message": "Logado!", "name": user['name']}), 200
    return jsonify({"message": "Senha incorreta!"}), 401

# --- NOVA ROTA PARA SALVAR A AÇÃO ---
@app.route('/escolher_acao', methods=['POST', 'OPTIONS'])
def escolher_acao():
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    email = data.get('email', '').lower()
    acao = data.get('acao') # "contratar" ou "trabalhar"

    users = repo._read()
    user_found = False

    for user in users:
        if user['email'] == email:
            user['acao'] = acao # Adiciona ou atualiza o campo acao: "contratar" ou "trabalhar"
            user_found = True
            break

    if user_found:
        repo._write(users) # Salva a lista de volta no users.json
        print(f"🎯 Ação '{acao}' salva para o usuário {email}")
        return jsonify({"message": "Ação salva com sucesso!"}), 200

    return jsonify({"message": "Usuário não encontrado!"}), 404

if __name__ == "__main__":
    app.run(port=5000, debug=True)