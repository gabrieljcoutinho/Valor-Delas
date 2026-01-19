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
    <head><meta charset="UTF-8"><title>Backend Status</title></head>
    <body style="background: #1a1a2e; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif;">
        <div style="text-align: center; padding: 40px; background: rgba(255,255,255,0.05); border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);">
            <h1>Servidor Ativo</h1>
            <p>API Endpoint: http://localhost:5000</p>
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

# --- NOVA ROTA: SALVAR TIPO DE SERVIÇO ---
@app.route('/salvar_servicos', methods=['POST', 'OPTIONS'])
def salvar_servicos():
    if request.method == 'OPTIONS': return make_response({}, 200)
    data = request.json
    email = data.get('email', '').lower()
    servicos = data.get('servicos') # Recebe array: ["limpar", "baba"]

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