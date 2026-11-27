from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from groq import APIStatusError as GroqApiStatusError
from groq import AuthenticationError as GroqAuthenticationError
from groq import RateLimitError as GroqRateLimitError
from google.genai.errors import ClientError as GeminiClientError
from google.genai.errors import ServerError as GeminiServerError

from app.schemas import ChatRequest, ChatResponse
from app.services.chat_service import generate_chat_response, stream_chat_response
from app.services.llm_factory import MissingApiKeyError


router = APIRouter(prefix="/api", tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    try:
        message = await generate_chat_response(request)
        return ChatResponse(message=message, model=request.model)
    except MissingApiKeyError as exc:
        raise HTTPException(
            status_code=503,
            detail=f"The {request.model} API key is not configured.",
        ) from exc
    except (GroqAuthenticationError, GeminiClientError):
        raise HTTPException(
            status_code=401,
            detail="The selected provider rejected its API credentials.",
        )
    except (GroqRateLimitError,):
        raise HTTPException(
            status_code=429,
            detail="The selected provider is currently rate-limited. Please retry shortly.",
        )
    except (GroqApiStatusError, GeminiServerError):
        raise HTTPException(
            status_code=502,
            detail="The selected AI provider is temporarily unavailable.",
        )
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail="The AI provider could not complete the request.",
        ) from exc


@router.post("/chat/stream")
async def chat_stream(request: ChatRequest) -> StreamingResponse:
    try:
        stream = stream_chat_response(request).__aiter__()
        first_chunk = await anext(stream)
    except StopAsyncIteration:
        return StreamingResponse(iter(()), media_type="text/plain")
    except MissingApiKeyError as exc:
        raise HTTPException(
            status_code=503,
            detail=f"The {request.model} API key is not configured.",
        ) from exc
    except (GroqAuthenticationError, GeminiClientError):
        raise HTTPException(
            status_code=401,
            detail="The selected provider rejected its API credentials. Check the provider key in the backend environment.",
        )
    except GroqRateLimitError:
        raise HTTPException(
            status_code=429,
            detail="The selected provider is currently rate-limited. Please retry shortly.",
        )
    except (GroqApiStatusError, GeminiServerError):
        raise HTTPException(
            status_code=502,
            detail="The selected AI provider is temporarily unavailable.",
        )
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail="The AI provider could not start the response.",
        ) from exc

    async def response_chunks():
        yield first_chunk
        async for chunk in stream:
            yield chunk

    return StreamingResponse(
        response_chunks(),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )