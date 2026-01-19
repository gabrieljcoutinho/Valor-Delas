from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Configuração que libera a conversa entre React (3000) e Python (5000)
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}}, supports_credentials=True)

repo = UserRepo()

# Resolve o erro de popups do Google e cabeçalhos de segurança
@app.after_request
def add_headers(response):
    response.headers['Cross-Origin-Opener-Policy'] = 'same-origin-allow-popups'
    return response

# Rota de Cadastro ajustada com OPTIONS
@app.route('/register', methods=['POST', 'OPTIONS'])
def register():
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    new_user = User(
        email=data.get('email'),
        name=data.get('name'),
        auth_type=data.get('auth_type', 'manual'),
        password=data.get('password')
    )
    if repo.save_user(new_user):
        print(f"✅ Usuário {new_user.email} salvo!")
        return jsonify({"message": "Cadastrado!"}), 201
    return jsonify({"message": "Erro: E-mail já existe."}), 400

# Rota de Login ajustada com OPTIONS (isso resolve o erro de preflight)
@app.route('/login', methods=['POST', 'OPTIONS'])
def login():
    # O navegador pergunta primeiro se pode conectar, respondemos que sim aqui:
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    email = data.get('email', '').lower()
    password = data.get('password')
    auth_type = data.get('auth_type', 'manual')

    users = repo._read()
    user = next((u for u in users if u['email'] == email), None)

    if not user:
        print(f"❌ Tentativa de login: {email} não encontrado.")
        return jsonify({"message": "Conta não encontrada!"}), 404

    if auth_type == "google":
        if user.get('auth_type') == "google":
            return jsonify({"message": "OK", "name": user['name']}), 200
        return jsonify({"message": "Use senha manual para este email!"}), 400

    # Validação Manual
    if not password:
        return jsonify({"message": "Senha não informada!"}), 400

    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    if user.get('password_hash') == pw_hash:
        print(f"🔓 {email} logou com sucesso!")
        return jsonify({"message": "Logado!", "name": user['name']}), 200

    return jsonify({"message": "Senha incorreta!"}), 401

if __name__ == "__main__":
    print("🚀 Servidor rodando em http://localhost:5000")
    app.run(port=5000, debug=True)