// Muestra los resultados propios dentro del buscador. La cuenta se hace acá, en el navegador: al índice solo se le piden archivos numerados.
import { decidir } from './buscar.js';
import { comun, CAPA } from './comun.js';
const T = {
  es: { of: 'Sitio oficial', prop: 'Resultados propios de VeriQuaes', brave: 'Buscar en Brave Search', av: 'Si seguís, Brave ve tu búsqueda y tu IP.', mas: 'Ver más', src: 'Fuentes y licencias', her: 'Herramienta de VeriQuaes', gui: 'Guía de VeriQuaes, escrita con ayuda de IA', ver: 'Leer la guía completa', seg: 'Para seguir', rec: 'Recetas', sig: 'Significado', sin: 'Sinónimos', cap: 'Capital de ', ojo: 'Tené en cuenta: ', otros: 'Más resultados en Brave Search' },
  en: { of: 'Official site', prop: 'VeriQuaes own results', brave: 'Search on Brave Search', av: 'If you continue, Brave sees your search and your IP.', mas: 'Show more', src: 'Sources and licenses', her: 'VeriQuaes tool', gui: 'VeriQuaes guide, written with the help of AI (in Spanish)', ver: 'Read the full guide', seg: 'Read more', rec: 'Recipes', sig: 'Meaning', sin: 'Synonyms', cap: 'Capital of ', ojo: 'Keep in mind: ', otros: 'More results on Brave Search' },
  fr: { of: 'Site officiel', prop: 'Résultats propres de VeriQuaes', brave: 'Chercher sur Brave Search', av: 'Si vous continuez, Brave voit votre recherche et votre IP.', mas: 'Voir plus', src: 'Sources et licences', her: 'Outil VeriQuaes', gui: 'Guide VeriQuaes, écrit avec l’aide de l’IA (en espagnol)', ver: 'Lire le guide complet', seg: 'Pour aller plus loin', rec: 'Recettes', sig: 'Signification', sin: 'Synonymes', cap: 'Capitale : ', ojo: 'À savoir : ', otros: 'Plus de résultats sur Brave Search' }
};
const CSS = `.vqp{margin:0 0 1.5rem}.vqp-c{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;margin:0 0 10px;font-size:14px;opacity:.9}.vqp-c b{color:#e0b04a}
.vqp ol{list-style:none;margin:0;padding:0}.vqp li{padding:12px 0;border-top:1px solid rgba(214,178,94,.2);overflow-wrap:anywhere}.vqp li.of{border:1px solid rgba(214,178,94,.7);border-radius:10px;padding:12px 16px;margin-bottom:10px}
.vqp li>a{font-size:18px;font-weight:600}.vqp li ol,.vqp li ul{margin:8px 0;padding-left:1.3em}.vqp li ol{list-style:decimal}.vqp li ul{list-style:disc}.vqp li li{padding:0 0 6px;border:0;line-height:1.5}.vqp h3{font-size:15px;margin:18px 0 0;opacity:.85}.vqp small{display:block;opacity:.75;font-size:13px}.vqp p{margin:4px 0;line-height:1.5}
@media (max-width:50em){.vqp{padding:12px 10px 0}}.vqp button{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(214,178,94,.6);background:none;color:inherit;font:inherit;cursor:pointer}`;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e };
const enlace = (u, x) => { const a = el('a', '', x); if (/^https?:\/\//.test(u)) a.href = u; a.rel = 'noopener noreferrer'; return a };
const fuente = u => { const h = new URL(u).hostname; return /wikipedia\.org$/.test(h) ? 'Wikipedia · CC BY-SA 4.0' : /wikivoyage\.org$/.test(h) ? 'Wikiviajes · CC BY-SA 4.0' : h };
const wik = w => 'https://es.wiktionary.org/wiki/' + encodeURIComponent(w.replace(/ /g, '_'));
/** Dibuja una respuesta preparada (comun.js) en la lista. */
function preparada(c, t, base, lista) {
  const ficha = (cl, chico, ...x) => { const i = el('li', cl); if (chico) i.append(el('small', '', chico)); i.append(...x); lista.append(i); return i };
  if (c.tipo === 'sitio') for (const [n, u, x] of c.sitios) {
    const propia = new URL(u).hostname === 'veriquaes.com';
    ficha('of', propia ? t.her : c.sitios.length > 1 ? '' : t.of, enlace(u, n), el('small', '', u), el('p', '', x));
  }
  if (c.tipo === 'guia') {
    const pagina = base + CAPA + '/guia/' + c.id, ol = el('ol'); for (const p of c.pasos) ol.append(el('li', '', p));
    const i = ficha('of', t.gui, enlace(pagina, c.t), el('p', '', c.x), ol); if (c.ojo) i.append(el('p', '', t.ojo + c.ojo)); i.append(enlace(pagina, t.ver));
    if (c.links.length) { lista.append(el('h3', '', t.seg)); for (const [n, u] of c.links) ficha('', '', enlace(u, n), el('small', '', new URL(u).hostname)) }
  }
  if (c.tipo === 'receta') for (const [n, u, tm, cm, ing] of c.recetas) ficha('', '', enlace(u, n), el('small', '', ['Wikilibros · CC BY-SA 4.0', tm, cm && cm + ' pers.'].filter(Boolean).join(' · ')), el('p', '', ing + (ing.length >= 228 ? '…' : '')));
  if (c.tipo === 'palabra') for (const [w, d, s] of c.voces.slice(0, 3)) {
    const i = ficha('of', c.sinonimos ? t.sin : t.sig, enlace(wik(w), w));
    if (!c.sinonimos) { const ol = el('ol'); for (const [cl, x] of d) ol.append(el('li', '', '(' + cl + ') ' + x)); i.append(ol) }
    if (s.length) i.append(el('p', '', (c.sinonimos ? '' : t.sin + ': ') + s.join(', ')));
    i.append(el('small', '', 'Wikcionario · CC BY-SA 4.0'));
  }
  if (c.tipo === 'capital') ficha('of', t.cap + c.pais, enlace(c.u, c.t), el('small', '', fuente(c.u)), el('p', '', c.x + '…'));
}
function persona() { // idioma de la persona: el del navegador, o español si vive en un lugar donde se habla
  const z = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if ((navigator.languages || []).some(l => /^es\b/i.test(l))) return 'es';
  if (/^America\/(Argentina|Buenos_Aires|Montevideo|Santiago|Asuncion|La_Paz|Lima|Bogota|Caracas|Guayaquil|Mexico_City|Monterrey|Tijuana|Costa_Rica|Panama|Guatemala|El_Salvador|Tegucigalpa|Managua|Havana|Santo_Domingo)|^Europe\/Madrid|^Atlantic\/Canary/.test(z)) return 'es';
  return (navigator.language || 'es').slice(0, 2).toLowerCase();
}
export async function iniciar({ q, base, idiomas, senal, poco, lengua }) {
  const baja = async f => {
    const r = await fetch(base + f, { credentials: 'omit', signal: senal });
    if (!r.ok) throw Error(f);
    return f.endsWith('.gz') ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json() : r.json();
  };
  // el tamaño del índice se pide de entrada, mientras se busca el sitio oficial: una ida y vuelta menos
  const ya = {}; for (const l of idiomas) { ya[l + '/meta.json'] = baja(l + '/meta.json'); ya[l + '/meta.json'].catch(() => {}) }
  const traer = f => ya[f] || baja(f);
  const r = await decidir(q, persona(), traer, { idiomas, rapido: true, comun });
  if (!r.alcanza || senal.aborted) return false;
  const donde = document.getElementById('urls') || document.getElementById('results');
  if (!donde) return false;
  const t = T[lengua || (navigator.language || 'es').slice(0, 2).toLowerCase()] || T.en, caja = el('section', 'vqp'), lista = el('ol'), cab = el('div', 'vqp-c');
  caja.setAttribute('aria-label', t.prop);
  const br = enlace('https://search.brave.com/search?q=' + encodeURIComponent(q), t.brave); br.title = t.av;
  cab.append(el('b', '', t.prop), br, enlace(base + CAPA + '/fuentes.html', t.src));
  const pinta = () => {
    lista.replaceChildren();
    if (r.comun) preparada(r.comun, t, base, lista);
    if (r.sitio) { const i = el('li', 'of'); i.append(el('small', '', t.of), enlace(r.sitio.u, r.sitio.t), el('small', '', r.sitio.u)); lista.append(i) }
    for (const z of r.res) { const i = el('li'); i.append(enlace(z.u, z.t), el('small', '', fuente(z.u)), el('p', '', z.x + (z.x.length >= 215 ? '…' : ''))); lista.append(i) }
  };
  pinta();
  const st = el('style'); st.textContent = CSS; caja.append(st, cab, lista);
  donde.querySelectorAll('.dialog-error-block,.dialog-error').forEach(e => { e.hidden = true; e.style.display = 'none' });
  // En pantallas angostas SearXNG pone la ficha lateral arriba: lo nuestro va antes.
  const lado = document.getElementById('sidebar');
  if (lado && matchMedia('(max-width: 79.75em)').matches) lado.before(caja); else donde.prepend(caja);
  if (r.comun) { const m = enlace(br.href, t.otros); m.title = t.av; caja.append(m, el('small', '', t.av)); return true }
  // El resto llega después de mostrar el primero: cinco, o tres con datos limitados. Hasta diez si se pide.
  const sigue = n => r.completar(n).then(pinta).catch(() => {});
  const b = el('button', '', t.mas); b.type = 'button'; b.onclick = () => { b.remove(); sigue(10) }; sigue(poco ? 3 : 5).then(() => caja.append(b));
  return true;
}
