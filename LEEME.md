# VeriQuaes Buscador (SearXNG)

Archivos para levantar el buscador propio de VeriQuaes en Render (plan gratis, sin tarjeta).

- `Dockerfile`: toma la imagen oficial de SearXNG y le pone la marca VeriQuaes.
- `settings.yml`: configuración (nombre, español, tema oscuro, sin estadísticas, motores elegidos).
- `veriquaes.css`: colores oscuro y dorado.
- `logo-vq.svg`, `favicon.svg`: logo VQ dorado.

## Variables de entorno en Render
- `SEARXNG_SECRET`: una clave larga al azar (la genera Claude).
- `SEARXNG_BASE_URL`: `https://buscar.veriquaes.com/`

## Dominio
En Namecheap > Advanced DNS: registro CNAME, Host `buscar`, Value `<tu-servicio>.onrender.com`.

## Notas
- Plan gratis de Render: se duerme tras 15 min sin visitas (la primera búsqueda tarda ~1 min). Se evita con un "ping" gratis cada 10 min (cron-job.org).
- SearXNG no guarda búsquedas ni registros de usuarios. Licencia AGPL-3.0: se mantiene el "Powered by SearXNG" del pie.
- Probado: la imagen se construye y arranca usando ~85 MB de RAM (Render gratis da 512 MB).
