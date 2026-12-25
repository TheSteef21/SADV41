export async function mountAgentIdSection(containerId = "agent-id-section") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const res = await fetch("./agent_id_stevendior.json", { cache: "no-store" });
  const data = await res.json();

  const rows = [
    { label: "Agente IA", value: data.identity.agent_address },
    { label: "Tx Hash", value: data.transaction.tx_hash },
    { label: "Bloque / Estado", value: `${data.transaction.block} · ${data.transaction.status}` },
    { label: "Contrato", value: `${data.transaction.contract} (${data.transaction.method})` }
  ];

  container.innerHTML = `
    <section class="agent-panel" aria-label="Credencial Agent ID">
      <div class="agent-panel__header">
        <span class="agent-panel__title">AGENT ID · ${data.identity.domain}</span>
        <a class="agent-btn" href="${data.identity.share_url}" target="_blank" rel="noopener">Web3 ID</a>
      </div>
      <div class="agent-card-stage">
        <object class="agent-card-svg" type="image/svg+xml" data="./agent_id_stevendior.svg">
          Credencial Agent ID stevendior
        </object>
      </div>
      <div class="agent-meta-grid" id="agentMetaGrid"></div>
    </section>
  `;

  const grid = document.getElementById("agentMetaGrid");
  rows.forEach((row) => {
    const item = document.createElement("div");
    item.className = "agent-meta-row";
    item.innerHTML = `
      <div>
        <div style="font-weight:700;margin-bottom:2px;">${row.label}</div>
        <div class="agent-meta-value">${row.value}</div>
      </div>
      <button class="agent-btn" type="button">Copiar</button>
    `;
    const btn = item.querySelector("button");
    btn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(row.value);
      const prev = btn.textContent;
      btn.textContent = "Copiado";
      setTimeout(() => (btn.textContent = prev), 1400);
    });
    grid.appendChild(item);
  });
}
