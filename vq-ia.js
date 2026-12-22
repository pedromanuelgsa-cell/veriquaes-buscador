/* VeriQuaes: recuadro "Respuesta IA VQ" en la página de resultados.
 * La IA corre en el equipo de la persona (WebGPU) dentro de un recuadro de veriquaes.com:
 * así el modelo se descarga una sola vez para el sitio y el buscador.
 * La búsqueda y los resultados se pasan por postMessage (nunca en la dirección): no llegan a ningún servidor.
 * No descarga nada hasta que la persona lo pide. Si este archivo falla, el buscador sigue igual.
 */
(function () {
  'use strict';
  var IA = 'https://veriquaes.com';
  var urls = document.getElementById('urls');
  if (!urls || !window.postMessage || !urls.querySelector('article.result')) return;
  // Si lo único que hay es Wikipedia, vq-respaldo.js sigue la búsqueda en Brave: el recuadro no se muestra.
  // (misma condición que en vq-respaldo.js; las búsquedas con "!" no derivan)
  var q0 = (new URLSearchParams(location.search).get('q') || (document.querySelector('input[name=q]') || {}).value || '').trim();
  if (q0 && !/^!/.test(q0) && !document.querySelector('.answer') &&
      ![].some.call(document.querySelectorAll('article.result'), function (r) {
        var l = r.querySelector('h3 a, a.url_header, a[href]');
        return !l || !/(^|\.)wikipedia\.org$/.test(l.hostname);
      })) return;
  var LANG = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
  var S = {
    es: ['Respuesta IA VQ', 'Resumen privado de estos resultados, hecho en tu equipo. Gratis e ilimitado.'],
    en: ['AI VQ answer', 'A private summary of these results, made on your device. Free and unlimited.'],
    fr: ['Réponse IA VQ', 'Un résumé privé de ces résultats, fait sur votre appareil. Gratuit et illimité.'],
    pt: ['Resposta IA VQ', 'Um resumo privado destes resultados, feito no seu aparelho. Grátis e ilimitado.'],
    de: ['KI-VQ-Antwort', 'Eine private Zusammenfassung dieser Ergebnisse, auf deinem Gerät erstellt. Kostenlos und unbegrenzt.'],
    ar: ['إجابة ذكاء VQ', 'ملخص خاص لهذه النتائج يُنشأ على جهازك. مجاني وبلا حدود.']
  };
  var T = S[LANG] || S.en;
  var KEY = 'vq-ia-auto';
  function auto() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }

  function query() {
    var q = document.getElementById('q');
    if (q && q.value) return q.value;
    try { return new URLSearchParams(location.search).get('q') || ''; } catch (e) { return ''; }
  }
  function visible(a) { return !a.hidden && a.offsetParent !== null; }
  function resultados() {
    // 22 dic: solo 4 resultados con resumen corto y sin videos/links raros: en PC sin placa de video
    // (IA por procesador) menos texto = la respuesta empieza mucho antes.
    var out = [], arts = urls.querySelectorAll('article.result');
    for (var i = 0; i < arts.length && out.length < 4; i++) {
      var a = arts[i]; if (!visible(a)) continue;
      var h = a.querySelector('h3 a') || a.querySelector('a.url_header'), c = a.querySelector('p.content');
      if (!h || !h.href || !/^https?:\/\//.test(h.href)) continue;
      if (/(^|\.)youtube\.com\//.test(h.href) && out.length >= 2) continue;
      var txt = c ? (c.textContent || '').trim() : '';
      if (!txt && out.length >= 2) continue; // sin resumen no aporta
      out.push({ t: (h.textContent || '').trim().slice(0, 120), u: h.href, s: txt.slice(0, 260) });
    }
    return out;
  }

  var box = document.createElement('div');
  box.id = 'vq-ia'; box.className = 'vq-ia';
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'vq-ia-btn';
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"/></svg><b></b><span></span>';
  btn.querySelector('b').textContent = T[0];
  btn.querySelector('span').textContent = T[1];
  box.appendChild(btn);
  urls.parentNode.insertBefore(box, urls);

  var frame = null;
  function abrir(conClick) {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.title = T[0];
    frame.className = 'vq-ia-frame';
    frame.setAttribute('loading', 'eager');
    frame.style.height = '0px';
    frame.src = IA + '/ia-vq/caja.html?l=' + encodeURIComponent(LANG);
    box.innerHTML = ''; box.appendChild(frame);
  }
  window.addEventListener('message', function (e) {
    if (!frame || e.origin !== IA || e.source !== frame.contentWindow) return;
    var d = e.data || {};
    if (d.vq === 'ia-lista') {
      frame.contentWindow.postMessage({ vq: 'ia-datos', q: query(), res: resultados(), auto: true, siempre: auto() }, IA);
    } else if (d.vq === 'ia-h' && d.h > 0) {
      frame.style.height = Math.min(Math.max(d.h, 40), 1400) + 'px';
    } else if (d.vq === 'ia-auto') {
      try { if (d.on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (er) {}
    }
  });
  btn.addEventListener('click', function () { abrir(true); });
  // Si la persona eligió "Responder sola en cada búsqueda", se abre directo (la IA solo responde si el modelo ya está descargado).
  if (auto()) {
    if (document.readyState === 'complete') abrir(false); else window.addEventListener('load', function () { abrir(false); });
  }
})();
