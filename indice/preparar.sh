#!/bin/sh
# Lo corre Cloudflare antes de publicar (wrangler.jsonc). Baja los datos del índice y suma el código. No necesita ninguna clave.
set -eu
V=2026-12
# rama indice-datos, fijada por su commit
URL=https://raw.githubusercontent.com/pedromanuelgsa-cell/veriquaes-buscador/de313debd1b8845b9e61d2fc1fd57c2b75e52f48
PARTES="00 01 02 03 04 05 06 07 08"
SHA=6baba1edd440afbc5d01993085ee96ae5c9a28471d9a58815b63decc57e898bd
cd "$(dirname "$0")"
D=publico/v/$V
if [ ! -f "$D/es/meta.json" ]; then
  if [ ! -f datos.tar ]; then
    for p in $PARTES; do curl -fsSL --retry 3 "$URL/parte-$p"; done > datos.parcial
    mv datos.parcial datos.tar
  fi
  echo "$SHA  datos.tar" | sha256sum -c -
  mkdir -p "$D"; tar -xf datos.tar -C "$D"; rm datos.tar
fi
cp codigo/_headers publico/_headers
cp codigo/vq.js codigo/buscar.js codigo/comun.js codigo/fuentes.html codigo/prueba.html "$D/"
# respuestas preparadas (guías, sitios, recetas, diccionario) y el código, en su propia carpeta: cambia de nombre cuando cambia algo
C=$(sed -n "s/^export const CAPA = '\([a-z0-9]*\)'.*/\1/p" codigo/comun.js); test -n "$C"
rm -rf "$D/$C"; mkdir "$D/$C"; tar -xzf respuestas.tar.gz -C "$D/$C"
cp codigo/vq.js codigo/buscar.js codigo/comun.js codigo/fuentes.html "$D/$C/"
echo "archivos: $(find publico -type f | wc -l) (tope gratis 20000)"
