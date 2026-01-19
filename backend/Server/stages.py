from datetime import date
from typing import Dict
import hashlib

INITIAL_STAGE = "Novo"

class Lead:
    def __init__(self, name: str, company: str, email: str, stage: str = None, created: str = None):
        self.name = name
        self.company = company
        self.email = email
        self.stage = stage if stage is not None else INITIAL_STAGE
        self.created = created if created else date.today().strftime("%d/%m/%Y")

    def to_dict(self) -> Dict:
        return {
            "name": self.name, "company": self.company,
            "email": self.email, "stage": self.stage, "created": self.created
        }

    @classmethod
    def from_dict(cls, data: Dict) -> 'Lead':
        return cls(name=data.get("name"), company=data.get("company"),
                   email=data.get("email"), stage=data.get("stage"), created=data.get("created"))

class User:
    def __init__(self, email: str, name: str, auth_type: str, password: str = None, is_hashed: bool = False):
        self.email = email
        self.name = name
        self.auth_type = auth_type # "google" ou "manual"

        if auth_type == "manual" and password and not is_hashed:
            # Transforma a senha em um código seguro (SHA-256)
            self.password_hash = hashlib.sha256(password.encode()).hexdigest()
        else:
            self.password_hash = password # Já é hash ou é None (Google)

    def to_dict(self) -> Dict:
        return {
            "email": self.email,
            "name": self.name,
            "auth_type": self.auth_type,
            "password_hash": self.password_hash
        }