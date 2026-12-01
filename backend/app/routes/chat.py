# ==========================================
# CropVeyra AI - Dual LLM Chat API
# Gemini + Groq Parallel Race
# ==========================================

from typing import Any, Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.chatbot import generate_race_response, stream_race_response
import json


from fastapi.responses import StreamingResponse

from app.chatbot import stream_race_response


router = APIRouter()


# ==========================================
# Request Models
# ==========================================

class ChatMessage(BaseModel):

    role: Literal["user", "assistant"]

    content: str = Field(
        min_length=1,
        max_length=1500
    )


class ChatRequest(BaseModel):

    message: str = Field(
        min_length=1,
        max_length=2000
    )

    history: list[ChatMessage] = Field(
        default_factory=list,
        max_length=8
    )

    diagnosis_context: dict[str, Any] | None = None


# ==========================================
# Dual AI Chat Endpoint
# ==========================================

@router.post("/chat")
async def chat(payload: ChatRequest):

    if not payload.message.strip():

        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty."
        )

    try:

        # Run Gemini and Groq simultaneously
        result = await generate_race_response(

            message=payload.message.strip(),

            history=[
                item.model_dump()
                for item in payload.history
            ],

            diagnosis_context=payload.diagnosis_context

        )

        return {
            "success": True,
            "provider": result["provider"],
            "model": result["model"],
            "latency_ms": result["latency_ms"],
            "reply": result["reply"]
        }

    except RuntimeError as exc:

        raise HTTPException(
            status_code=503,
            detail=str(exc)
        )

    except Exception:

        raise HTTPException(
            status_code=502,
            detail="AI service temporarily unavailable."
        )

# ==========================================
# CropVeyra AI - Streaming Chat API
# Server-Sent Events (SSE)
# ==========================================

async def generate_sse_events(payload):

    try:

        async for event in stream_race_response(

            message=payload.message.strip(),

            history=[
                item.model_dump()
                for item in payload.history
            ],

            diagnosis_context=payload.diagnosis_context

        ):

            yield (
                "data: "
                + json.dumps(event, ensure_ascii=False)
                + "\n\n"
            )

        yield "event: end\ndata: {}\n\n"

    except Exception:

        error_event = {
            "type": "error",
            "message": "AI service temporarily unavailable."
        }

        yield (
            "data: "
            + json.dumps(error_event, ensure_ascii=False)
            + "\n\n"
        )


# ==========================================
# Streaming Endpoint
# ==========================================

@router.post("/chat/stream")
async def chat_stream(payload: ChatRequest):

    return StreamingResponse(

        generate_sse_events(payload),

        media_type="text/event-stream",

        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    )

