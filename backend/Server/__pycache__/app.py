from flask import Flask, request, jsonify
from flask_cors import CORS
from repo import UserRepo
from stages import User

app = Flask(__name__)
CORS(app) # Libera o acesso para o React
repo = UserRepo()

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
        print(f"✅ Usuário {new_user.email} salvo com sucesso!")
        return jsonify({"message": "Salvo no arquivo!"}), 201
    return jsonify({"message": "Usuário já existe!"}), 400

if __name__ == "__main__":
    app.run(port=5000, debug=True)