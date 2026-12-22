# VeriQuaes - buscador propio basado en SearXNG (AGPL-3.0)
# Version fija de SearXNG: asi un cambio de ellos no rompe el buscador.
# Para actualizar mas adelante: cambiar la fecha por una mas nueva.
FROM docker.io/searxng/searxng:2026.12.12-24d2ed53d

# Configuracion propia
COPY settings.yml /etc/searxng/settings.yml

# Marca y colores VeriQuaes
COPY veriquaes.css /tmp/veriquaes.css
COPY logo-vq.svg /tmp/logo-vq.svg
COPY favicon.svg /tmp/favicon.svg

# Tu algoritmo + Etiqueta de verdad (funciona en el navegador de cada persona)
COPY vq-verdad.js vq-datos.txt /tmp/

# Respuesta IA VQ: recuadro opcional; la IA corre en el equipo de cada persona (desde veriquaes.com)
COPY vq-ia.js /tmp/

# Respaldo: si una busqueda vuelve vacia (motores caidos), sigue sola en Brave Search
COPY vq-respaldo.js /tmp/

# Resultados propios: consulta el indice en indice.veriquaes.com desde el navegador
COPY vq-indice.js /tmp/

# Privacidad en los registros: limpia textos buscados e IPs de cada linea de log.
# SearXNG corre en su propio entorno (.venv), asi que se instala en todos los site-packages.
COPY vq_logfilter.py /tmp/vq_logfilter.py
RUN set -eux; \
    for d in $(find /usr /opt -type d -name site-packages 2>/dev/null); do \
      cp /tmp/vq_logfilter.py "$d/vq_logfilter.py"; \
      echo "import vq_logfilter" > "$d/vq_logfilter.pth"; \
    done; \
    ls /usr/local/searxng/.venv/lib/python*/site-packages/vq_logfilter.pth

# El <style> tapa el cartel de "no hay resultados" mientras se consulta el indice; si los scripts fallan, aparece solo a los 6 segundos.
RUN set -eux; \
    S=/usr/local/searxng/searx; \
    T=$S/templates/simple; \
    ST=$S/static/themes/simple; \
    sed -i 's|<h1>SearXNG</h1>|<h1>VERIQUAES</h1>|' $T/index.html; \
    sed -i 's|<span hidden>SearXNG</span>|<span hidden>VeriQuaes</span>|' $T/search.html; \
    sed -i 's|alt="SearXNG"|alt="VeriQuaes"|' $T/page_with_header.html; \
    sed -i 's|content="SearXNG — a privacy-respecting, open metasearch engine"|content="VeriQuaes: buscador privado. No te rastreamos. No te manipulamos."|' $T/base.html; \
    cp /tmp/logo-vq.svg $T/searxng-wordmark.min.svg; \
    cp /tmp/logo-vq.svg $ST/img/searxng.svg; \
    cp /tmp/favicon.svg $ST/img/favicon.svg; \
    sed -i 's|</head>|  <style>#urls .dialog-error-block{animation:vq-cartel 0s 6s both}.vq-listo #urls .dialog-error-block{animation:none}@keyframes vq-cartel{from{visibility:hidden}to{visibility:visible}}</style>\n  <script defer src="{{ url_for('"'"'static'"'"', filename='"'"'vq-verdad.js'"'"') }}?v=20261222c"></script>\n  <script defer src="{{ url_for('"'"'static'"'"', filename='"'"'vq-ia.js'"'"') }}?v=20261222c"></script>\n  <script defer src="{{ url_for('"'"'static'"'"', filename='"'"'vq-indice.js'"'"') }}?v=20261222c"></script>\n  <script defer src="{{ url_for('"'"'static'"'"', filename='"'"'vq-respaldo.js'"'"') }}?v=20261222c"></script>\n</head>|' $T/base.html; \
    cp /tmp/vq-verdad.js /tmp/vq-datos.txt /tmp/vq-ia.js /tmp/vq-indice.js /tmp/vq-respaldo.js $ST/; \
    gzip -9 -k -f $ST/vq-verdad.js; gzip -9 -k -f $ST/vq-ia.js; gzip -9 -k -f $ST/vq-indice.js; gzip -9 -k -f $ST/vq-respaldo.js; gzip -9 -k -f $ST/vq-datos.txt; \
    for f in $ST/sxng-ltr.min.css $ST/sxng-rtl.min.css; do cat /tmp/veriquaes.css >> $f; done; \
    rm -f $ST/sxng-ltr.min.css.gz $ST/sxng-ltr.min.css.br $ST/sxng-rtl.min.css.gz $ST/sxng-rtl.min.css.br \
          $ST/img/searxng.svg.gz $ST/img/searxng.svg.br $ST/img/favicon.svg.gz $ST/img/favicon.svg.br; \
    chown -R 977:977 /etc/searxng

# Al cambiar un vq-*.js: cambiar tambien ?v= arriba, para que nadie use la copia vieja guardada en su navegador.

# Escuchar en IPv4 (algunos hostings no tienen IPv6 interno). Puerto 8080.
# Mas busquedas a la vez sin trabarse (por defecto atiende solo 4 al mismo tiempo).
ENV GRANIAN_HOST=0.0.0.0 \
    GRANIAN_PORT=8080 \
    GRANIAN_BLOCKING_THREADS=16
EXPOSE 8080
