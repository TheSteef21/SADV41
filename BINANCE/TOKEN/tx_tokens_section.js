(async () => {
  const mount = document.getElementById("sadv41-tx-tokens-section");
  if (!mount) return;
  const prefix = mount.dataset.prefix || "";

  try {
    const res = await fetch(`${prefix}tx_tokens_7946230.json?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const d = await res.json();

    const tokensHtml = (d.tokens || [])
      .map(
        (t) => `
          <li style="margin:6px 0;padding:8px 10px;border-radius:8px;background:#121419;border:1px solid rgba(56,214,255,.18);">
            <strong style="color:#f0b90b;">${t.symbol}</strong>
            <span style="color:#94a3b8;font-size:11.5px;"> · ${t.role}</span>
            <div style="color:#cbd5e1;font-size:12px;margin-top:2px;">${t.note}</div>
          </li>`
      )
      .join("");

    mount.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;margin-bottom:10px;">
        <div>
          <h2 style="margin:0;font-size:1.05rem;color:#38d6ff;">Sección Tokens · Mint #${d.nft_mint.token_id} (${d.nft_mint.pool})</h2>
          <div style="font-size:12px;color:#9ba3b4;margin-top:2px;">
            Bloque ${d.block} · ${d.status} · Fee ${d.fee.bnb} BNB (~$${d.fee.usd_approx}) · Rango ${d.nft_mint.price_range_solvbtc}
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" id="copyTxHashBtn" style="background:#f0b90b;color:#16181d;border:none;border-radius:7px;padding:6px 10px;font-size:11.5px;font-weight:800;cursor:pointer;">Copiar TX</button>
          <a href="${d.tx_url}" target="_blank" rel="noopener" style="color:#38d6ff;text-decoration:none;border:1px solid rgba(56,214,255,.45);padding:6px 10px;border-radius:7px;font-size:11.5px;">BscScan TX</a>
        </div>
      </div>
      <code style="display:block;background:#121419;padding:8px 10px;border-radius:8px;font-size:11.5px;color:#f0b90b;overflow-x:auto;">${d.tx_hash}</code>
      <ul style="list-style:none;padding:0;margin:10px 0 0 0;">${tokensHtml}</ul>
    `;

    const btn = document.getElementById("copyTxHashBtn");
    if (btn && navigator.clipboard) {
      btn.addEventListener("click", async () => {
        await navigator.clipboard.writeText(d.tx_hash);
        const prev = btn.textContent;
        btn.textContent = "Copiado";
        setTimeout(() => (btn.textContent = prev), 1400);
      });
    }
  } catch (err) {
    mount.innerHTML = `<div style="color:#fca5a5;font-size:12.5px;">No se pudo cargar tx_tokens_7946230.json: ${err.message}</div>`;
  }
})();
