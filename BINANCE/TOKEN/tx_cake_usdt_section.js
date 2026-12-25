(async () => {
  const mount = document.getElementById("sadv41-tx-cake-usdt-section");
  if (!mount) return;
  const prefix = mount.dataset.prefix || "";
  try {
    const res = await fetch(`${prefix}tx_cake_usdt.json?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const d = await res.json();
    mount.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;margin-bottom:10px;">
        <div>
          <h2 style="margin:0;font-size:1.05rem;color:#1fc7d4;">Tarjeta · ${d.pair} (${d.chain})</h2>
          <div style="font-size:12px;color:#9ba3b4;margin-top:2px;">Cuenta: ${d.identity} · Estado: ${d.status}</div>
        </div>
        <a href="${d.tx_url}" target="_blank" rel="noopener" style="color:#38d6ff;text-decoration:none;border:1px solid rgba(56,214,255,.45);padding:6px 10px;border-radius:7px;font-size:11.5px;">BscScan TX</a>
      </div>
      <img src="${prefix}tx_cake_usdt_card.svg" alt="Tarjeta CAKE-USDT" style="width:100%;max-width:640px;display:block;border-radius:12px;margin-bottom:10px;" />
      <code style="display:block;background:#121419;padding:8px 10px;border-radius:8px;font-size:11.5px;color:#f0b90b;overflow-x:auto;">${d.tx_hash}</code>
    `;
  } catch (err) {
    mount.innerHTML = `<div style="color:#fca5a5;font-size:12.5px;">Error: ${err.message}</div>`;
  }
})();
