// Muestra los resultados propios dentro del buscador. La cuenta se hace acá, en el navegador: al índice solo se le piden archivos numerados.
import { decidir } from './buscar.js';
const T = {
  es: { of: 'Sitio oficial', prop: 'Resultados propios de VeriQuaes', brave: 'Buscar en Brave Search', av: 'Si seguís, Brave ve tu búsqueda y tu IP.', mas: 'Ver más', src: 'Fuentes y licencias' },
  en: { of: 'Official site', prop: 'VeriQuaes own results', brave: 'Search on Brave Search', av: 'If you continue, Brave sees your search and your IP.', mas: 'Show more', src: 'Sources and licenses' },
  fr: { of: 'Site officiel', prop: 'Résultats propres de VeriQuaes', brave: 'Chercher sur Brave Search', av: 'Si vous continuez, Brave voit votre recherche et votre IP.', mas: 'Voir plus', src: 'Sources et licences' }
};
const CSS = `.vqp{margin:0 0 1.5rem}.vqp-c{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;margin:0 0 10px;font-size:14px;opacity:.9}.vqp-c b{color:#e0b04a}
.vqp ol{list-style:none;margin:0;padding:0}.vqp li{padding:12px 0;border-top:1px solid rgba(214,178,94,.2);overflow-wrap:anywhere}.vqp li.of{border:1px solid rgba(214,178,94,.7);border-radius:10px;padding:12px 16px;margin-bottom:10px}
.vqp li>a{font-size:18px;font-weight:600}.vqp small{display:block;opacity:.75;font-size:13px}.vqp p{margin:4px 0;line-height:1.5}
@media (max-width:50em){.vqp{padding:12px 10px 0}}.vqp button{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(214,178,94,.6);background:none;color:inherit;font:inherit;cursor:pointer}`;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e };
const enlace = (u, x) => { const a = el('a', '', x); if (/^https?:\/\//.test(u)) a.href = u; a.rel = 'noopener noreferrer'; return a };
const fuente = u => { const h = new URL(u).hostname; return /wikipedia\.org$/.test(h) ? 'Wikipedia · CC BY-SA 4.0' : /wikivoyage\.org$/.test(h) ? 'Wikiviajes · CC BY-SA 4.0' : h };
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
  const r = await decidir(q, persona(), traer, { idiomas, rapido: true });
  if (!r.alcanza || senal.aborted) return false;
  const donde = document.getElementById('urls') || document.getElementById('results');
  if (!donde) return false;
  const t = T[lengua || (navigator.language || 'es').slice(0, 2).toLowerCase()] || T.en, caja = el('section', 'vqp'), lista = el('ol'), cab = el('div', 'vqp-c');
  caja.setAttribute('aria-label', t.prop);
  const br = enlace('https://search.brave.com/search?q=' + encodeURIComponent(q), t.brave); br.title = t.av;
  cab.append(el('b', '', t.prop), br, enlace(base + 'fuentes.html', t.src));
  const pinta = () => {
    lista.replaceChildren();
    if (r.sitio) { const i = el('li', 'of'); i.append(el('small', '', t.of), enlace(r.sitio.u, r.sitio.t), el('small', '', r.sitio.u)); lista.append(i) }
    for (const z of r.res) { const i = el('li'); i.append(enlace(z.u, z.t), el('small', '', fuente(z.u)), el('p', '', z.x + (z.x.length >= 215 ? '…' : ''))); lista.append(i) }
  };
  pinta();
  const st = el('style'); st.textContent = CSS; caja.append(st, cab, lista);
  donde.querySelectorAll('.dialog-error-block,.dialog-error').forEach(e => { e.hidden = true; e.style.display = 'none' });
  // En pantallas angostas SearXNG pone la ficha lateral arriba: lo nuestro va antes.
  const lado = document.getElementById('sidebar');
  if (lado && matchMedia('(max-width: 79.75em)').matches) lado.before(caja); else donde.prepend(caja);
  // El resto llega después de mostrar el primero: cinco, o tres con datos limitados. Hasta diez si se pide.
  const sigue = n => r.completar(n).then(pinta).catch(() => {});
  const b = el('button', '', t.mas); b.type = 'button'; b.onclick = () => { b.remove(); sigue(10) }; sigue(poco ? 3 : 5).then(() => caja.append(b));
  return true;
}
