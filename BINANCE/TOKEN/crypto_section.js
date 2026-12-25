(async () => {
  const mount = document.getElementById("sadv41-crypto-section");
  if (!mount) return;
  const prefix = mount.dataset.prefix || "";
  try {
    const res = await fetch(`${prefix}crypto_watchlist.json?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const d = await res.json();
    const items = (d.entries || []).map((e) => `
      <li style="margin:6px 0;padding:10px 12px;border-radius:10px;background:#121419;border:1px solid rgba(240,185,11,.28);display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
        <div>
          <strong style="color:#f0b90b;">${e.label || "Crypto"}</strong>
          <span style="font-size:11px;color:#38d6ff;margin-left:6px;">pool: ${e.pool_status || "pending"}</span>
          <code style="display:block;font-size:11.5px;color:#cbd5e1;margin-top:4px;word-break:break-all;">${e.address}</code>
        </div>
        <a href="${e.bscscan_url}" target="_blank" rel="noopener" style="color:#38d6ff;text-decoration:none;border:1px solid rgba(56,214,255,.45);padding:5px 9px;border-radius:7px;font-size:11.5px;">BscScan</a>
      </li>
    `).join("");
    mount.innerHTML = `
      <h2 style="margin:0 0 8px 0;font-size:1.05rem;color:#f0b90b;">Sección Crypto · Direcciones (Pool pendiente)</h2>
      <ul style="list-style:none;padding:0;margin:0;">${items}</ul>
    `;
  } catch (err) {
    mount.innerHTML = `<div style="color:#fca5a5;font-size:12.5px;">No se pudo cargar crypto_watchlist.json: ${err.message}</div>`;
  }
})();
