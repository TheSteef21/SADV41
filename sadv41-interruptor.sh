#!/data/data/com.termux/files/usr/bin/bash
MODO="instalar"; PUSH=0; REPO="$HOME/SADV41"
for a in "$@"; do
  case "$a" in
    --quitar) MODO="quitar" ;;
    --push)   PUSH=1 ;;
    *)        REPO="$a" ;;
  esac
done
JS_NOMBRE="sadv41-switch.js"
[ -d "$REPO" ] || { echo "❌ No existe: $REPO"; exit 1; }
[ "$MODO" = "instalar" ] && [ ! -f "$REPO/$JS_NOMBRE" ] && { echo "❌ Falta $JS_NOMBRE en $REPO"; exit 1; }
NUEVAS=0; YA=0; QUITADAS=0; SIN_HEAD=0
while IFS= read -r f; do
  rel="${f#$REPO/}"
  if [ "$MODO" = "quitar" ]; then
    if grep -q "$JS_NOMBRE" "$f"; then
      sed -i -e "/^<script src=\"[^\"]*$JS_NOMBRE\"><\/script>$/d" \
             -e "s|<script src=\"[^\"]*$JS_NOMBRE\"></script>||g" "$f"
      QUITADAS=$((QUITADAS+1))
    fi
    continue
  fi
  if grep -q "$JS_NOMBRE" "$f"; then YA=$((YA+1)); continue; fi
  barras="${rel//[^\/]/}"; prof=${#barras}; pref=""
  for ((i=0; i<prof; i++)); do pref="../$pref"; done
  [ -z "$pref" ] && pref="./"
  TAG="<script src=\"${pref}${JS_NOMBRE}\"></script>"
  if grep -qi '<head' "$f"; then
    sed -i "0,/<[hH][eE][aA][dD][^>]*>/ s|<[hH][eE][aA][dD][^>]*>|&\n${TAG}\n|" "$f"
    NUEVAS=$((NUEVAS+1))
  elif grep -qi '<html' "$f"; then
    sed -i "0,/<[hH][tT][mM][lL][^>]*>/ s|<[hH][tT][mM][lL][^>]*>|&\n${TAG}\n|" "$f"
    NUEVAS=$((NUEVAS+1))
  else
    echo "⚠️  Sin <head> ni <html>, lo salto: $rel"; SIN_HEAD=$((SIN_HEAD+1))
  fi
done < <(find "$REPO" -type f \( -iname '*.html' -o -iname '*.htm' \) -not -path '*/.git/*' -not -path '*/node_modules/*')
echo "────────────────────────────────────"
if [ "$MODO" = "quitar" ]; then
  echo "🧹 Quitado de $QUITADAS páginas"
else
  echo "✅ Instalado en $NUEVAS páginas nuevas"
  echo "↺  Ya lo tenían: $YA"
  [ "$SIN_HEAD" -gt 0 ] && echo "⚠️  Saltadas: $SIN_HEAD"
  echo "🇵🇦☢️😂 El ecosistema SADV41 de StevenDior"
fi
if [ "$PUSH" -eq 1 ]; then
  cd "$REPO" || exit 1
  git add -A
  git commit -m "Interruptor global: El ecosistema SADV41 de StevenDior" && git push && echo "🚀 Publicado en GitHub Pages"
fi
