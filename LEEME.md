# VeriQuaes Buscador (SearXNG)

Archivos para levantar el buscador propio de VeriQuaes en Render (plan gratis, sin tarjeta).

- `Dockerfile`: toma SearXNG (versión fija) y le pone la marca VeriQuaes.
- `settings.yml`: configuración (nombre, español, tema oscuro, sin estadísticas, motores elegidos).
- `veriquaes.css`: colores oscuro y dorado + estilos de "Tu algoritmo" y la etiqueta de verdad.
- `vq-verdad.js`: **Tu algoritmo** (perillas para ordenar los resultados) y **Etiqueta de verdad**
  (rastreadores externos, tipo de sitio, dueño, fecha, aviso de enlaces publicitarios, "¿Por qué acá?").
  Funciona 100 % en el navegador de cada persona: los ajustes se guardan en su `localStorage`
  y no se envían a ningún lado. Si este archivo fallara, la búsqueda sigue funcionando igual.
- `vq-ia.js`: recuadro **Respuesta IA VQ** arriba de los resultados. Solo se activa si la persona lo toca (o si eligió
  "Responder sola en cada búsqueda"). Abre `https://veriquaes.com/ia-vq/caja.html` en un recuadro y le pasa la búsqueda y los
  primeros resultados por mensaje interno (no por la dirección). La IA corre en el equipo de la persona (WebGPU), con el modelo
  descargado una sola vez para el sitio y el buscador. Necesita que el sitio con IA VQ ya esté publicado en veriquaes.com.
- `vq-respaldo.js`: si no hay resultados web, alrededor de un segundo después sigue en Brave Search, con un aviso y un botón
  "Quedarme". Ahí Brave ve la búsqueda y la IP. Corre solo en el navegador.
- `vq-indice.js`: antes de seguir a Brave, prueba con el **índice propio** (indice.veriquaes.com), en español, inglés, portugués, francés y alemán. Si está apagado, falla o
  tarda más de 3 segundos, todo sigue como siempre. Para sacarlo del todo: `ACTIVO = false`.
- `indice/`, `wrangler.jsonc`, `package.json`: el índice, que publica **Cloudflare** (Render no los usa). `indice/preparar.sh` baja los datos de
  la rama `indice-datos`. Se enciende con la variable `ACTIVO = si` del Worker y se apaga con `no`. Los navegadores guardan
  esos archivos 30 días: al cambiar algo de `indice/codigo/` o las respuestas, subir el número de carpeta (hoy `c2`) en `CAPA` (comun.js) y en `CODIGO` (vq-indice.js);
  al cambiar los datos grandes, la versión (`V` en preparar.sh y `VERSION` en worker.js).
- `idiomas/en`, `pt`, `fr`, `de`: el índice en los otros idiomas. Cada uno se publica en su propio Worker (`veriquaes-indice-en`, etc.) porque
  Cloudflare gratis admite 20.000 archivos por Worker. Atienden solo `indice.veriquaes.com/v/2026-12/XX/*`; el resto sigue en `veriquaes-buscador`.
  Los datos están en las ramas `indice-datos-XX`, fijados por commit y sha256 en `datos.txt`. Si uno falta o falla, sus búsquedas siguen en Brave.
  Se busca en un solo idioma por vez: el que delatan las palabras o, si no, el de la persona. `ACTIVO = no` apaga todos.
- `indice/respuestas.tar.gz` + `indice/codigo/comun.js`: respuestas para lo que más se busca (guías propias, sitios elegidos a mano, recetas de
  Wikilibros, significados de Wikcionario, capitales). Van antes que el índice. Lo de clima, precios, noticias y deportes sigue en Brave.
- `vq-datos.txt`: rastreadores y categoría de ~14.000 sitios.
  Fuente: WhoTracks.me (Ghostery), datos de 2026-11, licencia CC BY 4.0 (https://whotracks.me).
  Para actualizar: bajar `sites.csv` (global) y `site_categories.csv` del mes nuevo y regenerar con `build_datos.py`.
- `logo-vq.svg`, `favicon.svg`: logo VQ dorado.

## Variables de entorno en Render
- `SEARXNG_SECRET`: una clave larga al azar.
- `SEARXNG_BASE_URL`: `https://buscar.veriquaes.com/`

## Notas
- Para no trabarse con mucho tráfico: motores de respaldo (Yahoo además de Bing, DuckDuckGo, Brave, Qwant; sin Google), tiempo máximo
  por motor 2,5 s (5 s tope) y 16 búsquedas a la vez (`GRANIAN_BLOCKING_THREADS`). Si un motor bloquea al servidor, SearXNG lo pausa solo.
- Plan gratis de Render: se duerme tras 15 min sin visitas; un ping de cron-job.org cada 10 min lo evita.
- SearXNG no guarda búsquedas ni registros de usuarios. Licencia AGPL-3.0: se mantiene el "Powered by SearXNG" del pie.
- Probado: arranca usando ~96 MB de RAM (Render gratis da 512 MB). Las perillas no agregan carga al servidor.

## Licencia y seguridad
- **Licencia: GNU AGPL-3.0** (ver `LICENSE`). El buscador se construye sobre SearXNG (AGPL-3.0) y se ofrece como servicio en red,
  por lo que el código fuente de esta instancia, incluidos nuestros cambios, es público y queda bajo la misma licencia.
- Datos de rastreadores (`vq-datos.txt`): WhoTracks.me (Ghostery), CC BY 4.0, con la atribución indicada arriba.
- Reportar vulnerabilidades: ver [`SECURITY.md`](SECURITY.md) (contacto@veriquaes.com).
