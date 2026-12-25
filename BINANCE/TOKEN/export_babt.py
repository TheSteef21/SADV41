import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

TOKEN_DATA = {
    "name": "BABT #1325272",
    "description": "Binance Account Bound Token",
    "token_id": "1325272",
    "contract_address": "0x2B09d47D550061f995A3b5C6F0Fd58005215D7c8",
    "blockchain": "BNB Smart Chain",
    "wallet_address": "0x4cbf2db3838341becb185892c3af576dc04e2498",
    "domain_alias": "StevenDior.BNB",
    "issuer": "Binance",
    "soulbound": True,
    "auth_context": {
        "walletconnect_history": True,
        "binance_web3_history": True,
        "wallet_suffix": "98",
        "public_endpoint": "https://thesteef21.github.io/SADV41/BINANCE/TOKEN/",
        "contact_ref": "69362166",
    },
}

FRONT_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7E48E"/>
      <stop offset="50%" stop-color="#E5BE52"/>
      <stop offset="100%" stop-color="#C99B2E"/>
    </linearGradient>
  </defs>
  <polygon points="122,12 278,12 388,122 388,278 278,388 122,388 12,278 12,122" fill="url(#gold)" stroke="#FCEB9F" stroke-width="6"/>
  <polygon points="142,60 258,60 340,142 340,258 258,340 142,340 60,258 60,142" fill="url(#gold)" stroke="#9E7621" stroke-width="5"/>
  <g font-family="Arial, sans-serif" font-weight="800" font-size="22" fill="#8C6518" text-anchor="middle">
    <text x="86" y="88" transform="rotate(-45 86 88)">BINANCE</text>
    <text x="314" y="88" transform="rotate(45 314 88)">ACCOUNT</text>
    <text x="314" y="314" transform="rotate(135 314 314)">BOUND</text>
    <text x="86" y="314" transform="rotate(-135 86 314)">TOKEN</text>
  </g>
  <circle cx="200" cy="145" r="44" fill="#8C6518"/>
  <path d="M126,265 C126,216 155,198 200,198 C245,198 274,216 274,265 C274,274 267,280 258,280 L142,280 C133,280 126,274 126,265 Z" fill="#8C6518"/>
  <circle cx="268" cy="252" r="42" fill="#E5BE52" stroke="#9E7621" stroke-width="3"/>
  <circle cx="268" cy="252" r="32" fill="#8C6518"/>
  <path d="M253,252 l11,11 l20,-22" stroke="#F7E48E" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>"""

def exportar_archivos():
    (BASE_DIR / "babt_1325272.json").write_text(
        json.dumps(TOKEN_DATA, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    (BASE_DIR / "babt_1325272_front.svg").write_text(
        FRONT_SVG + "\n",
        encoding="utf-8",
    )
    print("Generados: babt_1325272.json y babt_1325272_front.svg")

if __name__ == "__main__":
    exportar_archivos()
