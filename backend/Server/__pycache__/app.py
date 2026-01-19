from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Libera o React (3000) para falar com o Flask (5000)
# Adicionei os headers permitidos para o navegador não travar o Login
CORS(app, resources={r"/*": {
    "origins": "http://localhost:3000",
    "allow_headers": ["Content-Type", "Authorization"],
    "methods": ["GET", "POST", "OPTIONS"]
}}, supports_credentials=True)

repo = UserRepo()

@app.after_request
def add_headers(response):
    # Resolve o erro de pop-up do Google e libera o acesso total entre as portas
    response.headers['Cross-Origin-Opener-Policy'] = 'same-origin-allow-popups'
    response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization'
    response.headers['Access-Control-Allow-Methods'] = 'POST, GET, OPTIONS'
    return response

@app.route('/register', methods=['POST', 'OPTIONS'])
def register():
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    # Cria o usuário para verificar se já existe e salvar
    new_user = User(
        email=data.get('email').lower(), # Sempre minúsculo pra não dar erro
        name=data.get('name'),
        auth_type=data.get('auth_type', 'manual'),
        password=data.get('password')
    )

    if repo.save_user(new_user):
        print(f"✅ Registrado no JSON: {new_user.email}")
        return jsonify({"message": "Cadastrado!"}), 201
    return jsonify({"message": "E-mail já cadastrado"}), 400

@app.route('/login', methods=['POST', 'OPTIONS'])
def login():
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    email = data.get('email', '').lower()
    auth_type = data.get('auth_type', 'manual')
    password = data.get('password')

    # 1. Abre o users.json e lê todo mundo
    users = repo._read()

    # 2. Procura se esse e-mail específico está no arquivo
    user = next((u for u in users if u['email'] == email), None)

    # 3. SE NÃO ESTIVER NO JSON, BARRA AQUI!
    if not user:
        print(f"❌ Bloqueado: {email} não encontrado no arquivo.")
        return jsonify({"message": "Conta não encontrada! Cadastre-se primeiro."}), 404

    # 4. Se achou, verifica o tipo de login
    if auth_type == "google":
        if user.get('auth_type') == "google":
            return jsonify({"message": "OK", "name": user['name']}), 200
        return jsonify({"message": "Use senha manual para este email!"}), 400

    # 5. Se for manual, checa o hash da senha
    if not password:
        return jsonify({"message": "Senha vazia"}), 400

    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    if user.get('password_hash') == pw_hash:
        print(f"🔓 Logado: {email}")
        return jsonify({"message": "Logado!", "name": user['name']}), 200

    return jsonify({"message": "Senha incorreta!"}), 401

if __name__ == "__main__":
    app.run(port=5000, debug=True)