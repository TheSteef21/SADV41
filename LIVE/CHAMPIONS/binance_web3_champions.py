import base64
import json
from datetime import datetime, timezone
from urllib.parse import parse_qs, urlparse

BINANCE_WEB3_SHARE_URL = (
    "https://app.binance.com/uni-qr/web3-prediction-home"
    "?utm_medium=share&url=aHR0cHM6Ly93ZWIzLmJpbmFuY2UuY29tL2FjdGl2aXR5L25iYS1iYWxsZXItc3F1YWQ_ZnJvbT1zaGFyZQ"
)


def decode_binance_web3_url(share_url: str) -> dict:
    """Inspecciona y decodifica con seguridad el parámetro `url` de Binance Web3."""
    parsed = urlparse(share_url)
    params = parse_qs(parsed.query)
    encoded_target = params.get("url", [""])[0]

    decoded_target = encoded_target
    decode_status = "raw"

    if encoded_target and len(encoded_target) % 4 != 1:
        padded = encoded_target + "=" * ((4 - len(encoded_target) % 4) % 4)
        try:
            decoded_target = base64.b64decode(padded, validate=True).decode("utf-8", errors="replace")
            decode_status = "decoded_b64"
        except Exception as exc:
            decode_status = f"fallback:{exc}"

    return {
        "share_url": share_url,
        "utm_medium": params.get("utm_medium", [""])[0],
        "encoded_url_b64": encoded_target,
        "decoded_target_url": decoded_target,
        "decode_status": decode_status,
    }


def add_champion_and_sync(
    name: str,
    category: str,
    badge: str,
    message: str,
    json_path: str = "campeones_sadv41.json",
) -> dict:
    """Agrega un campeón y vincula el bloque Web3 de Binance en `campeones_sadv41.json`."""
    web3_info = decode_binance_web3_url(BINANCE_WEB3_SHARE_URL)

    try:
        with open(json_path, "r", encoding="utf-8") as f:
            data = json.load(f)
    except FileNotFoundError:
        data = {
            "proyecto": "Campeones Panameños - Misión @sadv41",
            "marca": "@sadv41",
            "artista_oficial": "@StevenDiorOficial",
            "portal_artista": "https://thesteef21.github.io/SADV41/Artist.html",
            "contacto_whatsapp": "+507 6936-2166",
            "campeones": [],
        }

    campeones = data.setdefault("campeones", [])
    nuevo_id = f"champ-{len(campeones) + 1:03d}"
    campeones.insert(
        0,
        {
            "id": nuevo_id,
            "name": name,
            "category": category,
            "badge": badge,
            "message": message,
            "web3_share_url": web3_info["share_url"],
            "fecha_registro": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        },
    )

    data["ultima_actualizacion"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    data["web3_binance"] = {
        "activo": True,
        "marca": "@sadv41",
        "artista": "@StevenDiorOficial",
        "contacto": "+507 6936-2166",
        "share_url": web3_info["share_url"],
        "utm_medium": web3_info["utm_medium"],
        "encoded_url_b64": web3_info["encoded_url_b64"],
        "decode_status": web3_info["decode_status"],
        "actualizado_utc": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC"),
    }

    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    return data


if __name__ == "__main__":
    info = decode_binance_web3_url(BINANCE_WEB3_SHARE_URL)
    print("Enlace Web3:", info["share_url"])
    print("Estado parámetro url:", info["decode_status"])
    updated = add_champion_and_sync(
        name="@StevenDiorOficial x Binance Web3",
        category="Comunidad SADV41",
        badge="Web3 Prediction Home • @sadv41",
        message="Enlace Web3 de Binance integrado en LIVE/CHAMPIONS para @sadv41 y @StevenDiorOficial.",
    )
    print("Total campeones en JSON:", len(updated["campeones"]))
