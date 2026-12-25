import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
BRIDGE_PATH = BASE_DIR / "ai_studio_web3_bridge.json"


def run_interaction(prompt: str, model_override: str | None = None) -> dict:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("Falta GEMINI_API_KEY en el entorno (~/.sadv41_secrets.env).")

    bridge = json.loads(BRIDGE_PATH.read_text(encoding="utf-8"))
    candidates = [
        m for m in [
            model_override,
            os.environ.get("SADV41_AI_STUDIO_MODEL", "").strip(),
            bridge.get("default_model", "gemini-4-hydrogen"),
            "gemini-3.5-flash-lite",
        ]
        if m
    ]

    headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": api_key,
    }
    url = bridge["endpoint"]

    last_error = None
    for model in dict.fromkeys(candidates):
        payload = json.dumps({"model": model, "input": prompt}).encode("utf-8")
        req = urllib.request.Request(url, data=payload, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=90) as resp:
                body = json.loads(resp.read().decode("utf-8"))
                return {"ok": True, "model_used": model, "response": body}
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="replace")
            last_error = {"ok": False, "model": model, "status": exc.code, "detail": detail}
            if exc.code not in (400, 404):
                break
        except Exception as exc:
            last_error = {"ok": False, "model": model, "error": str(exc)}
            continue

    return {"ok": False, "project": bridge["project_resource"], "last_error": last_error}


if __name__ == "__main__":
    prompt_text = " ".join(sys.argv[1:]) or "Explain how AI works in a few words"
    result = run_interaction(prompt_text)
    print(json.dumps(result, indent=2, ensure_ascii=False))
