# Gerenciamento de Jogadores

Aplicação full-stack para cadastro e gerenciamento de jogadores (CRUD).

## Tecnologias
**Frontend**
- React
- Axios
- Bootstrap

**Backend**
- FastAPI
- Python

**Banco de dados**
- MongoDB

## Funcionalidades
- Listar jogadores
- Cadastrar jogador
- Excluir jogador

## Como rodar o projeto

### Pré-requisitos
- Node.js + npm
- Python 3.x
- MongoDB rodando em `localhost:27017`

---

### Backend (FastAPI)
```bash
cd backend
# Ativar venv (Windows PowerShell)
.\venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn api:app --reload --port 8000

Acesse o Swagger:

http://127.0.0.1:8000/docs

Frontend (React)

cd frontend
npm install
npm start

Acesse:

http://localhost:3000