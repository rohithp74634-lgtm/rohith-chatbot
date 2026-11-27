from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq

from app.config import (
    GEMINI_API_KEY,
    GEMINI_MODEL,
    GROQ_API_KEY,
    GROQ_MODEL,
)


class MissingApiKeyError(RuntimeError):
    pass


class UnsupportedProviderError(RuntimeError):
    pass


def create_llm(provider: str, *, streaming: bool = False):
    if provider == "groq":
        if not GROQ_API_KEY:
            raise MissingApiKeyError("GROQ_API_KEY")

        return ChatGroq(
            model=GROQ_MODEL,
            api_key=GROQ_API_KEY,
            temperature=0.7,
            streaming=streaming,
        )

    if provider == "gemini":
        if not GEMINI_API_KEY:
            raise MissingApiKeyError("GEMINI_API_KEY")

        return ChatGoogleGenerativeAI(
            model=GEMINI_MODEL,
            api_key=GEMINI_API_KEY,
            temperature=0.7,
            streaming=streaming,
        )

    raise UnsupportedProviderError(provider)