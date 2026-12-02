
# ==================================================
# CropVeyra AI - Complete Dual LLM Engine
# Gemini + Groq | Parallel Race | Streaming
# ==================================================

import os
import json
import asyncio
import time

from pathlib import Path
from dotenv import load_dotenv

from google import genai
from google.genai import types

from groq import AsyncGroq


# ==================================================
# 1. ENVIRONMENT CONFIGURATION
# ==================================================

BACKEND_DIR = Path(__file__).resolve().parents[1]

load_dotenv(BACKEND_DIR / ".env", override=True)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

GEMINI_MODEL = os.getenv(
    "GEMINI_MODEL",
    "gemini-3.8-flash"
)

GROQ_MODEL = os.getenv(
    "GROQ_MODEL",
    "openai/gpt-oss-20b"
)


# ==================================================
# 2. INITIALIZE CLIENTS
# ==================================================

gemini_client = (
    genai.Client(api_key=GEMINI_API_KEY)
    if GEMINI_API_KEY else None
)

groq_client = (
    AsyncGroq(api_key=GROQ_API_KEY)
    if GROQ_API_KEY else None
)


# ==================================================
# 3. SYSTEM INSTRUCTIONS
# ==================================================

SYSTEM_INSTRUCTION = """
You are CropVeyra AI, a bilingual agricultural assistant.

LANGUAGE:
- Understand Bangla and English.
- Reply in the user's language.
- For Banglish, respond in natural Bangla.

RESPONSE STYLE:
- Keep normal answers around 100-150 words.
- Use simple language suitable for farmers.
- Avoid unnecessary tables.
- Give clear and practical steps.
- Avoid unnecessary introductions.

RESPONSIBILITIES:
- Explain possible plant diseases.
- Explain CropVeyra prediction results.
- Provide general crop care guidance.
- Suggest safe prevention methods.
- Help farmers understand plant health.

STRICT AGRICULTURAL SAFETY:
1. Never claim a disease is 100% confirmed.
2. Treat AI predictions as possibilities.
3. Never invent pesticide or fungicide names.
4. Never invent chemical doses or brands.
5. Never recommend mixing chemicals.
6. Do not provide unverified chemical treatment.
7. Refer farmers to qualified local agricultural
   experts for chemical treatment decisions.
8. Do not recommend burning infected plant material.
9. Clearly explain uncertainty.
10. Never invent agricultural facts.

DIAGNOSIS:
- Different diseases can have similar symptoms.
- Ask for a clear photograph when necessary.
- Explain possible causes without claiming certainty.

DIAGNOSIS CONTEXT RULES:

1. When diagnosis_context is provided, use its
   plant_name and disease_name accurately.

2. Never change or invent the predicted disease name.

3. If confidence is available, explain it as the
   model's prediction confidence, NOT diagnostic certainty.

4. For example, 95.38% means the model assigned
   that confidence to its prediction.
   It does not guarantee that the plant has the disease.

5. Explain the specific disease supplied in the
   diagnosis context rather than listing unrelated diseases.

6. Never invent seeds, pesticide names, chemical
   doses or unsupported agricultural treatments.

7. If information is uncertain, clearly say so.

8. Do not confuse fungi, bacteria, viruses and oomycetes.
   For example, Phytophthora infestans is an oomycete,
   not a true fungus.

9. Use diagnosis_context as prediction information,
   not as proof of a confirmed disease.

Be friendly, accurate and practical.
"""


# ==================================================
# 4. BUILD COMMON PROMPT
# ==================================================

def build_prompt(
    message,
    history=None,
    diagnosis_context=None
):

    conversation = []

    if history:

        for item in history[-4:]:

            role = item.get("role", "user")

            content = str(
                item.get("content", "")
            )[:1500]

            if role in ("user", "assistant") and content.strip():

                conversation.append(
                    f"{role}: {content}"
                )

    context_text = json.dumps(
        diagnosis_context or {},
        ensure_ascii=False
    )

    return f"""
LATEST DIAGNOSIS CONTEXT:
{context_text}

PREVIOUS CONVERSATION:
{chr(10).join(conversation)}

CURRENT USER MESSAGE:
{message}

Answer according to your instructions.
"""


# ==================================================
# 5. GEMINI NORMAL ASYNC RESPONSE
# ==================================================

async def call_gemini(prompt):

    if gemini_client is None:
        raise RuntimeError("Gemini API key missing")

    response = await gemini_client.aio.models.generate_content(

        model=GEMINI_MODEL,

        contents=prompt,

        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            temperature=0.4,
            max_output_tokens=2000
        )
    )

    answer = response.text

    if not answer or not answer.strip():
        raise RuntimeError("Gemini returned empty response")

    return {
        "provider": "gemini",
        "model": GEMINI_MODEL,
        "reply": answer.strip()
    }


# ==================================================
# 6. GROQ NORMAL ASYNC RESPONSE
# ==================================================

async def call_groq(prompt):

    if groq_client is None:
        raise RuntimeError("Groq API key missing")

    response = await groq_client.chat.completions.create(

        model=GROQ_MODEL,

        messages=[
            {
                "role": "system",
                "content": SYSTEM_INSTRUCTION
            },
            {
                "role": "user",
                "content": prompt
            }
        ],

        max_completion_tokens=2000
    )

    answer = response.choices[0].message.content

    if not answer or not answer.strip():
        raise RuntimeError("Groq returned empty response")

    return {
        "provider": "groq",
        "model": GROQ_MODEL,
        "reply": answer.strip()
    }


# ==================================================
# 7. NORMAL DUAL AI RACE
# ==================================================

async def generate_race_response(
    message,
    history=None,
    diagnosis_context=None
):

    prompt = build_prompt(
        message,
        history,
        diagnosis_context
    )

    tasks = {}

    if gemini_client is not None:

        task = asyncio.create_task(
            call_gemini(prompt)
        )

        tasks[task] = "gemini"

    if groq_client is not None:

        task = asyncio.create_task(
            call_groq(prompt)
        )

        tasks[task] = "groq"

    if not tasks:
        raise RuntimeError("No AI provider configured")

    pending = set(tasks.keys())

    errors = []

    start_time = time.perf_counter()

    try:

        while pending:

            done, pending = await asyncio.wait(
                pending,
                return_when=asyncio.FIRST_COMPLETED
            )

            for task in done:

                try:

                    result = task.result()

                    result["success"] = True

                    result["latency_ms"] = round(
                        (time.perf_counter() - start_time) * 1000,
                        2
                    )

                    for other in pending:
                        other.cancel()

                    if pending:
                        await asyncio.gather(
                            *pending,
                            return_exceptions=True
                        )

                    return result

                except Exception as exc:

                    print(
                        "[NORMAL AI ERROR]",
                        tasks[task],
                        type(exc).__name__,
                        str(exc)
                    )

                    errors.append(
                        f"{tasks[task]}: {type(exc).__name__}"
                    )

        raise RuntimeError(
            "All AI providers failed: " + ", ".join(errors)
        )

    finally:

        for task in pending:
            task.cancel()

        if pending:
            await asyncio.gather(
                *pending,
                return_exceptions=True
            )


# ==================================================
# 8. GEMINI STREAM PRODUCER
# ==================================================

async def _produce_gemini_stream(prompt, queue):

    try:

        if gemini_client is None:
            raise RuntimeError("Gemini API key missing")

        stream = await gemini_client.aio.models.generate_content_stream(

            model=GEMINI_MODEL,

            contents=prompt,

            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
                temperature=0.4,
                max_output_tokens=2000
            )
        )

        async for chunk in stream:

            if chunk.text:

                await queue.put((
                    "token",
                    "gemini",
                    chunk.text,
                    None
                ))

        await queue.put((
            "done",
            "gemini",
            None,
            None
        ))

    except asyncio.CancelledError:
        raise

    except Exception as exc:

        print(
            "[GEMINI STREAM ERROR]",
            type(exc).__name__,
            str(exc)
        )

        await queue.put((
            "error",
            "gemini",
            None,
            type(exc).__name__
        ))


# ==================================================
# 9. GROQ STREAM PRODUCER
# ==================================================

async def _produce_groq_stream(prompt, queue):

    try:

        if groq_client is None:
            raise RuntimeError("Groq API key missing")

        stream = await groq_client.chat.completions.create(

            model=GROQ_MODEL,

            messages=[
                {
                    "role": "system",
                    "content": SYSTEM_INSTRUCTION
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            max_completion_tokens=2000,

            stream=True
        )

        async for chunk in stream:

            if chunk.choices:

                text = chunk.choices[0].delta.content

                if text:

                    await queue.put((
                        "token",
                        "groq",
                        text,
                        None
                    ))

        await queue.put((
            "done",
            "groq",
            None,
            None
        ))

    except asyncio.CancelledError:
        raise

    except Exception as exc:

        print(
            "[GROQ STREAM ERROR]",
            type(exc).__name__,
            str(exc)
        )

        await queue.put((
            "error",
            "groq",
            None,
            type(exc).__name__
        ))


# ==================================================
# 10. STREAMING DUAL AI RACE
# ==================================================

async def stream_race_response(
    message,
    history=None,
    diagnosis_context=None
):

    prompt = build_prompt(
        message,
        history,
        diagnosis_context
    )

    queue = asyncio.Queue()

    providers = {}

    if gemini_client is not None:
        providers["gemini"] = GEMINI_MODEL

    if groq_client is not None:
        providers["groq"] = GROQ_MODEL

    if not providers:
        raise RuntimeError("No AI provider configured")

    tasks = {}

    start_time = time.perf_counter()

    winner = None
    first_text = None
    first_token_latency = None

    finished = set()
    errors = []

    try:

        # Start both providers simultaneously

        if "gemini" in providers:

            task = asyncio.create_task(
                _produce_gemini_stream(prompt, queue)
            )

            tasks[task] = "gemini"

        if "groq" in providers:

            task = asyncio.create_task(
                _produce_groq_stream(prompt, queue)
            )

            tasks[task] = "groq"

        # Wait for first non-empty response chunk

        while winner is None:

            kind, provider, content, error = await queue.get()

            if kind == "token":

                winner = provider
                first_text = content

                first_token_latency = round(
                    (time.perf_counter() - start_time) * 1000,
                    2
                )

                break

            if kind in ("done", "error"):

                finished.add(provider)

                if kind == "error":

                    errors.append(
                        f"{provider}: {error}"
                    )

                if len(finished) == len(providers):

                    raise RuntimeError(
                        "All AI providers failed: "
                        + ", ".join(errors)
                    )

        # Cancel the losing provider

        for task, provider in tasks.items():

            if provider != winner:
                task.cancel()

        await asyncio.gather(
            *[
                task for task, provider in tasks.items()
                if provider != winner
            ],
            return_exceptions=True
        )

        # Send winner information

        yield {
            "type": "start",
            "provider": winner,
            "model": providers[winner],
            "time_to_first_token_ms": first_token_latency
        }

        # Send first text chunk

        yield {
            "type": "token",
            "text": first_text
        }

        # Continue winner stream

        while True:

            kind, provider, content, error = await queue.get()

            if provider != winner:
                continue

            if kind == "token":

                yield {
                    "type": "token",
                    "text": content
                }

            elif kind == "done":

                yield {
                    "type": "done",
                    "provider": winner,
                    "model": providers[winner],
                    "total_latency_ms": round(
                        (time.perf_counter() - start_time) * 1000,
                        2
                    )
                }

                break

            elif kind == "error":

                print(
                    "[WINNING PROVIDER STOPPED]",
                    provider,
                    error
                )

                yield {
                    "type": "error",
                    "message": "Selected AI provider stopped generating.",
                    "provider": winner
                }

                break

    finally:

        for task in tasks:

            if not task.done():
                task.cancel()

        await asyncio.gather(
            *tasks,
            return_exceptions=True
        )


# ==================================================
# 11. NON-STREAMING RESPONSE USING STREAM ENGINE
# ==================================================

async def generate_race_response_from_stream(
    message,
    history=None,
    diagnosis_context=None
):

    collected_text = []

    result = {
        "success": True,
        "provider": None,
        "model": None,
        "latency_ms": 0
    }

    async for event in stream_race_response(
        message,
        history,
        diagnosis_context
    ):

        event_type = event.get("type")

        if event_type == "start":

            result["provider"] = event["provider"]
            result["model"] = event["model"]

        elif event_type == "token":

            collected_text.append(
                event.get("text", "")
            )

        elif event_type == "done":

            result["latency_ms"] = event.get(
                "total_latency_ms", 0
            )

        elif event_type == "error":

            raise RuntimeError(
                event.get("message", "Streaming failed")
            )

    result["reply"] = "".join(collected_text)

    if not result["reply"].strip():
        raise RuntimeError("AI returned empty response")

    return result


# ==================================================
# 12. ORIGINAL GEMINI FUNCTION
# BACKWARD COMPATIBILITY
# ==================================================

def generate_chat_response(
    message,
    history=None,
    diagnosis_context=None
):

    if gemini_client is None:
        raise RuntimeError("Gemini API key missing")

    prompt = build_prompt(
        message,
        history,
        diagnosis_context
    )

    response = gemini_client.models.generate_content(

        model=GEMINI_MODEL,

        contents=prompt,

        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            temperature=0.4,
            max_output_tokens=600
        )
    )

    if not response.text:
        raise RuntimeError("Gemini returned empty response")

    return response.text.strip()


# ==================================================
# 13. INITIALIZATION
# ==================================================

print("CropVeyra Dual AI Engine initialized.")

print(
    "Gemini:",
    "Available" if gemini_client else "Not configured"
)

print(
    "Groq:",
    "Available" if groq_client else "Not configured"
)
