// VeriQuaes: respaldo automático dentro del buscador (14 dic 2026).
// Si una búsqueda vuelve sin resultados (motores caídos o saturados), sigue sola en Brave Search
// a los 1,5 segundos, con un aviso discreto y un botón para quedarse. Corre solo en el navegador.
(function () {
  function iniciar() {
    if (!/\/search/.test(location.pathname)) return;
    var q = (new URLSearchParams(location.search).get('q') || (document.querySelector('input[name=q]') || {}).value || '').trim();
    if (!q || /^!/.test(q)) return;            // los !atajos de SearXNG se respetan
    if (document.querySelector('article.result, .infobox, .answer')) return; // hay resultados: nada que hacer
    var L = (document.documentElement.lang || 'es').slice(0, 2);
    var M = {
      es: ['Nuestros motores no respondieron a tiempo. Seguimos tu búsqueda en Brave Search, también sin rastreo…', 'Quedarme'],
      en: ['Our engines did not answer in time. Continuing your search on Brave Search, also tracker-free…', 'Stay here'],
      fr: ['Nos moteurs n’ont pas répondu à temps. Nous poursuivons votre recherche sur Brave Search, également sans pistage…', 'Rester ici'],
      pt: ['Nossos motores não responderam a tempo. Seguimos sua busca no Brave Search, também sem rastreio…', 'Ficar aqui'],
      de: ['Unsere Suchdienste haben nicht rechtzeitig geantwortet. Wir setzen deine Suche bei Brave Search fort, ebenfalls ohne Tracking…', 'Hierbleiben'],
      ar: ['لم تستجب محرّكاتنا في الوقت المناسب. نكمل بحثك في Brave Search، ومن دون تتبّع أيضًا…', 'البقاء هنا']
    }[L] || null;
    if (!M) M = ['Our engines did not answer in time. Continuing your search on Brave Search, also tracker-free…', 'Stay here'];
    var cat = (new URLSearchParams(location.search).get('categories') || '').split(',')[0];
    var ruta = { images: 'images', videos: 'videos', news: 'news' }[cat] || 'search';
    var url = 'https://search.brave.com/' + ruta + '?q=' + encodeURIComponent(q);
    var d = document.createElement('div');
    d.className = 'vq-respaldo'; d.setAttribute('role', 'status');
    var t = document.createElement('span'); t.textContent = M[0] + ' ';
    var b = document.createElement('button'); b.type = 'button'; b.textContent = M[1];
    d.appendChild(t); d.appendChild(b);
    document.body.appendChild(d);
    var reloj = setTimeout(function () { location.href = url; }, 1500);
    b.addEventListener('click', function () { clearTimeout(reloj); d.remove(); });
    addEventListener('pagehide', function () { clearTimeout(reloj); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();

// Noticias con pocos resultados: aviso con enlace (sin redirigir) a Brave News.
(function () {
  function noticias() {
    var p = new URLSearchParams(location.search);
    if (!/\/search/.test(location.pathname) || !/news/.test(p.get('categories') || '')) return;
    var q = (p.get('q') || '').trim(); if (!q) return;
    if (document.querySelectorAll('article.result').length >= 5) return;
    var L = (document.documentElement.lang || 'es').slice(0, 2);
    var T = { es: ['Pocas noticias por ahora. Probá también en Brave News (sin rastreo):', 'Ver en Brave News'],
              fr: ['Peu d’actualités pour l’instant. Essayez aussi Brave News (sans pistage) :', 'Voir sur Brave News'],
              pt: ['Poucas notícias por enquanto. Tente também no Brave News (sem rastreio):', 'Ver no Brave News'],
              de: ['Noch wenige Nachrichten. Probiere auch Brave News (ohne Tracking):', 'Auf Brave News ansehen'],
              ar: ['أخبار قليلة حاليًا. جرّب أيضًا Brave News (بدون تتبّع):', 'عرض في Brave News'] }[L] ||
            ['Few news results for now. Also try Brave News (tracker-free):', 'Open Brave News'];
    var d = document.createElement('div'); d.className = 'vq-respaldo'; d.setAttribute('role', 'status');
    var t = document.createElement('span'); t.textContent = T[0] + ' ';
    var a = document.createElement('a'); a.href = 'https://search.brave.com/news?q=' + encodeURIComponent(q);
    a.textContent = T[1]; a.rel = 'noopener noreferrer';
    d.appendChild(t); d.appendChild(a); document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', noticias); else noticias();
})();
