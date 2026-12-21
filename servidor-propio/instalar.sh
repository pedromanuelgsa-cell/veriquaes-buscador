#!/usr/bin/env bash
# VeriQuaes - instalador del buscador en un servidor Ubuntu/Debian nuevo.
# Uso:  curl -fsSL https://raw.githubusercontent.com/pedromanuelgsa-cell/veriquaes-buscador/main/servidor-propio/instalar.sh | sudo bash
set -euo pipefail
DOMINIO="${DOMINIO:-buscar.veriquaes.com}"
DIR=/opt/veriquaes-buscador

[ "$(id -u)" = 0 ] || { echo "Ejecutar como root (sudo)."; exit 1; }
export DEBIAN_FRONTEND=noninteractive

echo ">> 1/5 Actualizando e instalando Docker..."
apt-get update -y
apt-get install -y ca-certificates curl git ufw unattended-upgrades
if ! command -v docker >/dev/null; then curl -fsSL https://get.docker.com | sh; fi

echo ">> 2/5 Firewall (solo SSH, web y HTTPS)..."
ufw allow OpenSSH >/dev/null
ufw allow 80/tcp >/dev/null
ufw allow 443 >/dev/null
ufw --force enable >/dev/null

echo ">> 3/5 Bajando el buscador desde GitHub..."
if [ -d "$DIR/.git" ]; then git -C "$DIR" pull --ff-only; else git clone --depth 1 https://github.com/pedromanuelgsa-cell/veriquaes-buscador "$DIR"; fi
cd "$DIR/servidor-propio"

echo ">> 4/5 Configuracion..."
if [ ! -f .env ]; then
  printf 'DOMINIO=%s\nSEARXNG_SECRET=%s\n' "$DOMINIO" "$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')" > .env
  chmod 600 .env
fi

echo ">> 5/5 Construyendo y arrancando (tarda unos minutos)..."
docker compose up -d --build

IP=$(curl -fsS https://api.ipify.org || echo "?")
echo
echo "LISTO. La IP de este servidor es: $IP"
echo "Siguiente paso: apuntar $DOMINIO a esa IP (registro A). El HTTPS se activa solo."
echo "Prueba rapida sin dominio:  curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: $DOMINIO' http://localhost/"
