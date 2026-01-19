import json
from pathlib import Path

class UserRepo:
    def __init__(self, db_filename: str = "users.json"):
        # Garante que salva na pasta 'Server'
        self.DB_PATH = Path(__file__).resolve().parent / db_filename
        if not self.DB_PATH.exists():
            self._write([])

    def _read(self):
        try:
            return json.loads(self.DB_PATH.read_text(encoding="utf-8"))
        except: return []

    def _write(self, data):
        self.DB_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")

    def save_user(self, user_obj):
        users = self._read()
        # Verifica duplicidade
        if any(u['email'] == user_obj.email for u in users):
            return False

        users.append(user_obj.to_dict())
        self._write(users)
        return True