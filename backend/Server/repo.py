import json
from pathlib import Path
from typing import List, Dict

class UserRepo:
    def __init__(self, db_filename: str = "users.json"):
        # Localiza a pasta onde o repo.py está e define o caminho do JSON
        self.DB_PATH = Path(__file__).resolve().parent / db_filename
        if not self.DB_PATH.exists():
            self._write([])

    def _read(self) -> List[Dict]:
        try:
            return json.loads(self.DB_PATH.read_text(encoding="utf-8"))
        except:
            return []

    def _write(self, data: List[Dict]):
        self.DB_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")

    def save_user(self, user_obj):
        users = self._read()
        # Verifica se o email já existe para não duplicar
        if any(u['email'] == user_obj.email for u in users):
            return False

        users.append(user_obj.to_dict())
        self._write(users)
        return True