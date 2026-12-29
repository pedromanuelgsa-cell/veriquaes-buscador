/* VeriQuaes: resultados propios en la página de resultados.
 * Pregunta a indice.veriquaes.com si está encendido y, si lo está, busca en el navegador (vq.js + buscar.js, que viven con el índice).
 * window.vqIndice es una promesa: true = se mostraron resultados propios; false = que vq-respaldo.js siga en Brave, como siempre.
 * Ante cualquier falla o demora, false. Para sacarlo del todo: ACTIVO = false.
 */
(function () {
  'use strict';
  var ACTIVO = true, ORIGEN = 'https://indice.veriquaes.com', TOPE = 3000, CODIGO = 'c2/';
  var p = new URLSearchParams(location.search);
  var campo = document.querySelector('input[name=q]');
  var q = (p.get('q') || (campo && campo.value) || '').trim();
  var cat = p.get('categories') || 'general', idioma = p.get('language') || 'auto', red = navigator.connection || {};
  function no() { window.vqIndice = Promise.resolve(false); }
  if (!ACTIVO || !/\/search/.test(location.pathname) || !q || /^!/.test(q) || cat !== 'general') return no();
  if ((p.get('pageno') || '1') !== '1' || p.get('time_range')) return no();
  if (!/^(auto|all|es|en|pt|fr|de)\b/.test(idioma)) return no();
  if (!window.DecompressionStream || /(^|-)2g$/.test(red.effectiveType || '')) return no();   // navegador viejo o conexión muy lenta
  var lengua = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();   // rótulos: el idioma de la página, no el del navegador
  var corte = new AbortController();
  var reloj, tope = new Promise(function (r) { reloj = setTimeout(function () { corte.abort(); r(false); }, TOPE); });
  var busca = fetch(ORIGEN + '/estado.json', { cache: 'no-store', credentials: 'omit', signal: corte.signal })
    .then(function (r) { return r.ok ? r.json() : { activo: false }; })
    .then(function (e) {
      if (!e.activo || !/^[\w-]+$/.test(e.version)) return false;
      var base = ORIGEN + '/v/' + e.version + '/';
      import(base + CODIGO + 'comun.js').catch(function () {}); import(base + CODIGO + 'buscar.js').catch(function () {});   // se baja a la vez que vq.js, que lo usa
      // los navegadores guardan estos archivos 30 días: si cambian, van en otra carpeta (CODIGO acá, CAPA en comun.js)
      return import(base + CODIGO + 'vq.js').then(function (m) {
        return m.iniciar({ q: q, base: base, idiomas: e.idiomas, senal: corte.signal, lengua: lengua, fijo: /^(auto|all)/.test(idioma) ? '' : idioma.slice(0, 2), poco: !!red.saveData || red.effectiveType === '3g' });
      });
    }).then(function (ok) { if (ok) clearTimeout(reloj); return ok; }, function () { return false; });   // ya se muestra: que termine de bajar el resto
  // Mientras se consulta, si no hay nada para ver, un "Buscando…" discreto.
  var espera;
  var cartel = document.querySelector('#urls .dialog-error-block');
  if (cartel) {
    espera = document.createElement('p'); espera.setAttribute('role', 'status'); espera.style.cssText = 'padding:12px 10px;opacity:.75';
    espera.textContent = { es: 'Buscando…', fr: 'Recherche en cours…', pt: 'Buscando…', de: 'Suche läuft…', ar: 'جارٍ البحث…' }[lengua] || 'Searching…';
    cartel.before(espera);
  }
  window.vqIndice = Promise.race([busca, tope]).then(function (ok) { if (espera) espera.remove(); return ok; });
})();
