// Widget flotante inyectable BERIÓN FLOW para cualquier página de SADV41
(function () {
  if (document.getElementById('berionFlowGlobalWidget')) return;

  const style = document.createElement('style');
  style.textContent = `
    #berionFlowGlobalWidget {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 99999;
      background: rgba(11, 13, 19, 0.94);
      border: 1px solid #D4AF37;
      border-radius: 16px;
      padding: 10px 16px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.85), 0 0 18px rgba(0, 229, 255, 0.22);
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: grab;
      user-select: none;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      font-family: system-ui, -apple-system, sans-serif;
    }
    #berionFlowGlobalWidget:active { cursor: grabbing; }
    #berionFlowGlobalWidget .bf-orb {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #00E5FF;
      box-shadow: 0 0 12px #00E5FF;
      flex-shrink: 0;
    }
    #berionFlowGlobalWidget .bf-title {
      display: block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.1em;
      color: #FFD700;
    }
    #berionFlowGlobalWidget .bf-link {
      display: block;
      font-size: 12px;
      color: #F4F4F6;
      text-decoration: none;
      font-weight: 600;
    }
    #berionFlowGlobalWidget .bf-link:hover {
      color: #00E5FF;
      text-decoration: underline;
    }
  `;
  document.head.appendChild(style);

  const box = document.createElement('div');
  box.id = 'berionFlowGlobalWidget';
  box.innerHTML = `
    <span class="bf-orb"></span>
    <div>
      <span class="bf-title">BERIÓN FLOW &bull; AP. 2:17 | 3:21</span>
      <a class="bf-link" href="https://ig.me/j/AbacDHmH2DB_2mkC/" target="_blank" rel="noopener">Canal de Colecciones &rarr;</a>
    </div>
  `;
  document.body.appendChild(box);

  let dragging = false, ox = 0, oy = 0;
  const down = (x, y) => {
    dragging = true;
    const r = box.getBoundingClientRect();
    ox = x - r.left; oy = y - r.top;
    box.style.right = 'auto'; box.style.bottom = 'auto';
    box.style.left = r.left + 'px'; box.style.top = r.top + 'px';
  };
  const move = (x, y) => {
    if (!dragging) return;
    box.style.left = Math.max(8, Math.min(x - ox, window.innerWidth - box.offsetWidth - 8)) + 'px';
    box.style.top = Math.max(8, Math.min(y - oy, window.innerHeight - box.offsetHeight - 8)) + 'px';
  };
  const up = () => { dragging = false; };

  box.addEventListener('mousedown', e => down(e.clientX, e.clientY));
  window.addEventListener('mousemove', e => move(e.clientX, e.clientY));
  window.addEventListener('mouseup', up);
  box.addEventListener('touchstart', e => down(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  window.addEventListener('touchmove', e => { if (dragging) move(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  window.addEventListener('touchend', up);
})();
