from pathlib import Path
import json
from typing import List, Dict
from stages import Lead, User

class BaseRepo:
    def __init__(self, filename: str):
        self.DB_PATH = Path(__file__).resolve().parent / filename
        if not self.DB_PATH.exists():
            self._save([])

    def _load_raw(self) -> List[Dict]:
        try:
            return json.loads(self.DB_PATH.read_text(encoding="utf-8"))
        except: return []

    def _save(self, data: List[Dict]):
        self.DB_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")

class LeadRepo(BaseRepo):
    def __init__(self):
        super().__init__("leads.json")

    def load_leads(self) -> List[Lead]:
        return [Lead.from_dict(d) for d in self._load_raw()]

    def create(self, lead: Lead):
        leads = self.load_leads()
        leads.append(lead)
        self._save([l.to_dict() for l in leads])

class UserRepo(BaseRepo):
    def __init__(self):
        super().__init__("users.json")

    def save_user(self, user: User):
        users = self._load_raw()
        # Verifica se e-mail já existe
        if any(u['email'] == user.email for u in users):
            return False
        users.append(user.to_dict())
        self._save(users)
        return True