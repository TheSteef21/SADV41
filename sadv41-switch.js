/*!
 * SADV41 · Interruptor global
 * El ecosistema SADV41 de StevenDior 🇵🇦☢️😂
 */
(function () {
  'use strict';
  if (window.SADV41_SWITCH) return;

  var NOMBRE = 'El ecosistema SADV41 de StevenDior 🇵🇦☢️😂';

  var SELECTORES_WIDGET = [
    '[data-sadv41-widget]',
    '.sadv41-widget'
  ];

  var SELECTORES_CONSERVAR = [
    '[data-sadv41-keep]',
    '[data-sadv41-switch]'
  ];

  var PATRON = /(widget|float|flotant|dot|punto|orb|particle|part[ií]cula|bubble|burbuja|fab\b|toast|ticker|motiv|vers[ií]culo|chat|snow|confetti|cursor|trail|radar|mia\b)/i;

  var root = document.documentElement;
  var MARCA = 'data-sadv41-w';
  var SALTAR = /^(SCRIPT|STYLE|LINK|META|HEAD|HTML|BODY|NOSCRIPT|TEMPLATE|NAV|HEADER)$/;
  var encontrados = [];
  var timer = null;

  function activo() { return root.getAttribute('data-sadv41') === 'on'; }

  var inicial = /[?&]sadv41=on(&|$)/.test(location.search);
  root.setAttribute('data-sadv41', inicial ? 'on' : 'off');

  var reglas = SELECTORES_WIDGET.map(function (s) {
    return 'html:not([data-sadv41="on"]) ' + s;
  }).concat('html:not([data-sadv41="on"]) [' + MARCA + ']').join(',\n') +
    '{display:none!important;visibility:hidden!important;}\n' +
    '.sadv41-sw{position:fixed;left:10px;bottom:10px;z-index:2147483647;display:flex;align-items:center;gap:8px;' +
    'max-width:calc(100vw - 20px);padding:7px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.25);' +
    'background:rgba(15,15,20,.92);color:#fff;font:600 12px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;' +
    'cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.4);-webkit-tap-highlight-color:transparent;user-select:none;}\n' +
    '.sadv41-sw .tr{flex:none;width:34px;height:18px;border-radius:999px;background:#555;position:relative;transition:background .15s;}\n' +
    '.sadv41-sw .tr::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .15s;}\n' +
    '.sadv41-sw[aria-checked="true"] .tr{background:#1db954;}\n' +
    '.sadv41-sw[aria-checked="true"] .tr::after{transform:translateX(16px);}\n';
  var st = document.createElement('style');
  st.setAttribute('data-sadv41-switch', '');
  st.textContent = reglas;
  root.appendChild(st);

  function conservar(el) {
    for (var i = 0; i < SELECTORES_CONSERVAR.length; i++) {
      try { if (el.closest(SELECTORES_CONSERVAR[i])) return true; } catch (e) {}
    }
    return false;
  }

  function redondo(cs, w, h) {
    var br = cs.borderTopLeftRadius || '0';
    var n = parseFloat(br);
    if (isNaN(n)) return false;
    return br.indexOf('%') > -1 ? n >= 50 : n >= Math.min(w, h) / 2 * 0.9;
  }

  function esFlotante(el) {
    if (SALTAR.test(el.tagName)) return false;
    if (el.closest('[' + MARCA + ']') || conservar(el)) return false;
    var cs = getComputedStyle(el);
    var pos = cs.position;
    if (pos !== 'fixed' && pos !== 'absolute') return false;
    if (cs.display === 'none') return false;
    var tag = el.tagName;
    if (el.getAttribute('role') === 'navigation') return false;

    if (pos === 'fixed') return true;
    if (tag === 'CANVAS' || tag === 'IFRAME') return true;
    var nombre = (el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '');
    if (PATRON.test(nombre)) return true;
    var r = el.getBoundingClientRect();
    if (r.width > 0 && r.width <= 48 && r.height > 0 && r.height <= 48 && redondo(cs, r.width, r.height)) return true;
    return false;
  }

  function pausarMedios(el) {
    try {
      el.querySelectorAll('audio,video').forEach(function (m) { m.pause(); });
      if (/^(AUDIO|VIDEO)$/.test(el.tagName)) el.pause();
    } catch (e) {}
  }

  function describir(el) {
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
      (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : '');
  }

  function escanear() {
    if (!document.body) return;
    var todos = document.body.querySelectorAll('*');
    for (var i = 0; i < todos.length; i++) {
      var el = todos[i];
      if (el.hasAttribute(MARCA)) continue;
      try {
        if (esFlotante(el)) {
          el.setAttribute(MARCA, '1');
          encontrados.push(describir(el));
          if (!activo()) pausarMedios(el);
        }
      } catch (e) {}
    }
  }

  function programar() {
    clearTimeout(timer);
    timer = setTimeout(escanear, 120);
  }

  var btn;
  function poner(on) {
    root.setAttribute('data-sadv41', on ? 'on' : 'off');
    if (btn) btn.setAttribute('aria-checked', on ? 'true' : 'false');
    if (!on) {
      escanear();
      document.querySelectorAll('[' + MARCA + ']').forEach(pausarMedios);
    }
    try {
      document.dispatchEvent(new CustomEvent('sadv41:ecosistema', { detail: { activo: on } }));
    } catch (e) {}
  }

  function crearBoton() {
    if (btn || !document.body) return;
    btn = document.createElement('div');
    btn.className = 'sadv41-sw';
    btn.setAttribute('data-sadv41-switch', '');
    btn.setAttribute('role', 'switch');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('aria-checked', activo() ? 'true' : 'false');
    btn.setAttribute('aria-label', NOMBRE);
    btn.title = NOMBRE;
    btn.innerHTML = '<span class="tr"></span><span></span>';
    btn.lastChild.textContent = NOMBRE;
    btn.addEventListener('click', function () { poner(!activo()); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poner(!activo()); }
    });
    document.body.appendChild(btn);
  }

  function iniciar() {
    crearBoton();
    escanear();
    [500, 1500, 3500, 7000].forEach(function (ms) { setTimeout(escanear, ms); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
  window.addEventListener('load', function () { crearBoton(); escanear(); });

  try {
    new MutationObserver(function () { if (!activo()) programar(); })
      .observe(root, { childList: true, subtree: true });
  } catch (e) {}

  window.SADV41_SWITCH = {
    nombre: NOMBRE,
    activo: activo,
    activar: function () { poner(true); },
    desactivar: function () { poner(false); },
    alternar: function () { poner(!activo()); },
    registrar: function (x) {
      var lista = typeof x === 'string' ? document.querySelectorAll(x) : [x];
      Array.prototype.forEach.call(lista, function (el) {
        if (el && el.setAttribute) { el.setAttribute(MARCA, '1'); if (!activo()) pausarMedios(el); }
      });
    },
    reporte: function () { if (console.table) console.table(encontrados); return encontrados.slice(); }
  };
})();
