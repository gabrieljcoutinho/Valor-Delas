from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Libera o React (3000) para falar com o Flask (5000)
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}}, supports_credentials=True)

repo = UserRepo()

# Cabeçalho para o erro de Cross-Origin-Opener-Policy do Google sumir
@app.after_request
def add_headers(response):
    response.headers['Cross-Origin-Opener-Policy'] = 'same-origin-allow-popups'
    return response

# Rota de Cadastro (Você disse que funciona, mas adicionei OPTIONS por segurança)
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
        return jsonify({"message": "Cadastrado!"}), 201
    return jsonify({"message": "E-mail já cadastrado"}), 400

# Rota de Login - É AQUI QUE ESTÁ O SEU ERRO DE CORS
@app.route('/login', methods=['POST', 'OPTIONS'])
def login():
    # Isso aqui mata o erro "preflight request doesn't pass access control check"
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    email = data.get('email', '').lower()
    auth_type = data.get('auth_type', 'manual')
    password = data.get('password')

    # Lê o users.json através do seu repo
    users = repo._read()

    # Procura o cara no seu "banco" (o arquivo JSON)
    user = next((u for u in users if u['email'] == email), None)

    if not user:
        return jsonify({"message": "Conta não encontrada!"}), 404

    # Se achou no JSON e for Google
    if auth_type == "google":
        if user.get('auth_type') == "google":
            return jsonify({"message": "OK", "name": user['name']}), 200
        else:
            return jsonify({"message": "Use senha para este email!"}), 400

    # Se for manual, checa a senha
    if not password:
        return jsonify({"message": "Senha vazia"}), 400

    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    if user.get('password_hash') == pw_hash:
        return jsonify({"message": "Logado!", "name": user['name']}), 200

    return jsonify({"message": "Senha incorreta!"}), 401

if __name__ == "__main__":
    app.run(port=5000, debug=True)