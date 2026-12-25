export async function mountSquadSection(containerId = "squad-chaobao-section") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const res = await fetch("./squad_chaobao.json", { cache: "no-store" });
  const data = await res.json();
  const s = data.squad;

  container.innerHTML = `
    <section class="squad-panel" aria-label="Equipo Binance ChaoBao">
      <div class="squad-panel__top">
        <span class="squad-panel__title">Equipo ${s.name} · 🇵🇦</span>
        <span class="squad-badge">${s.slots_filled}/${s.slots_total} · Máx $${s.max_reward_usd.toLocaleString("en-US")}</span>
      </div>
      <div class="squad-svg-wrap">
        <object type="image/svg+xml" data="./squad_chaobao.svg">Posiciones PG SG SF PF CEN</object>
      </div>
      <div class="squad-grid">
        <div class="squad-row">
          <div>
            <div style="font-weight:700;">Código de invitación</div>
            <div class="squad-code">${s.invite_code}</div>
          </div>
          <button class="squad-btn" type="button" id="copySquadCode">Copiar</button>
        </div>
        <div class="squad-row">
          <div>
            <div style="font-weight:700;">Enlace Web3 NBA Squad</div>
            <div style="font-family:monospace;color:#B7BDC6;word-break:break-all;">${s.invite_url}</div>
          </div>
          <a class="squad-btn" href="${s.invite_url}" target="_blank" rel="noopener">Unirse</a>
        </div>
      </div>
    </section>
  `;

  const btn = document.getElementById("copySquadCode");
  btn?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(s.invite_code);
    const prev = btn.textContent;
    btn.textContent = "Copiado";
    setTimeout(() => (btn.textContent = prev), 1400);
  });
}
