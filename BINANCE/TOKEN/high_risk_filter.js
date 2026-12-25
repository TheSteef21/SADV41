(() => {
  const mount = document.getElementById("sadv41-high-risk-filter");
  if (!mount) return;
  const prefix = mount.dataset.prefix || "";

  const STORAGE_KEY = "sadv41_high_risk_ack_v1";

  const safeJson = async (relPath) => {
    try {
      const r = await fetch(`${prefix}${relPath}?v=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) return null;
      return await r.json();
    } catch {
      return null;
    }
  };

  const buildItems = (mtp, cake, tokens, crypto) => {
    const out = [];

    if (mtp) {
      out.push({
        id: "mtp-7946260",
        title: mtp.token || "MTP",
        risk: "HIGH_RISK",
        poolStatus: "lp_minted",
        badge: "ALTO RIESGO · UI Impact 97.97%",
        addressOrTx: mtp.tx_hash || "",
        url: mtp.tx_url || "",
        note: `Mint #${mtp.nft_mint?.token_id || ""} · ${mtp.pool_ref || ""}`
      });
    }

    if (tokens) {
      out.push({
        id: "tokens-7946230",
        title: "SolvBTC / xSolvBTC",
        risk: "MEDIUM_RISK",
        poolStatus: "lp_minted",
        badge: "V3 LP · Mint #7946230",
        addressOrTx: tokens.tx_hash || "",
        url: tokens.tx_url || "",
        note: tokens.nft_mint?.pool || "Pancake V3"
      });
    }

    if (cake) {
      out.push({
        id: "cake-usdt",
        title: cake.pair || "CAKE-USDT",
        risk: "MEDIUM_RISK",
        poolStatus: "pending_receipt",
        badge: "PAR · Pendiente recibo",
        addressOrTx: cake.tx_hash || "",
        url: cake.tx_url || "",
        note: cake.status || ""
      });
    }

    if (crypto && Array.isArray(crypto.entries)) {
      crypto.entries.forEach((e, idx) => {
        out.push({
          id: `crypto-${idx}`,
          title: e.label || "Crypto",
          risk: "HIGH_RISK",
          poolStatus: e.pool_status || "pending",
          badge: `WATCHLIST · pool: ${e.pool_status || "pending"}`,
          addressOrTx: e.address || "",
          url: e.bscscan_url || "",
          note: "Sin pool aún (sección Crypto)"
        });
      });
    }

    return out;
  };

  (async () => {
    const [mtp, cake, tokens, crypto] = await Promise.all([
      safeJson("tx_mtp_7946260.json"),
      safeJson("tx_cake_usdt.json"),
      safeJson("tx_tokens_7946230.json"),
      safeJson("crypto_watchlist.json")
    ]);

    const items = buildItems(mtp, cake, tokens, crypto);
    let ack = localStorage.getItem(STORAGE_KEY) === "1";
    let mode = "HIGH_RISK";
    let query = "";

    mount.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:center;margin-bottom:12px;">
        <div>
          <h2 style="margin:0;font-size:1.08rem;color:#ff4d4d;letter-spacing:.03em;">
            ALTO RIESGO // SÓLO PARA ARRIESGADOS 🇵🇦♻️
          </h2>
          <div style="font-size:12px;color:#9ba3b4;margin-top:2px;">
            Filtro de solo lectura · No ejecuta swaps ni firmas · Requiere confirmación explícita
          </div>
        </div>
        <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:#fde68a;cursor:pointer;background:#121419;padding:6px 10px;border-radius:8px;border:1px solid rgba(240,185,11,.45);">
          <input type="checkbox" id="hrAckCheck" ${ack ? "checked" : ""} />
          Entiendo el riesgo
        </label>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <button type="button" data-hr-mode="HIGH_RISK" class="hr-tab" style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;cursor:pointer;">Sólo Alto Riesgo</button>
        <button type="button" data-hr-mode="ALL" class="hr-tab" style="background:#121419;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;cursor:pointer;">Todo</button>
        <button type="button" data-hr-mode="PENDING_POOL" class="hr-tab" style="background:#121419;color:#38d6ff;border:1px solid rgba(56,214,255,.4);border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;cursor:pointer;">Pool Pendiente</button>
        <input id="hrSearch" type="search" placeholder="Filtrar (MTP, Jager, CAKE, 0x...)" style="flex:1;min-width:190px;background:#121419;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:12px;" />
      </div>

      <div id="hrGateNotice" style="display:${ack ? "none" : "block"};padding:12px;border-radius:10px;background:rgba(127,29,29,.28);border:1px dashed #ef4444;color:#fecaca;font-size:12.5px;margin-bottom:10px;">
        Marca <strong>"Entiendo el riesgo"</strong> para revelar las entradas marcadas como <strong>ALTO RIESGO // SÓLO PARA ARRIESGADOS 🇵🇦♻️</strong>.
      </div>

      <ul id="hrList" style="list-style:none;padding:0;margin:0;display:grid;gap:8px;"></ul>
    `;

    const ackEl = document.getElementById("hrAckCheck");
    const noticeEl = document.getElementById("hrGateNotice");
    const listEl = document.getElementById("hrList");
    const searchEl = document.getElementById("hrSearch");

    const render = () => {
      const q = query.trim().toLowerCase();
      const filtered = items.filter((it) => {
        if (mode === "HIGH_RISK" && it.risk !== "HIGH_RISK") return false;
        if (mode === "PENDING_POOL" && it.poolStatus !== "pending") return false;
        if (!q) return true;
        return (
          it.title.toLowerCase().includes(q) ||
          it.addressOrTx.toLowerCase().includes(q) ||
          it.note.toLowerCase().includes(q)
        );
      });

      if (mode === "HIGH_RISK" && !ack) {
        noticeEl.style.display = "block";
        listEl.innerHTML = "";
        return;
      }
      noticeEl.style.display = "none";

      if (!filtered.length) {
        listEl.innerHTML = `<li style="color:#94a3b8;font-size:12.5px;">Sin coincidencias para este filtro.</li>`;
        return;
      }

      listEl.innerHTML = filtered.map((it) => `
        <li style="background:#121419;border:1px solid ${it.risk === "HIGH_RISK" ? "rgba(239,68,68,.55)" : "rgba(56,214,255,.25)"};border-radius:10px;padding:10px 12px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
          <div>
            <strong style="color:${it.risk === "HIGH_RISK" ? "#fca5a5" : "#f0b90b"};">${it.title}</strong>
            <span style="font-size:11px;color:#38d6ff;margin-left:6px;">${it.badge}</span>
            <div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">${it.note}</div>
            <code style="display:block;font-size:11px;color:#cbd5e1;margin-top:4px;word-break:break-all;">${it.addressOrTx}</code>
          </div>
          ${it.url ? `<a href="${it.url}" target="_blank" rel="noopener" style="color:#38d6ff;text-decoration:none;border:1px solid rgba(56,214,255,.45);padding:5px 9px;border-radius:7px;font-size:11.5px;">Ver</a>` : ""}
        </li>
      `).join("");
    };

    ackEl.addEventListener("change", () => {
      ack = ackEl.checked;
      localStorage.setItem(STORAGE_KEY, ack ? "1" : "0");
      render();
    });

    searchEl.addEventListener("input", () => {
      query = searchEl.value;
      render();
    });

    mount.querySelectorAll("[data-hr-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.hrMode;
        render();
      });
    });

    render();
  })();
})();
