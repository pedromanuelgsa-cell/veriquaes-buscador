// Respuestas para lo que más se busca: sitios y herramientas elegidos a mano, guías propias, recetas, significados y capitales.
// Funciona igual que el índice: la búsqueda se convierte acá en un número de archivo; el servidor nunca la recibe.
import { norm, raiz, fnv } from './buscar.js';
export const CAPA = 'c1', PARTES_G = 64, PARTES_W = 256;   // si cambian los datos, subir CAPA: los navegadores guardan los archivos 30 días
const RELLENO = new Set('a al de del el la las lo los un una unos unas en por con para mi mis tu tus su sus me te se es son y o'.split(' '));
const texto = s => norm(s.replace(/ñ/gi, 'ñ').normalize('NFC')).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export const compacta = s => norm(s).replace(/[^\p{L}\p{N}]/gu, '');
const cambia = [[/\bpor ?que\b/g, 'porque'], [/\bon ?line\b|\ben linea\b|\bpor la web\b|\ben la web\b/g, 'internet'], [/\b(computadora|computador|ordenador|compu|notebook|laptop)\b/g, 'pc'],
  [/\b(pantallazo|screenshot)\b/g, 'captura pantalla'], [/\b(movil|telefono)\b/g, 'celular'], [/\bplata\b/g, 'dinero'], [/\b(curriculo|curriculum vitae|cv)\b/g, 'curriculum'], [/\bpassword\b/g, 'contrasena']];
/** Clave de una frase: sin acentos ni palabras de relleno y sin importar el orden. */
export function clave(q) {
  let s = texto(q); for (const [a, b] of cambia) s = s.replace(a, b);
  if (/\bdinero\b/.test(s)) s = s.replace(/\b(generar|genero|hacer|hago|conseguir|obtener|gano|gana)\b/g, 'ganar');
  return s.split(' ').filter(w => w && !RELLENO.has(w)).map(w => raiz(w, 'es')).sort().join(' ');
}
export const claveSitio = q => 's:' + compacta(norm(q).replace(/\b(iniciar sesion|inicio de sesion|ingresar|entrar|sitio oficial|pagina oficial|pagina web|sitio web|login|log in)\b/g, ' ').trim() || q);
export const clavePlato = s => 'r:' + texto(s).split(' ').filter(w => w && !/^(de|del|la|el|los|las|un|una|unos|unas|al|a|con|en|y)$/.test(w)).map(w => raiz(w, 'es')).join(' ');
export const claveCapital = s => 'k:' + texto(s).replace(/^(la|el|los|las) /, '');
export const archivoG = k => `${CAPA}/g/${fnv(k) % PARTES_G}.json`, archivoW = k => `${CAPA}/w/${fnv(k) % PARTES_W}.json`;
const ADORNO = /\b(paso a paso|facil(mente)?|rapido|rapidamente|gratis|tutorial|en casa|ejemplos?)\b/g;
const SIGNIFICA = /^(?:que (?:significa|quiere decir)(?: (?:la palabra|el termino))?|(?:cual es el )?significado de(?: la palabra)?|(?:cual es la )?definicion de(?: la palabra)?|que es la definicion de) (.{2,40})$/;
const SIGNIFICA2 = /^(.{2,40}?) (?:significado|definicion|que significa|sinonimos?)$/, SINONIMO = /^(?:sinonimos? (?:de|para)|otra palabra para) (.{2,40})$/;
const RECETA = /^(?:(?:la )?recetas? (?:de |del |para (?:hacer |preparar )?)?(?:la |el |las |los |una |un )?(.{3,50})|(.{3,50}) recetas?|como (?:hacer|preparar|cocinar|se hacen?|se preparan?) (?:la |el |las |los |una |un |unas |unos )?(.{3,50}))$/;
const CAPITAL = /^(?:cual es la |que ciudad es la |la )?capital de (.{3,40})$/;
export function pais() {
  const z = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  return /Argentina|Buenos_Aires|America\/(Catamarca|Cordoba|Jujuy|Mendoza|Rosario)$/.test(z) ? 'ar' : /Madrid|Canary|Ceuta/.test(z) ? 'es' :
    /Mexico_City|Monterrey|Tijuana|Cancun|Merida|Chihuahua|Hermosillo|Mazatlan|Matamoros|Ojinaga|Ciudad_Juarez|Bahia_Banderas/.test(z) ? 'mx' :
    { 'America/Bogota': 'co', 'America/Santiago': 'cl', 'America/Punta_Arenas': 'cl', 'America/Lima': 'pe', 'America/Montevideo': 'uy' }[z] || '';
}
/** Devuelve { tipo, … } si hay una respuesta preparada para esa búsqueda exacta, o null. */
export async function comun(q, traer, p = pais()) {
  const s = texto(q.slice(0, 120)); if (!s) return null;
  const de = async (f, k) => { const c = await traer(f); return Object.hasOwn(c, k) ? c[k] : null }, g = k => de(archivoG(k), k);
  let m;
  if ((m = s.match(CAPITAL))) { const v = await g(claveCapital(m[1])); return v && { tipo: 'capital', pais: v[0], t: v[1], u: v[2], x: v[3] } }
  const sin = s.match(SINONIMO) || (/sinonimos?$/.test(s) && s.match(SIGNIFICA2));
  if ((m = sin || s.match(SIGNIFICA) || s.match(SIGNIFICA2))) {
    const w = m[1].replace(/^(el|la|los|las|un|una) (?=.{3})/, ''), c = await de(archivoW(w), w) || (w != m[1] && await de(archivoW(m[1]), m[1]));
    if (!c) return null;
    const v = c.filter(e => sin ? e[2].length : e[1].length); if (!v.length) return null;
    // «papá» y «papa» comparten lugar: si la persona puso el acento, solo esa; si no, las dos.
    const j = v.filter(e => q.toLowerCase().normalize('NFC').includes(e[0].toLowerCase())), conAcento = norm(q) != q.toLowerCase().normalize('NFC');
    return { tipo: 'palabra', sinonimos: !!sin, voces: conAcento && j.length ? j : v };
  }
  const guia = async k => { const v = k && await g('g:' + k); return v && { tipo: 'guia', id: v[0], t: v[1], x: v[2], pasos: v[3], ojo: v[4], links: v[5] } };
  const k = clave(q), [a, b] = await Promise.all([g(claveSitio(q)), guia(k)]);
  if (b) return b;
  if (a) { const v = a.map(([t, u, x]) => [t, typeof u == 'string' ? u : u[p] || u[''], x]).filter(e => e[1]); if (v.length) return { tipo: 'sitio', sitios: v } }
  if ((m = s.match(RECETA))) { const v = await g(clavePlato(m[1] || m[2] || m[3])); if (v) return { tipo: 'receta', recetas: v } }
  const c = clave(s.replace(ADORNO, ' ')); return c != k ? guia(c) : null;
}
