from pathlib import Path

target = Path.home() / "SADV41/POOLS/index.html"
html = target.read_text(encoding="utf-8")

widgets = """
<!-- SADV41 WIDGET: DONA TU TIEMPO -->
<section class="card" id="widget-tiempo" style="border-color:#00f6ff">
  <h2>⏱️ Dona tu tiempo! 🇵🇦⭐️</h2>
  <p class="small">Escucha, comparte o guarda el reel de <strong>Steven "Dior" Gómez</strong> para apoyar sin costo directo.</p>
  <div class="grid">
    <a class="btn" target="_blank" rel="noopener noreferrer" href="https://open.spotify.com/playlist/6WSopdLZUGR4xO0ZyCqN2z?si=43i4CRJASIO95vpoMShbcg&utm_source=copy-link&pi=_iWhKUYOTAWMd&sci=spotify%3Acard-config%3A4NWRUeEIe3YviN7vOwUeYO">🎧 PLAYLIST EN SPOTIFY</a>
    <a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://open.spotify.com/artist/5imHnTjivt5qDGTeV2gDMT?si=nlS5aLBVSyC_QQ8TQ7LzKg&utm_source=copy-link&sci=spotify%3Acard-config%3A7mOZkk6Zeo2nLIvpaazGJE">👤 PERFIL DE ARTISTA</a>
    <a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/reel/DetrPCOJ88U/?cnvx=MXU1M2xtb3h2aWY1NA==">🎬 VER REEL EN IG</a>
  </div>
</section>

<!-- SADV41 WIDGET: DONA TU INTELIGENCIA -->
<section class="card" id="widget-inteligencia" style="border-color:#ffe95a">
  <h2>🧠 Dona tu inteligencia! 🇵🇦⭐️</h2>
  <p class="small">Revisa el contrato, audita liquidez y verifica antes de firmar. <strong>SATV41 es un token cripto:</strong> aportar o comprar no es una donación y puedes perder dinero.</p>
  <div class="grid">
    <a class="btn pink" target="_blank" rel="noopener noreferrer" href="https://thesteef21.github.io/SADV41/SATV41/">⛏️ IR A SATV41</a>
    <a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://bscscan.com/token/0x90036065b99A1026c07a0322d3C6269c8e33fFFf">🔎 AUDITAR EN BSCSCAN</a>
    <button class="btn" type="button" onclick="checkPool()">⚡ CORRER CHECK DEXSCREENER</button>
  </div>
</section>
"""

if "widget-tiempo" in html and "widget-inteligencia" in html:
    print("Widgets ya presentes; sin cambios.")
else:
    anchor = "<footer>"
    assert anchor in html, "No encontré <footer>"
    target.write_text(html.replace(anchor, widgets + "\n  " + anchor, 1), encoding="utf-8")
    print("OK: widgets inyectados en", target)
