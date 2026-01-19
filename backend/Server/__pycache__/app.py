from flask import Flask, request, jsonify
from flask_cors import CORS
from repo import UserRepo
from stages import User

app = Flask(__name__)
CORS(app) # Isso permite que o seu Front-end fale com o Python
repo = UserRepo()

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    # Pega os dados que vieram do formulário do site
    new_user = User(
        email=data.get('email'),
        name=data.get('name'),
        auth_type=data.get('auth_type', 'manual'),
        password=data.get('password')
    )

    if repo.save_user(new_user):
        return jsonify({"message": "Usuário salvo no users.json!"}), 201
    return jsonify({"message": "Erro: Usuário já existe"}), 400

if __name__ == "__main__":
    app.run(port=5000, debug=True)