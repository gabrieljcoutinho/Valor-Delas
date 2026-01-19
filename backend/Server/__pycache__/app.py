from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Configuração de CORS para aceitar as requisições do React
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}}, supports_credentials=True)

repo = UserRepo()

# Cabeçalho para evitar erros de política de pop-up do Google
@app.after_request
def add_headers(response):
    response.headers['Cross-Origin-Opener-Policy'] = 'same-origin-allow-popups'
    return response

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    new_user = User(
        email=data.get('email'),
        name=data.get('name'),
        auth_type=data.get('auth_type'),
        password=data.get('password')
    )

    if repo.save_user(new_user):
        print(f"✅ Usuário {new_user.email} salvo no users.json!")
        return jsonify({"message": "Usuário cadastrado com sucesso!"}), 201
    else:
        return jsonify({"message": "Erro: Este e-mail já está cadastrado."}), 400

# ROTA DE LOGIN - ADICIONADA PARA FUNCIONAR COM O SEU JSON
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email', '').lower()
    password = data.get('password')
    auth_type = data.get('auth_type', 'manual')

    # Busca todos os usuários do seu users.json
    users = repo._read()

    # Procura o usuário pelo email
    user = next((u for u in users if u['email'] == email), None)

    if not user:
        print(f"❌ Login negado: {email} não encontrado.")
        return jsonify({"message": "Conta não encontrada!"}), 404

    # Se for login via Google
    if auth_type == "google":
        if user.get('auth_type') == "google":
            return jsonify({"message": "Logado!", "name": user['name']}), 200
        return jsonify({"message": "Este email exige senha manual!"}), 400

    # Validação de Senha Manual (usando o Hash do stages.py)
    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    if user.get('password_hash') == pw_hash:
        print(f"🔓 Usuário {email} logou com sucesso!")
        return jsonify({"message": "Logado!", "name": user['name']}), 200

    return jsonify({"message": "Senha incorreta!"}), 401

if __name__ == "__main__":
    print("🚀 Servidor Python rodando na porta 5000...")
    app.run(port=5000, debug=True)