from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pymongo import MongoClient
from bson import ObjectId

app = FastAPI()

# CORS (React em 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB
client = MongoClient("mongodb://localhost:27017")
db = client["local"]
col = db["jogador"]

class JogadorIn(BaseModel):
    jogador_nome: str
    jogador_idade: int
    jogador_time: str

def to_dict(doc):
    """Converte Mongo _id (ObjectId) para string e padroniza campos."""
    return {
        "id": str(doc["_id"]),
        "jogador_nome": doc.get("jogador_nome"),
        "jogador_idade": doc.get("jogador_idade"),
        "jogador_time": doc.get("jogador_time"),
    }

@app.get("/")
def inicio():
    return {"status": "ok", "docs": "http://127.0.0.1:8000/docs"}

@app.get("/jogadores")
def listar_jogadores():
    docs = col.find()
    return [to_dict(d) for d in docs]

@app.post("/jogadores")
def criar_jogador(j: JogadorIn):
    result = col.insert_one(j.model_dump())
    doc = col.find_one({"_id": result.inserted_id})
    return to_dict(doc)

@app.delete("/jogadores/{id}")
def excluir_jogador(id: str):
    result = col.delete_one({"_id": ObjectId(id)})
    return {"ok": result.deleted_count == 1}