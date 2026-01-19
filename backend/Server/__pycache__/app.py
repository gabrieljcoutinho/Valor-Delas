from flask import Flask, request, jsonify
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)
# O CORS permite que o seu React (porta 3000) fale com o Python (porta 5000)
CORS(app)

repo = UserRepo()

# --- ROTA DE CADASTRO ---
@app.route('/register', methods=['POST'])
def register():
    data = request.json
    new_user = User(
        email=data.get('email'),
        name=data.get('name'),
        auth_type=data.get('auth_type', 'manual'),
        password=data.get('password')
    )

    if repo.save_user(new_user):
        print(f"✅ Usuário {new_user.email} salvo no arquivo users.json!")
        return jsonify({"message": "Cadastrado com sucesso!"}), 201
    else:
        return jsonify({"message": "Erro: E-mail já cadastrado."}), 400

# --- NOVA ROTA DE LOGIN (COM VALIDAÇÃO) ---
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email').lower()
    password = data.get('password')
    auth_type = data.get('auth_type', 'manual')

    # 1. Busca todos os usuários do arquivo JSON
    users = repo._read()

    # 2. Procura se o email enviado existe na lista
    user = next((u for u in users if u['email'] == email), None)

    if not user:
        return jsonify({"message": "Conta não encontrada! Cadastre-se primeiro."}), 404

    # 3. Se for login via Google, só precisamos saber se o email existe e é do tipo google
    if auth_type == "google":
        if user['auth_type'] == "google":
            return jsonify({"message": "Login Google OK", "name": user['name']}), 200
        else:
            return jsonify({"message": "Este email foi cadastrado manualmente com senha!"}), 400

    # 4. Se for login manual, verifica a senha (usando Hash)
    if not password:
        return jsonify({"message": "Senha não informada."}), 400

    # Transforma a senha digitada em hash para comparar com a salva
    pw_hash = hashlib.sha256(password.encode()).hexdigest()

    if user.get('password_hash') == pw_hash:
        print(f"🔓 Usuário {email} logado com sucesso!")
        return jsonify({"message": "Logado com sucesso!", "name": user['name']}), 200
    else:
        return jsonify({"message": "Senha incorreta!"}), 401

if __name__ == "__main__":
    print("🚀 Servidor rodando em http://localhost:5000")
    app.run(port=5000, debug=True)