"""VeriQuaes: privacidad en los registros.

Se carga solo al arrancar Python (archivo .pth) y limpia CADA linea que SearXNG
escribe en sus registros antes de que salga. Asi ningun registro contiene el texto
buscado, ni direcciones IP. Se conserva el nombre del motor y el tipo de error.
"""
import logging
import re

_URL_QUERY = re.compile(r"(?<=\S)\?[^\s\"'<>)\]]+")
_PARAM = re.compile(r"(?i)([?&;,\s{(]['\"]?(?:q|query|keyword|keywords|text|search)['\"]?\s*[=:]\s*)(?:'[^']*'|\"[^\"]*\"|[^&\s'\"}),]+)")
_IPV4 = re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b")
_IPV6 = re.compile(r"(?i)\b(?:[0-9a-f]{1,4}:){3,7}[0-9a-f]{1,4}\b|(?<![0-9a-z:])[0-9a-f:]*::[0-9a-f:]*(?![0-9a-z:])")


def limpiar(texto):
    texto = _URL_QUERY.sub("?[oculto]", texto)
    texto = _PARAM.sub(lambda m: m.group(1) + "[oculto]", texto)
    texto = _IPV6.sub("[ip]", texto)
    texto = _IPV4.sub("[ip]", texto)
    return texto


if not getattr(logging.Formatter, "_vq_limpio", False):
    _format = logging.Formatter.format

    _aviso = []

    def _format_limpio(self, record):
        if not _aviso and record.name.startswith("searx"):
            _aviso.append(1)
            import sys
            sys.stderr.write("VeriQuaes: filtro de privacidad de registros ACTIVO (sin textos buscados ni IP)\n")
            sys.stderr.flush()
        try:
            return limpiar(_format(self, record))
        except Exception:
            return "[registro omitido por privacidad]"

    logging.Formatter.format = _format_limpio
    logging.Formatter._vq_limpio = True
