import hashlib
from datetime import date
from typing import Dict

class User:
    def __init__(self, email: str, name: str, auth_type: str, password: str = None, is_hashed: bool = False):
        self.email = email.lower()
        self.name = name
        self.auth_type = auth_type  # "google" ou "manual"

        # Se for manual, transforma a senha em hash seguro
        if auth_type == "manual" and password and not is_hashed:
            self.password_hash = hashlib.sha256(password.encode()).hexdigest()
        else:
            self.password_hash = password  # já hash ou None para Google

        self.acao = None
        self.tipo_de_servico = []

    def to_dict(self) -> Dict:
        return {
            "email": self.email,
            "name": self.name,
            "auth_type": self.auth_type,
            "password_hash": self.password_hash,
            "acao": self.acao,
            "tipo_de_servico": self.tipo_de_servico
        }

class Lead:
    def __init__(self, name: str, company: str, email: str, stage: str = "Novo", created: str = None):
        self.name = name
        self.company = company
        self.email = email
        self.stage = stage
        self.created = created if created else date.today().strftime("%d/%m/%Y")

    def to_dict(self) -> Dict:
        return {
            "name": self.name,
            "company": self.company,
            "email": self.email,
            "stage": self.stage,
            "created": self.created
        }
