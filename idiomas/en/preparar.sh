#!/bin/sh
# Lo corre Cloudflare antes de publicar cada idioma (idiomas/XX/wrangler.jsonc). Baja los datos y los revisa. No necesita ninguna clave.
# Uso: sh preparar.sh IDIOMA, en su propia carpeta. Es igual en los cuatro idiomas. Los datos estan en la rama indice-datos-IDIOMA, fijados en datos.txt: commit, sha256 y partes.
set -eu
L=$1; V=2026-12; D=publico/v/$V/$L
{ read -r COMMIT; read -r SHA; read -r PARTES; } < datos.txt
if [ ! -f "$D/meta.json" ]; then
  if [ ! -f datos.tar ]; then
    for p in $PARTES; do curl -fsSL --retry 3 "https://raw.githubusercontent.com/pedromanuelgsa-cell/veriquaes-buscador/$COMMIT/parte-$p"; done > datos.parcial
    mv datos.parcial datos.tar
  fi
  echo "$SHA  datos.tar" | sha256sum -c -
  mkdir -p "publico/v/$V"; tar -xf datos.tar -C "publico/v/$V"; rm datos.tar
fi
cp _headers publico/_headers
cp fuentes.html "$D/fuentes.html"
echo "archivos: $(find publico -type f | wc -l) (tope gratis 20000)"
