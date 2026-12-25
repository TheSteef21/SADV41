import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

SQUAD_JSON = {
    "schema": "sadv41.binance.nba_squad.v1",
    "recorded_date": "2026-12-25",
    "region": "PA",
    "source_asset": "656062.jpg",
    "squad": {
        "name": "ChaoBao",
        "slots_filled": 1,
        "slots_total": 5,
        "invite_code": "H9XCQB",
        "max_reward_usd": 30000,
        "positions": ["PG", "SG", "SF", "PF", "CEN"],
        "filled_position": "PG",
        "owner_alias": "stevendior.bnb",
        "contact_ref": "69362166",
        "invite_url": "https://app.binance.com/uni-qr/web3-prediction-home?utm_medium=share&url=aHR0cHM6Ly93ZWIzLmJpbmFuY2UuY29tL2FjdGl2aXR5L25iYS1iYWxsZXItc3F1YWQ_aW52aXRlQ29kZT1IOVhDUUImZnJvbT1zaGFyZQ",
        "hub_url": "https://thesteef21.github.io/SADV41/BINANCE/TOKEN/"
    }
}

SQUAD_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 170" width="680" height="170" role="img" aria-label="ChaoBao NBA Baller Squad 1/5">
  <defs>
    <linearGradient id="hexActive" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE64D"/>
      <stop offset="55%" stop-color="#F0B90B"/>
      <stop offset="100%" stop-color="#B88600"/>
    </linearGradient>
  </defs>
  <rect width="680" height="170" rx="18" fill="#121419"/>
  <g transform="translate(24,25)">
    <!-- PG (activo) -->
    <polygon points="60,0 120,34 120,96 60,130 0,96 0,34" fill="url(#hexActive)" stroke="#FFE64D" stroke-width="2"/>
    <text x="60" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="900" fill="#181A20">PG</text>
    <!-- SG -->
    <polygon points="186,0 246,34 246,96 186,130 126,96 126,34" fill="#1E2329" stroke="#3C434D" stroke-width="2"/>
    <text x="186" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="800" fill="#EAECEF">SG</text>
    <!-- SF -->
    <polygon points="312,0 372,34 372,96 312,130 252,96 252,34" fill="#1E2329" stroke="#3C434D" stroke-width="2"/>
    <text x="312" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="800" fill="#EAECEF">SF</text>
    <!-- PF -->
    <polygon points="438,0 498,34 498,96 438,130 378,96 378,34" fill="#1E2329" stroke="#3C434D" stroke-width="2"/>
    <text x="438" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="800" fill="#EAECEF">PF</text>
    <!-- CEN -->
    <polygon points="564,0 624,34 624,96 564,130 504,96 504,34" fill="#1E2329" stroke="#3C434D" stroke-width="2"/>
    <text x="564" y="72" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="800" fill="#EAECEF">CEN</text>
  </g>
</svg>"""

def main():
    (BASE_DIR / "squad_chaobao.json").write_text(
        json.dumps(SQUAD_JSON, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    (BASE_DIR / "squad_chaobao.svg").write_text(SQUAD_SVG + "\n", encoding="utf-8")
    print("Exportados squad_chaobao.json y squad_chaobao.svg")

if __name__ == "__main__":
    main()
