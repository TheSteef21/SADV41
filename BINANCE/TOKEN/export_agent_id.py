import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

AGENT_JSON = {
    "schema": "sadv41.binance.agent_id.v1",
    "recorded_date": "2026-12-25",
    "chain": "BNB Smart Chain",
    "source_asset": "656054_2.gif",
    "identity": {
        "domain": "stevendior.bnb",
        "agent_id": "stevendior",
        "agent_handle": "stevendior.ai",
        "agent_address": "0x8CE929Fc25D9aE5ce73fb5913a4211998555a6CB",
        "share_url": "https://web3.binance.com/agent-id/stevendior?src=user_share",
        "hub_url": "https://thesteef21.github.io/SADV41/BINANCE/TOKEN/",
    },
    "transaction": {
        "tx_hash": "0xba785897a6468f3e0ea1f49ffd00d3f782202b3de3255abef41af7ae38cd47f6",
        "status": "Success",
        "block": 141419819,
        "confirmations_at_capture": 57,
        "protocol": "PancakeSwap V3: Nonfungible Position Manager",
        "contract": "0x46A15B0b27311cedF172AB29E4f4766fbE7F4364",
        "method": "Multicall",
        "value_bnb": "0",
        "fee_bnb": "0.00007585485",
        "fee_usd_approx": "0.04",
        "gas_price_gwei": "0.05",
        "internal_transfers_wbnb": "0.0000006820",
    },
}

AGENT_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 620" width="420" height="620">
  <defs>
    <linearGradient id="goldCard" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE64D"/>
      <stop offset="45%" stop-color="#F3C614"/>
      <stop offset="100%" stop-color="#C99600"/>
    </linearGradient>
  </defs>
  <path d="M36,16 H384 L404,36 V584 L384,604 H36 L16,584 V36 Z" fill="url(#goldCard)" stroke="#FFF078" stroke-width="6"/>
  <g fill="none" stroke="#C99806" stroke-width="2.2" opacity="0.85">
    <circle cx="210" cy="310" r="142"/>
    <circle cx="210" cy="310" r="88"/>
    <line x1="122" y1="138" x2="122" y2="482"/>
    <line x1="298" y1="138" x2="298" y2="482"/>
  </g>
  <text x="54" y="92" font-family="Arial, sans-serif" font-size="20" font-weight="800" fill="#181A20">AGENT ID</text>
  <text x="366" y="92" text-anchor="end" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#181A20">ONE AND ONLY</text>
  <text x="210" y="328" text-anchor="middle" font-family="Arial, sans-serif" font-size="52" font-weight="900" fill="#0B0E11">stevendior</text>
  <text x="54" y="574" font-family="Arial, sans-serif" font-size="21" font-weight="700" fill="#181A20">stevendior.ai</text>
  <text x="366" y="574" text-anchor="end" font-family="Arial, sans-serif" font-size="19" font-weight="900" fill="#181A20">BINANCE</text>
</svg>"""

def main():
    (BASE_DIR / "agent_id_stevendior.json").write_text(
        json.dumps(AGENT_JSON, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    (BASE_DIR / "agent_id_stevendior.svg").write_text(AGENT_SVG + "\n", encoding="utf-8")
    print("Exportados agent_id_stevendior.json y agent_id_stevendior.svg")

if __name__ == "__main__":
    main()
