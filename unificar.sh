#!/data/data/com.termux/files/usr/bin/bash
# ============================================================
#  SADV41 · UNIFICAR Y ACTUALIZAR 🇵🇦  (Versión Termux Robusta)
# ============================================================

MAIN="${SADV41_DIR:-$HOME/SADV41}"
REPOS="${SADV41_REPOS:-$MAIN $HOME/Lapizasuli}"
DL="${DOWNLOADS:-$HOME/storage/downloads}"
HOME_URL="https://thesteef21.github.io/SADV41/Index/./html/index.html"
SITE_URL="https://thesteef21.github.io/SADV41/Index/html/index.html"
PORTADA_SRC="${PORTADA_SRC:-INDEX-html-index.html}"

pausa() { [ -z "$NOPAUSE" ] && { echo; read -r -p "Enter para cerrar…" _; }; }

if [ "$1" = "--instalar" ]; then
    mkdir -p "$HOME/.shortcuts"
    cp "$0" "$HOME/.shortcuts/sadv41-unificar"
    chmod +x "$HOME/.shortcuts/sadv41-unificar"
    echo "✓ Acceso directo instalado"
    exit 0
fi

SIN_GIT=0
[ "$1" = "--sin-git" ] && SIN_GIT=1

echo "======================================"
echo " 🔗 SADV41 · UNIFICAR & SINCRONIZAR"
echo "======================================"

command -v python3 >/dev/null || { echo "✗ Falta python3"; pausa; exit 1; }
command -v git >/dev/null     || { echo "✗ Falta git"; pausa; exit 1; }
[ -d "$MAIN/.git" ] || { echo "✗ No encuentro $MAIN"; pausa; exit 1; }

# ---------- Repos válidos ----------
OK_REPOS=""
for REPO in $REPOS; do
    echo; echo "── Repo: $REPO"
    [ -d "$REPO/.git" ] || { echo "• No es repo git, salto."; continue; }
    if git -C "$REPO" symbolic-ref -q HEAD >/dev/null; then
        git -C "$REPO" pull --rebase --autostash -q 2>/dev/null || {
            echo "✗ Conflicto al actualizar. Salto este repo."
            git -C "$REPO" rebase --abort 2>/dev/null
            continue
        }
    fi
    OK_REPOS="$OK_REPOS $REPO"
done
[ -n "$OK_REPOS" ] || { echo "✗ Ningún repo disponible"; pausa; exit 1; }

# ---------- 1) Respaldo originales ----------
echo; echo "── Respaldo de originales"
ORIG="$MAIN/Index/html/origen"
mkdir -p "$ORIG"
respaldar() {
    [ -f "$1" ] && [ ! -e "$ORIG/$2" ] && cp "$1" "$ORIG/$2" && echo "✓ Respaldo: $2"
}
respaldar "$MAIN/index.html"            "sadv41-raiz.html"
respaldar "$MAIN/A4/index.html"         "a4.html"
respaldar "$MAIN/Lapizasuli/index.html" "lapizasuli-en-sadv41.html"
respaldar "$HOME/Lapizasuli/index.html" "lapizasuli-raiz.html"

# ---------- 2) Portada ----------
echo; echo "── Portada unificada"
if [ -f "$DL/$PORTADA_SRC" ]; then
    mkdir -p "$MAIN/Index/html"
    cp "$DL/$PORTADA_SRC" "$MAIN/Index/html/index.html"
    echo "✓ Index/html/index.html actualizada"
elif [ -f "$MAIN/Index/html/index.html" ]; then
    echo "• Usando la portada que ya existe"
else
    echo "✗ No encuentro $PORTADA_SRC en Descargas"
    pausa; exit 1
fi

# ---------- 3) Páginas nuevas o faltantes ----------
echo; echo "── Páginas nuevas / Faltantes"
copiar_si_falta() {
    local src="$1" dst="$2"
    [ -f "$src" ] || return 1
    if [ -e "$dst" ] && [ -z "$FORZAR" ]; then
        echo "• Ya existe, no la toco: ${dst#$MAIN/}"
        return 0
    fi
    mkdir -p "$(dirname "$dst")" && cp "$src" "$dst" && echo "✓ Agregada: ${dst#$MAIN/}"
}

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
    src_file="$DL/${par%%|*}"
    dst_file="$MAIN/${par##*|}"
    copiar_si_falta "$src_file" "$dst_file"
done

# ---------- 4) Botón Inicio (versión ligera, archivo por archivo) ----------
echo; echo "── Botón «Inicio» (procesando de uno en uno…)"

for REPO in $OK_REPOS; do
    echo "  Procesando $(basename "$REPO")…"
    python3 -I - "$REPO" "$HOME_URL" <<'PY'
import os, re, sys

repo, url = sys.argv[1:3]
bloque = (
    '<!-- sadv41-home -->\n'
    '<a id="sadv41-home" href="' + url + '" title="SADV41 · Página principal" '
    'aria-label="Ir a la página principal de SADV41" '
    'style="position:fixed;left:14px;bottom:64px;z-index:2147482999;'
    'width:46px;height:46px;border-radius:50%;background:#071642;'
    'border:3px solid #d9a93a;box-shadow:0 4px 14px rgba(0,0,0,.45);'
    'display:flex;align-items:center;justify-content:center;text-decoration:none">'
    '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">'
    '<g fill="#d9a93a">'
    '<rect x="10.8" y="2" width="2.4" height="20" rx=".6"/>'
    '<rect x="8" y="4.6" width="8" height="1.8" rx=".5"/>'
    '<rect x="6" y="9" width="12" height="2.4" rx=".6"/>'
    '<rect x="8.6" y="16.6" width="6.8" height="1.8" rx=".5" transform="rotate(12 12 17.5)"/>'
    '</g></svg></a>\n<!-- /sadv41-home -->\n'
)
viejo = re.compile(r'<!-- sadv41-home -->.*?<!-- /sadv41-home -->\s*', re.S)
saltar = ("Index/html/origen", ".git", "node_modules")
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
            with open(ruta, encoding="utf-8", errors="ignore") as f:
                s = f.read()
        except OSError:
            continue

        limpio = viejo.sub("", s)
        i = limpio.lower().rfind("</body>")
        if i == -1:
            continue

        nuevo = limpio[:i] + bloque + limpio[i:]
        if nuevo != s:
            try:
                with open(ruta, "w", encoding="utf-8") as f:
                    f.write(nuevo)
                n += 1
                if n % 25 == 0:
                    print(f"    … {n} páginas actualizadas")
            except OSError:
                pass

print(f"✓ {os.path.basename(repo)}: botón «Inicio» en {n} página(s)")
PY
done

# ---------- 5) Git ----------
if [ "$SIN_GIT" = 1 ]; then
    echo
    echo "• --sin-git: no se hizo commit ni push"
    pausa
    exit 0
fi

FALLO=0
for REPO in $OK_REPOS; do
    echo; echo "── Publicar: $REPO"
    (
        cd "$REPO" || exit 1
        git add -A
        if git diff --cached --quiet; then
            echo "• Sin cambios nuevos"
            exit 0
        fi
        if ! git commit -q -m "SADV41: unificación + botón Inicio + portada"; then
            echo "✗ Commit falló (configura tu identidad de git)"
            exit 1
        fi
        echo "Subiendo a GitHub…"
        if git symbolic-ref -q HEAD >/dev/null; then
            git push || {
                echo "• Reintentando con pull --rebase…"
                git pull --rebase -q && git push
            } || exit 1
        else
            DEFAULT="$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##')"
            git push origin "HEAD:${DEFAULT:-main}" || exit 1
        fi
        echo "✓ Publicado: $(basename "$REPO")"
    ) || { echo "✗ Falló $(basename "$REPO")"; FALLO=1; }
done

echo
if [ "$FALLO" = 0 ]; then
    echo "🌐 Portada: $SITE_URL"
else
    echo "⚠ Revisa los avisos de arriba"
fi
pausa
exit $FALLO

