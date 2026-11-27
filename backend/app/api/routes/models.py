from fastapi import APIRouter


router = APIRouter(prefix="/api", tags=["models"])


@router.get("/models")
def list_models() -> dict[str, list[str]]:
    return {"providers": ["gemini", "groq"]}