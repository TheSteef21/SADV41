import json
from pathlib import Path

p = Path(__file__).resolve().parent / "lp_position_7946303.json"
data = json.loads(p.read_text(encoding="utf-8"))
tx = data["transaction"]
nft = data["nft"]
print(f"[OK] TX {tx['tx_hash'][:12]}... | Block {tx['block']} | NFT #{nft['token_id']} | Transfers: {len(data['transfers'])}")
