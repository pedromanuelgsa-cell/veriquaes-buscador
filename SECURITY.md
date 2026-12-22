# Política de seguridad / Security policy

## Reportar una vulnerabilidad / Reporting a vulnerability

**Español.** Si encontraste una falla de seguridad en el buscador de VeriQuaes
(`buscar.veriquaes.com`) o en este repositorio, avisanos en privado antes de
publicarla.

- Escribinos a **contacto@veriquaes.com** con el asunto `[SEGURIDAD]`.
- También podés usar los *avisos de seguridad privados* de GitHub:
  pestaña **Security → Report a vulnerability** de este repositorio.
- Incluí: qué encontraste, cómo reproducirlo y qué impacto creés que tiene.
  No hace falta que sea perfecto: un reporte parcial también sirve.

**English.** If you found a security issue in the VeriQuaes search engine
(`buscar.veriquaes.com`) or in this repository, please tell us privately before
disclosing it publicly.

- Email **contacto@veriquaes.com** with the subject `[SECURITY]`.
- Or use GitHub private vulnerability reporting: **Security → Report a
  vulnerability** on this repository.
- Please include what you found, how to reproduce it and the impact you see.

## Qué podés esperar / What to expect

- Confirmamos la recepción en un máximo de **7 días**.
  We acknowledge your report within **7 days**.
- Te contamos si lo consideramos una vulnerabilidad y cómo seguimos, y
  buscamos corregirlo lo antes posible. Es un proyecto chico: damos plazos
  realistas, no promesas vacías.
  We tell you whether we treat it as a vulnerability and how we proceed.
- Pedimos **divulgación coordinada**: te pedimos esperar a que haya una
  corrección, o 90 días como máximo, antes de publicar los detalles.
  We ask for coordinated disclosure: please wait for a fix, or up to 90 days,
  before publishing details.
- Con tu permiso, te damos crédito público por el hallazgo.
  With your permission we credit you publicly.

## Alcance / Scope

En alcance / In scope:

- Los archivos de este repositorio (`Dockerfile`, `settings.yml`, `vq-*.js`,
  `veriquaes.css`, `servidor-propio/`).
- La instancia `buscar.veriquaes.com` y el sitio `veriquaes.com`.

Fuera de alcance / Out of scope:

- Fallas del propio SearXNG: reportalas al proyecto original
  (https://github.com/searxng/searxng/security). Si afecta a nuestra
  instancia, avisanos igual.
  Bugs in upstream SearXNG itself: report them upstream, and tell us too if
  they affect our instance.
- Denegación de servicio por volumen, ingeniería social, ataques físicos y
  pruebas automáticas masivas contra la instancia pública.
  Volumetric denial of service, social engineering, physical attacks and
  heavy automated scanning of the public instance.

## Principio / Principle

VeriQuaes no guarda búsquedas ni perfiles de usuarios. Si tu reporte muestra que
algo de esto no se cumple, es **prioridad máxima** para nosotros.
VeriQuaes does not store searches or user profiles. If you find that this is
not true, it is our top priority.

No iniciaremos acciones legales contra quien investigue de buena fe, respete
estas reglas y no acceda a datos de otras personas.
We will not take legal action against good-faith research that follows these
rules and does not access other people's data.
