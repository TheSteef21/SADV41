import json, urllib.request
from datetime import datetime, timezone
from pathlib import Path
url = "https://data-api.binance.vision/api/v3/ticker/price?symbol=CAKEUSDT"
d = json.load(urllib.request.urlopen(url, timeout=20))
s = {"par": d["symbol"], "precio_usdt": float(d["price"]),
     "actualizado_utc": datetime.now(timezone.utc).isoformat(timespec="seconds")}
Path(__file__).with_name("datos_api.json").write_text(json.dumps(s, indent=2))
print(s)
