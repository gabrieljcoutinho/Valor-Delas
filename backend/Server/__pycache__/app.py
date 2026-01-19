from flask import Flask, request, jsonify
from flask_cors import CORS
from repo import UserRepo
from stages import User

app = Flask(__name__)
# O CORS é OBRIGATÓRIO para o React conseguir falar com o Python
CORS(app)

repo = UserRepo()

@app.route('/register', methods=['POST'])
def register():
    data = request.json

    # Criamos o objeto de usuário com o que veio do site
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

if __name__ == "__main__":
    print("🚀 Servidor de Cadastro rodando em http://localhost:5000")
    app.run(port=5000, debug=True)