# VeriQuaes - buscador propio basado en SearXNG (AGPL-3.0)
FROM docker.io/searxng/searxng:latest

# Configuracion propia
COPY settings.yml /etc/searxng/settings.yml

# Marca y colores VeriQuaes
COPY veriquaes.css /tmp/veriquaes.css
COPY logo-vq.svg /tmp/logo-vq.svg
COPY favicon.svg /tmp/favicon.svg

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
    for f in $ST/sxng-ltr.min.css $ST/sxng-rtl.min.css; do cat /tmp/veriquaes.css >> $f; done; \
    rm -f $ST/sxng-ltr.min.css.gz $ST/sxng-ltr.min.css.br $ST/sxng-rtl.min.css.gz $ST/sxng-rtl.min.css.br \
          $ST/img/searxng.svg.gz $ST/img/searxng.svg.br $ST/img/favicon.svg.gz $ST/img/favicon.svg.br; \
    chown -R 977:977 /etc/searxng

# Escuchar en IPv4 (algunos hostings no tienen IPv6 interno). Puerto 8080.
ENV GRANIAN_HOST=0.0.0.0 \
    GRANIAN_PORT=8080
EXPOSE 8080
