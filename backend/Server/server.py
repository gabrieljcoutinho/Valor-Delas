from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from repo import UserRepo
from stages import User
import hashlib

app = Flask(__name__)

# Configuração de CORS completa
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})

repo = UserRepo()

@app.route('/')
def home():
    return "API Online"

@app.after_request
def add_headers(response):
    response.headers['Cross-Origin-Opener-Policy'] = 'same-origin-allow-popups'
    return response

# ----------------- REGISTER -----------------
@app.route('/register', methods=['POST', 'OPTIONS'])
def register():
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json

    # Criando hash de senha apenas se for cadastro manual
    password_hash = None
    if data.get('auth_type') == 'manual' and data.get('password'):
        password_hash = hashlib.sha256(data['password'].encode()).hexdigest()

    new_user = User(
        email=data.get('email').lower(),
        name=data.get('name'),
        auth_type=data.get('auth_type'),
        password_hash=password_hash
    )

    if repo.save_user(new_user):
        return jsonify({"message": "Usuário cadastrado!"}), 201
    return jsonify({"message": "Erro: E-mail já cadastrado."}), 400

# ----------------- LOGIN -----------------
@app.route('/login', methods=['POST', 'OPTIONS'])
def login():
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    email = data.get('email', '').lower()
    password = data.get('password')  # pode ser None
    users = repo._read()
    user = next((u for u in users if u['email'] == email), None)

    if not user:
        return jsonify({"message": "Conta não cadastrada!"}), 404

    # LOGIN GOOGLE
    if user.get('auth_type') == 'google':
        return jsonify({
            "message": "Logado com Google!",
            "name": user['name'],
            "acao": user.get('acao', ''),
            "servicos": user.get('tipo_de_servico', [])
        }), 200

    # LOGIN MANUAL
    if not password:
        return jsonify({"message": "Senha obrigatória para login manual!"}), 400

    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    if user.get('password_hash') == pw_hash:
        return jsonify({
            "message": "Logado!",
            "name": user['name'],
            "acao": user.get('acao', ''),
            "servicos": user.get('tipo_de_servico', [])
        }), 200

    return jsonify({"message": "Senha incorreta!"}), 401

# ----------------- ESCOLHER AÇÃO -----------------
@app.route('/escolher_acao', methods=['POST', 'OPTIONS'])
def escolher_acao():
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    email = data.get('email', '').lower()
    acao = data.get('acao')
    users = repo._read()
    for user in users:
        if user['email'] == email:
            user['acao'] = acao
            repo._write(users)
            return jsonify({"message": "Ação salva!"}), 200
    return jsonify({"message": "Usuário não encontrado!"}), 404

# ----------------- SALVAR SERVIÇOS -----------------
@app.route('/salvar_servicos', methods=['POST', 'OPTIONS'])
def salvar_servicos():
    if request.method == 'OPTIONS':
        return make_response({}, 200)

    data = request.json
    email = data.get('email', '').lower()
    servicos = data.get('servicos')
    users = repo._read()
    for user in users:
        if user['email'] == email:
            user['tipo_de_servico'] = servicos
            repo._write(users)
            return jsonify({"message": "Serviços salvos!"}), 200
    return jsonify({"message": "Usuário não encontrado!"}), 404

# ----------------- GET MATCHES -----------------
@app.route('/get_matches', methods=['GET'])
def get_matches():
    email_logado = request.args.get('email', '').lower()
    users = repo._read()

    # Busca o usuário logado no JSON
    me = next((u for u in users if u['email'] == email_logado), None)
    if not me:
        return jsonify({"error": "Usuário logado não encontrado no banco"}), 404

    minha_acao = me.get('acao')  # 'contratar' ou 'trabalhar'
    meus_servicos = me.get('tipo_de_servico', [])

    matches = []
    for u in users:
        if u['email'] == email_logado:
            continue
        if u.get('acao') and u.get('acao') != minha_acao:
            seus_servicos_outra_pessoa = u.get('tipo_de_servico', [])
            tem_servico_em_comum = any(s in meus_servicos for s in seus_servicos_outra_pessoa)
            if tem_servico_em_comum or "faz-tudo" in meus_servicos or "faz-tudo" in seus_servicos_outra_pessoa:
                matches.append({
                    "name": u.get('name'),
                    "email": u.get('email'),
                    "servicos": seus_servicos_outra_pessoa,
                    "acao": u.get('acao')
                })
    return jsonify(matches), 200

if __name__ == "__main__":
    app.run(port=5000, debug=True)
