from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Configuração de CORS
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})

repo = UserRepo()

# ROTA INICIAL: Para não dar "Not Found" ao abrir no navegador
@app.route('/')
def home():
    return '''
    <html>
        <head>
            <title>Status do Servidor</title>
            <style>
                body {
                    background-color: #121212;
                    color: #00ff00;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    font-family: sans-serif;
                }
                .status-card {
                    border: 2px solid #00ff00;
                    padding: 20px 40px;
                    border-radius: 10px;
                    box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);
                }
            </style>
        </head>
        <body>
            <div class="status-card">
                <h1>Servidor Rodando</h1>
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

if __name__ == "__main__":
    app.run(port=5000, debug=True)