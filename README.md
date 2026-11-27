# Rohith AI Chatbot

A responsive, multi-model AI chatbot built with React, FastAPI and LangChain.

The frontend communicates with a Python backend. The backend connects to Groq or Google Gemini. Provider API keys remain server-side.

## Features

- Gemini and Groq model selection
- Streaming AI responses
- Multiple browser-stored conversations
- Markdown and syntax-highlighted code
- Copy and regenerate controls
- Dark and light themes
- Responsive desktop and mobile layouts
- Pydantic request validation
- Safe backend error responses

## Technology

### Frontend

- React
- JavaScript
- Vite
- Fetch API
- react-markdown
- localStorage

### Backend

- Python
- FastAPI
- LangChain
- langchain-groq
- langchain-google-genai
- Pydantic
- python-dotenv

## Project structure

```text
rohith-chatbot/
├── frontend/       React interface and Vite configuration
└── backend/        FastAPI API and LangChain providers
```

## Local setup

### Prerequisites

- Python 3.11 or newer
- Node.js 20 or newer
- Groq API key
- Gemini API key

### Backend

```powershell
cd "C:\Users\p rohith\Documents\rohith-chatbot\backend"
py -m venv venv
.\venv\Scripts\python.exe -m pip install --upgrade pip
.\venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Replace placeholders in `backend/.env` with real provider keys.

API documentation:

```text
http://127.0.0.1:8000/docs
```

### Frontend

```powershell
cd "C:\Users\p rohith\Documents\rohith-chatbot\frontend"
npm install
npm run dev
```

Open:

```text
http://localhost:5173/
```

## Environment variables

### Backend

```text
GROQ_API_KEY=
GEMINI_API_KEY=
GROQ_MODEL=openai/gpt-oss-20b
GEMINI_MODEL=gemini-3.5-flash-lite
ALLOWED_ORIGINS=http://localhost:5173
```

### Frontend

```text
VITE_API_URL=http://localhost:8000
```

`VITE_API_URL` is not a secret. Provider API keys must never be added to frontend variables.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Backend health |
| GET | `/api/models` | Available providers |
| POST | `/api/chat` | Complete response |
| POST | `/api/chat/stream` | Streaming response |

## Security

- Never commit `.env`.
- Keep provider keys only in the backend environment.
- Configure CORS for known frontend URLs.
- Do not expose raw provider error details to users.
- Revoke keys immediately if they have been shared or committed.

## Deployment

### Render

1. Create a new Python Web Service.
2. Select the `backend` directory if using a monorepo.
3. Build command: `pip install -r requirements.txt`
4. Start command: `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add `GROQ_API_KEY`, `GEMINI_API_KEY`, `GROQ_MODEL`, `GEMINI_MODEL` and `ALLOWED_ORIGINS`.
6. Set `ALLOWED_ORIGINS` to the final Vercel URL.

### Vercel

1. Import the GitHub repository.
2. Set the root directory to `frontend`.
3. Set `VITE_API_URL` to the Render service URL.
4. Deploy.

## Future improvements

- Tool calling
- Web search
- Server or database conversation memory
- RAG and PDF question answering
- AI agents and multi-tool workflows