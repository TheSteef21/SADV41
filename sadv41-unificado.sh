#!/data/data/com.termux/files/usr/bin/bash
# ============================================================
#  SADV41 · UNIFICAR 🇵🇦  (Lapizasuli + SADV41 = SADV41)
#
#  Qué hace (no destructivo):
#   1) Respalda los index originales en Index/html/origen/ (nunca sobrescribe)
#   2) Publica la portada unificada en Index/html/index.html
#   3) Agrega las páginas nuevas que faltan (si ya existen, NO las toca)
#   4) Inyecta en TODAS las páginas HTML un botón flotante «Inicio»
#      que lleva a la portada (reemplaza el anterior; no altera el resto)
#   5) Sube todo a GitHub y avisa solo si de verdad se publicó
#
#  Uso:
#     bash sadv41-unificar.sh --instalar     (acceso directo «sadv41-unificar», una vez)
#     bash sadv41-unificar.sh                (ejecutar)
#     bash sadv41-unificar.sh --sin-git      (prueba: no hace commit ni push)
#     FORZAR=1 bash sadv41-unificar.sh       (también reemplaza páginas ya existentes)
# ============================================================

MAIN="${SADV41_DIR:-$HOME/SADV41}"
REPOS="${SADV41_REPOS:-$MAIN $HOME/Lapizasuli}"       # los que no existan se saltan
DL="${DOWNLOADS:-$HOME/storage/downloads}"
HOME_URL="https://thesteef21.github.io/SADV41/Index/./html/index.html"
SITE_URL="https://thesteef21.github.io/SADV41/Index/html/index.html"
PORTADA_SRC="${PORTADA_SRC:-INDEX-html-index.html}"   # archivo en Descargas

pausa() { [ -z "$NOPAUSE" ] && { echo; read -r -p "Enter para cerrar…" _; }; }

if [ "$1" = "--instalar" ]; then
    mkdir -p "$HOME/.shortcuts"
    cp "$0" "$HOME/.shortcuts/sadv41-unificar"; chmod +x "$HOME/.shortcuts/sadv41-unificar"
    echo "✓ Acceso directo instalado: ~/.shortcuts/sadv41-unificar"; exit 0
fi
SIN_GIT=0; [ "$1" = "--sin-git" ] && SIN_GIT=1

echo "======================================"
echo " 🔗 SADV41 · UNIFICAR 🇵🇦 "
echo "======================================"
command -v python3 >/dev/null || { echo "✗ Falta python3 (pkg install python)"; pausa; exit 1; }
command -v git >/dev/null     || { echo "✗ Falta git (pkg install git)"; pausa; exit 1; }
[ -d "$MAIN/.git" ] || { echo "✗ No encuentro el repo principal en $MAIN (usa SADV41_DIR=/ruta)"; pausa; exit 1; }

copiar_si_falta() {   # origen destino
    local src="$1" dst="$2"
    [ -f "$src" ] || return 1
    if [ -e "$dst" ] && [ -z "$FORZAR" ]; then
        echo "• Ya existe, no la toco: ${dst#$MAIN/}"; return 0
    fi
    mkdir -p "$(dirname "$dst")" && cp "$src" "$dst" && echo "✓ Agregada: ${dst#$MAIN/}"
}

OK_REPOS=""
for REPO in $REPOS; do
    echo; echo "── Repo: $REPO"
    [ -d "$REPO/.git" ] || { echo "• No existe o no es repo git, lo salto."; continue; }
    if git -C "$REPO" symbolic-ref -q HEAD >/dev/null; then
        git -C "$REPO" pull --rebase --autostash -q || {
            echo "✗ No pude actualizar desde GitHub (¿conflicto?). Salto este repo."
            git -C "$REPO" rebase --abort 2>/dev/null; continue; }
    fi
    OK_REPOS="$OK_REPOS $REPO"
done
[ -n "$OK_REPOS" ] || { echo "✗ Ningún repo disponible."; pausa; exit 1; }

# ---------- 1) respaldo de los index originales (solo copia, nunca sobrescribe) ----------
echo; echo "── Respaldo de originales"
ORIG="$MAIN/Index/html/origen"; mkdir -p "$ORIG"
respaldar() { [ -f "$1" ] && [ ! -e "$ORIG/$2" ] && cp "$1" "$ORIG/$2" && echo "✓ Respaldo: Index/html/origen/$2"; }
respaldar "$MAIN/index.html"              "sadv41-raiz.html"
respaldar "$MAIN/A4/index.html"           "a4.html"
respaldar "$MAIN/Lapizasuli/index.html"   "lapizasuli-en-sadv41.html"
respaldar "$HOME/Lapizasuli/index.html"   "lapizasuli-raiz.html"

# ---------- 2) portada unificada ----------
echo; echo "── Portada unificada"
if [ -f "$DL/$PORTADA_SRC" ]; then
    mkdir -p "$MAIN/Index/html" && cp "$DL/$PORTADA_SRC" "$MAIN/Index/html/index.html" \
        && echo "✓ Index/html/index.html actualizada"
elif [ -f "$MAIN/Index/html/index.html" ]; then
    echo "• Uso la portada que ya está en Index/html/"
else
    echo "✗ No encuentro $PORTADA_SRC en $DL ni una portada publicada. Descárgala y vuelve a ejecutar."
    pausa; exit 1
fi

# ---------- 3) páginas nuevas (solo si faltan) ----------
echo; echo "── Páginas nuevas o faltantes"
# formato: archivo-en-Descargas|destino-en-el-repo
NUEVAS="
EVENTO-index.html|EVENTOS/index.html
AMA-index.html|CRISTO/TE/AMA/index.html
BERION-index.html|BERION/index.html
SSII-index.html|SSII/index.html
logo-berion-v3.svg|Artist/logo/logo-berion-v3.svg
logo-berion-v3-1024.png|Artist/logo/logo-berion-v3-1024.png
logo-circular-v2.svg|Artist/logo/logo-circular-v2.svg
logo-circular-v2-1024.png|Artist/logo/logo-circular-v2-1024.png
"
for par in $NUEVAS; do
    copiar_si_falta "$DL/${par%%|*}" "$MAIN/${par##*|}"
done

# ---------- 3b) fusión suave de los index raíz: agrega «Todo el proyecto» ----------
echo; echo "── Index raíz: se agrega el bloque «Todo el proyecto» (no se quita nada)"
for REPO in $OK_REPOS; do
python3 -I - "$REPO" "https://thesteef21.github.io/SADV41/" <<'PY'
import os, re, sys
repo, B = sys.argv[1:3]
ruta = os.path.join(repo, "index.html")
if not os.path.isfile(ruta):
    print("• " + os.path.basename(repo) + ": sin index.html en la raíz, lo salto"); sys.exit(0)
L = [("Portada unificada", B+"Index/html/index.html"), ("A4", B+"A4/index.html"),
     ("BERIÓN", B+"BERION/"), ("Eventos", B+"EVENTOS/"), ("Artist", B+"Artist/"),
     ("NEWS · EEUU", B+"NEWS/EEUU/index.html"), ("NEWS · Paraguay", B+"Flyer/NEWS/PARAGUAY/index.html"),
     ("CNC", B+"CNC/"), ("SSII", B+"SSII/"), ("Sismos · TSEC", B+"A217B/TSEC/"),
     ("Álbum · Spotify", "https://open.spotify.com/album/7yIrQ4vQq08Iqxbzkvt1wa"),
     ("Álbum · Amuse", "https://share.amuse.io/album/steven-sinceridad-a-disposicion-vivida"),
     ("Canal de WhatsApp", "https://whatsapp.com/channel/0029VajCC520AgWGixs9RM3u/138")]
a = "".join('<a href="%s" style="display:inline-block;margin:4px;padding:8px 14px;border:1px solid #d9a93a;border-radius:8px;color:#f4d77a;text-decoration:none;font-weight:700">%s</a>' % (u, n) for n, u in L)
bloque = ('<!-- sadv41-todo -->\n<section style="max-width:640px;margin:16px auto;text-align:center">'
          '<h2 style="color:#f4d77a">Todo el proyecto</h2>' + a + '</section>\n<!-- /sadv41-todo -->\n')
s = open(ruta, encoding="utf-8", errors="ignore").read()
limpio = re.sub(r'<!-- sadv41-todo -->.*?<!-- /sadv41-todo -->\s*', '', s, flags=re.S)
i = limpio.lower().rfind("<footer")
if i == -1: i = limpio.lower().rfind("</body>")
if i == -1: print("• sin </body>, lo salto"); sys.exit(0)
nuevo = limpio[:i] + bloque + limpio[i:]
if nuevo != s:
    open(ruta, "w", encoding="utf-8").write(nuevo)
print("✓ " + os.path.basename(repo) + ": index.html raíz con «Todo el proyecto»")
PY
done

# ---------- 4) botón «Inicio» en todas las páginas ----------
echo; echo "── Botón «Inicio» en todas las páginas"
for REPO in $OK_REPOS; do
python3 -I - "$REPO" "$HOME_URL" <<'PY'
import os, re, sys
repo, url = sys.argv[1:3]
bloque = (
 '<!-- sadv41-home -->\n'
 '<a id="sadv41-home" href="' + url + '" title="SADV41 · Página principal" aria-label="Ir a la página principal de SADV41" '
 'style="position:fixed;left:14px;bottom:64px;z-index:2147482999;width:46px;height:46px;border-radius:50%;'
 'background:#071642;border:3px solid #d9a93a;box-shadow:0 4px 14px rgba(0,0,0,.45);display:flex;align-items:center;'
 'justify-content:center;text-decoration:none">'
 '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><g fill="#d9a93a">'
 '<rect x="10.8" y="2" width="2.4" height="20" rx=".6"/><rect x="8" y="4.6" width="8" height="1.8" rx=".5"/>'
 '<rect x="6" y="9" width="12" height="2.4" rx=".6"/><rect x="8.6" y="16.6" width="6.8" height="1.8" rx=".5" transform="rotate(12 12 17.5)"/></g></svg>'
 '</a>\n<!-- /sadv41-home -->\n'
)
viejo = re.compile(r'<!-- sadv41-home -->.*?<!-- /sadv41-home -->\s*', re.S)
saltar = (os.path.join("Index", "html", "origen"),)
portada = os.path.normpath(os.path.join(repo, "Index", "html", "index.html"))
n = 0
for raiz, dirs, archivos in os.walk(repo):
    dirs[:] = [d for d in dirs if d not in (".git", "node_modules")]
    if any(s in raiz for s in saltar):
        continue
    for a in archivos:
        if not a.lower().endswith(".html"):
            continue
        ruta = os.path.join(raiz, a)
        if os.path.normpath(ruta) == portada:
            continue
        try:
            s = open(ruta, encoding="utf-8").read()
        except (UnicodeDecodeError, OSError):
            continue
        limpio = viejo.sub("", s)
        i = limpio.lower().rfind("</body>")
        if i == -1:
            continue
        nuevo = limpio[:i] + bloque + limpio[i:]
        if nuevo != s:
            open(ruta, "w", encoding="utf-8").write(nuevo)
            n += 1
print(f"✓ {os.path.basename(repo)}: botón «Inicio» actualizado en {n} página(s).")
PY
done

# ---------- 5) git ----------
if [ "$SIN_GIT" = 1 ]; then echo; echo "• --sin-git: no se hizo commit ni push."; pausa; exit 0; fi
FALLO=0
for REPO in $OK_REPOS; do
    echo; echo "── Publicar: $REPO"
    ( cd "$REPO" || exit 1
      git add -A
      if git diff --cached --quiet; then echo "• Sin cambios nuevos."; exit 0; fi
      if ! git commit -q -m "SADV41: unificación, portada Index/html y botón de inicio"; then
          echo "✗ El commit falló (¿falta tu identidad de git?):"
          echo "  git config --global user.name \"Tu Nombre\""
          echo "  git config --global user.email \"tu@correo.com\""
          exit 1
      fi
      echo "Subiendo a GitHub..."
      if git symbolic-ref -q HEAD >/dev/null; then
          git push || { echo "• GitHub tiene cambios nuevos: actualizando y reintentando…"; git pull --rebase -q && git push; } || exit 1
      else
          DEFAULT="$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##')"
          git push origin "HEAD:${DEFAULT:-main}" || exit 1
      fi
      echo "✓ Publicado: $(basename "$REPO")" ) || { echo "✗ No se pudo publicar $(basename "$REPO")"; FALLO=1; }
done

echo
if [ "$FALLO" = 0 ]; then echo "🌐 Portada: $SITE_URL"; else echo "⚠ Revisa los avisos de arriba: algo no se publicó."; fi
pausa
exit $FALLO

