from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Configuração que permite o React (3000) conversar com o Python (5000)
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})

repo = UserRepo()

# Essa função responde à "pergunta" de segurança do navegador (CORS Preflight)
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
    # Isso aqui mata o erro "Response to preflight request doesn't pass access control check"
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    email = data.get('email', '').lower()
    password = data.get('password')
    auth_type = data.get('auth_type', 'manual')

    # Lê o users.json que o Cadastro acabou de escrever
    users = repo._read()
    user = next((u for u in users if u['email'] == email), None)

    if not user:
        return jsonify({"message": "Conta não cadastrada!"}), 404

    # Verifica se é Google ou Manual
    if auth_type == "google":
        if user.get('auth_type') == "google":
            return jsonify({"message": "Logado!", "name": user['name']}), 200
        return jsonify({"message": "Use senha manual para este e-mail!"}), 400

    # Valida a senha manual
    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    if user.get('password_hash') == pw_hash:
        print(f"🔓 Login autorizado para: {email}")
        return jsonify({"message": "Logado!", "name": user['name']}), 200

    return jsonify({"message": "Senha incorreta!"}), 401

if __name__ == "__main__":
    app.run(port=5000, debug=True)