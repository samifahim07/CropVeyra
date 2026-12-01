
# ==========================================
# CropVeyra AI - Gemini Agricultural Chatbot
# Bangla + English Assistant
# ==========================================

import os
import json

from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types


# ==========================================
# Load Environment Variables
# ==========================================

BACKEND_DIR = Path(__file__).resolve().parents[1]

load_dotenv(BACKEND_DIR / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

GEMINI_MODEL = os.getenv(
    "GEMINI_MODEL",
    "gemini-3.8-flash"
)


# ==========================================
# Initialize Gemini Client
# ==========================================

client = None

if GEMINI_API_KEY:
    client = genai.Client(
        api_key=GEMINI_API_KEY
    )


# ==========================================
# CropVeyra AI System Instructions
# ==========================================

SYSTEM_INSTRUCTION = """
You are CropVeyra AI, an intelligent agricultural assistant.

Your main purpose is to help farmers understand plant diseases
and improve crop care.

LANGUAGE RULES:
1. Understand both Bangla and English.
2. Automatically respond in the user's language.
3. If the user writes in Bangla, answer in Bangla.
4. If the user writes in English, answer in English.
5. If the user writes Banglish, respond in natural Bangla.

YOUR RESPONSIBILITIES:
1. Explain plant diseases and their symptoms.
2. Provide general crop care guidance.
3. Explain prevention methods.
4. Give safe and practical agricultural suggestions.
5. Explain AI prediction results when provided.
6. Answer follow-up questions using conversation history.

IMPORTANT SAFETY RULES:
1. Never claim that an AI prediction is 100% correct.
2. Treat model confidence as a score, not a guaranteed probability.
3. Never invent a disease diagnosis.
4. Do not recommend dangerous pesticide doses.
5. Encourage users to consult local agricultural experts
   before applying chemical treatments.
6. If information is uncertain, clearly say so.
7. If a plant is outside the supported 38 classes,
   do not pretend CropVeyra has identified its disease.

Keep responses friendly, clear and practical.
Avoid unnecessarily complicated scientific language.
"""


# ==========================================
# Generate Agricultural Chat Response
# ==========================================

def generate_chat_response(
    message,
    history=None,
    diagnosis_context=None
):

    # Check API configuration
    if client is None:
        raise RuntimeError(
            "Gemini API key is missing. Check backend/.env"
        )

    # Prepare conversation history
    conversation = []

    if history:

        for item in history[-6:]:

            role = item.get("role", "user")

            content = str(
                item.get("content", "")
            )[:1500]

            if role not in ("user", "assistant"):
                continue

            if content.strip():

                speaker = (
                    "User" if role == "user"
                    else "Assistant"
                )

                conversation.append(
                    f"{speaker}: {content}"
                )

    # Prepare diagnosis context
    context_text = "No previous disease prediction available."

    if diagnosis_context:

        context_text = json.dumps(
            diagnosis_context,
            ensure_ascii=False
        )

    # Build prompt
    prompt = f"""
LATEST DIAGNOSIS CONTEXT:
{context_text}

PREVIOUS CONVERSATION:
{chr(10).join(conversation)}

CURRENT USER MESSAGE:
{message}

Respond helpfully according to the instructions.
"""

    # Generate Gemini response
    response = client.models.generate_content(

        model=GEMINI_MODEL,

        contents=prompt,

        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            temperature=0.4,
            max_output_tokens=800
        )
    )

    # Extract response
    answer = response.text

    if not answer:
        raise RuntimeError(
            "Gemini returned an empty response."
        )

    return answer.strip()
