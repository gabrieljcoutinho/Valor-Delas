from flask import Flask, request, jsonify
from flask_cors import CORS
from repo import UserRepo
from stages import User

app = Flask(__name__)
CORS(app) # Permite que o React (porta 3000) envie dados para cá
repo = UserRepo()

@app.route('/register', methods=['POST'])
def register():
    data = request.json

    # Criamos o objeto User com os dados vindos do site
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

if __name__ == "__main__":
    print("🚀 Servidor Python rodando na porta 5000...")
    app.run(port=5000, debug=True)