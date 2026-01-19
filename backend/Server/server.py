from flask import Flask, request, jsonify
from flask_cors import CORS
from repo import UserRepo
from stages import User

app = Flask(__name__)
CORS(app) # Isso permite que o React (porta 3000) fale com o Python
repo = UserRepo()

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    new_user = User(data['email'], data['name'], data['auth_type'], data.get('password'))

    if repo.save_user(new_user):
        return jsonify({"message": "Sucesso!"}), 201
    else:
        return jsonify({"message": "Erro: Usuario ja existe"}), 400

if __name__ == "__main__":
    app.run(port=5000) # O backend rodará na 5000