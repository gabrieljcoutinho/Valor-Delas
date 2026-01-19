from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Configuração de CORS para permitir acesso do React
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})

repo = UserRepo()

@app.route('/')
def home():
    return '''
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>API Status | Backend Ativo</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                background: radial-gradient(circle at top right, #1e293b, #0f172a);
                color: #f8fafc;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            }
            .container {
                text-align: center;
                padding: 3rem;
                background: rgba(255, 255, 255, 0.03);
                backdrop-filter: blur(12px);
                border-radius: 24px;
                border: 1px solid rgba(255, 255, 255, 0.1);
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                max-width: 400px;
                width: 90%;
            }
            .status-dot {
                display: inline-block;
                width: 12px;
                height: 12px;
                background: #22c55e;
                border-radius: 50%;
                margin-right: 8px;
                box-shadow: 0 0 15px #22c55e;
                animation: pulse 2s infinite;
            }
            h1 { font-size: 1.8rem; margin-bottom: 1rem; font-weight: 600; }
            p { color: #94a3b8; font-size: 0.95rem; margin-bottom: 1.5rem; }
            .badge {
                display: inline-block;
                padding: 6px 12px;
                background: rgba(56, 189, 248, 0.1);
                color: #38bdf8;
                border-radius: 8px;
                font-family: monospace;
                border: 1px solid rgba(56, 189, 248, 0.2);
            }
            @keyframes pulse {
                0% { transform: scale(0.95); opacity: 0.7; }
                70% { transform: scale(1); opacity: 1; }
                100% { transform: scale(0.95); opacity: 0.7; }
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div style="margin-bottom: 20px;">
                <span class="status-dot"></span>
                <span style="color: #22c55e; font-weight: bold; text-transform: uppercase; font-size: 0.8rem;">Sistema Online</span>
            </div>
            <h1>Servidor Ativo</h1>
            <p>O backend está processando requisições corretamente.</p>
            <div class="badge">http://localhost:5000</div>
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
    if request.method == 'OPTIONS': return make_response({}, 200)
    data = request.json
    new_user = User(
        email=data.get('email'),
        name=data.get('name'),
        auth_type=data.get('auth_type'),
        password=data.get('password')
    )
    if repo.save_user(new_user):
        return jsonify({"message": "Usuário cadastrado!"}), 201
    return jsonify({"message": "Erro: E-mail já cadastrado."}), 400

@app.route('/login', methods=['POST', 'OPTIONS'])
def login():
    if request.method == 'OPTIONS': return make_response({}, 200)
    data = request.json
    email = data.get('email', '').lower()
    password = data.get('password')
    users = repo._read()
    user = next((u for u in users if u['email'] == email), None)
    if not user: return jsonify({"message": "Conta não cadastrada!"}), 404

    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    if user.get('password_hash') == pw_hash:
        return jsonify({"message": "Logado!", "name": user['name']}), 200
    return jsonify({"message": "Senha incorreta!"}), 401

@app.route('/escolher_acao', methods=['POST', 'OPTIONS'])
def escolher_acao():
    if request.method == 'OPTIONS': return make_response({}, 200)
    data = request.json
    email = data.get('email', '').lower()
    acao = data.get('acao')
    users = repo._read()
    for user in users:
        if user['email'] == email:
            user['acao'] = acao
            repo._write(users)
            print(f"🎯 Ação '{acao}' salva para {email}")
            return jsonify({"message": "Ação salva!"}), 200
    return jsonify({"message": "Usuário não encontrado!"}), 404

@app.route('/salvar_servicos', methods=['POST', 'OPTIONS'])
def salvar_servicos():
    if request.method == 'OPTIONS': return make_response({}, 200)
    data = request.json
    email = data.get('email', '').lower()
    servicos = data.get('servicos')

    users = repo._read()
    user_found = False
    for user in users:
        if user['email'] == email:
            user['tipo_de_servico'] = servicos
            user_found = True
            break

    if user_found:
        repo._write(users)
        print(f"🛠 Serviços {servicos} salvos para {email}")
        return jsonify({"message": "Serviços salvos!"}), 200
    return jsonify({"message": "Usuário não encontrado!"}), 404

if __name__ == "__main__":
    app.run(port=5000, debug=True)