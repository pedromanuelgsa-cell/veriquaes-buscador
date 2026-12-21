# Buscador VeriQuaes en servidor propio (VPS)

Instalación con un solo comando en un Ubuntu 22.04/24.04 nuevo (1 GB de RAM alcanza):

    curl -fsSL https://raw.githubusercontent.com/pedromanuelgsa-cell/veriquaes-buscador/main/servidor-propio/instalar.sh | sudo bash

Instala Docker, firewall y actualizaciones de seguridad, construye SearXNG con los archivos de este repo y
levanta Caddy, que consigue el certificado HTTPS solo cuando `buscar.veriquaes.com` apunte a la IP del servidor
(registro A en Cloudflare, nube gris / "DNS only").

Actualizar luego: `cd /opt/veriquaes-buscador && git pull && cd servidor-propio && docker compose up -d --build`
Ver estado: `docker ps` · Logs: `docker logs vq-searxng`. Caddy no guarda registros de visitas.
