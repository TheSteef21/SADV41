(function () {
  if (document.getElementById("sadv41-spotify-referral-bar")) return;

  const REFERRAL_URL = "https://open.spotify.com/referral/003988e58c5d863711ce35278c66785f53a04d248c0fd8b116a577?si=fGM0R1MCT0me_qn5CtqVmg&utm_source=copy-link&locale=es&sci=spotify%3Acard-config%3A5IucLbrjbi1ulYi3cpFglY";

  const style = document.createElement("style");
  style.textContent = `
    #sadv41-spotify-referral-bar {
      position: fixed;
      bottom: 12px;
      right: 12px;
      left: 12px;
      margin: 0 auto;
      max-width: 780px;
      z-index: 2147483647;
      background: linear-gradient(95deg, rgba(8, 20, 13, 0.95), rgba(14, 16, 24, 0.96));
      border: 1.5px solid #1ed760;
      border-radius: 16px;
      padding: 10px 14px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.78), 0 0 20px rgba(29,185,84,0.35);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #fff;
      transition: all 0.25s ease;
    }
    #sadv41-spotify-referral-bar.minimized {
      left: auto;
      width: auto;
      max-width: fit-content;
      padding: 8px 12px;
      border-radius: 999px;
    }
    #sadv41-spotify-referral-bar.minimized .sadv41-sp-desc,
    #sadv41-spotify-referral-bar.minimized .sadv41-sp-toggle {
      display: none;
    }
    .sadv41-sp-info {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .sadv41-sp-dot {
      width: 32px;
      height: 32px;
      min-width: 32px;
      border-radius: 50%;
      background: #1DB954;
      color: #031208;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 1rem;
    }
    .sadv41-sp-desc strong {
      display: block;
      font-size: 0.84rem;
      color: #1ed760;
      line-height: 1.2;
    }
    .sadv41-sp-desc span {
      display: block;
      font-size: 0.72rem;
      color: rgba(255,255,255,0.82);
    }
    .sadv41-sp-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sadv41-sp-btn {
      background: linear-gradient(90deg, #1DB954, #1ed760);
      color: #031208;
      text-decoration: none;
      font-weight: 900;
      font-size: 0.75rem;
      padding: 8px 14px;
      border-radius: 999px;
      white-space: nowrap;
      text-transform: uppercase;
    }
    .sadv41-sp-toggle {
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.2);
      color: #fff;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 0.75rem;
      font-weight: 800;
    }
  `;
  document.head.appendChild(style);

  const bar = document.createElement("div");
  bar.id = "sadv41-spotify-referral-bar";
  bar.innerHTML = `
    <div class="sadv41-sp-info">
      <div class="sadv41-sp-dot">♫</div>
      <div class="sadv41-sp-desc">
        <strong>2 a 3 meses de Spotify GRATIS para ti</strong>
        <span>Invitación oficial StevenDior • Misión SADV41</span>
      </div>
    </div>
    <div class="sadv41-sp-actions">
      <a class="sadv41-sp-btn" href="${REFERRAL_URL}" target="_blank" rel="noopener noreferrer">Activar Gratis ↗</a>
      <button class="sadv41-sp-toggle" id="sadv41-sp-min" title="Minimizar">−</button>
    </div>
  `;
  document.body.appendChild(bar);

  document.getElementById("sadv41-sp-min").addEventListener("click", function (e) {
    e.stopPropagation();
    bar.classList.add("minimized");
  });

  bar.addEventListener("click", function () {
    if (bar.classList.contains("minimized")) {
      bar.classList.remove("minimized");
    }
  });
})();
