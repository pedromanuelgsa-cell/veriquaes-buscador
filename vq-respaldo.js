// VeriQuaes: respaldo automático dentro del buscador (14 dic 2026).
// Si una búsqueda vuelve sin resultados (motores caídos o saturados), sigue sola en Brave Search
// al segundo, con un aviso discreto y un botón para quedarse. Corre solo en el navegador.
(function () {
  // El cartel rojo de "no hay resultados" sale tapado (estilo en el Dockerfile). Se muestra solo si la persona se queda acá.
  function mostrarCartel() { document.documentElement.classList.add('vq-listo'); }
  // true = la búsqueda sigue en Brave
  function iniciar() {
    if (!/\/search/.test(location.pathname)) return;
    var q = (new URLSearchParams(location.search).get('q') || (document.querySelector('input[name=q]') || {}).value || '').trim();
    if (!q || /^!/.test(q)) return;            // los !atajos de SearXNG se respetan
    // Con resultados web, o una respuesta directa (ej. cambio de moneda), nada que hacer.
    // Una ficha de Wikipedia sola no alcanza: igual se sigue en Brave.
    // Tampoco alcanza si lo único que hay son artículos de Wikipedia (ej. "hola").
    if (document.querySelector('.answer')) return;
    var otros = [].some.call(document.querySelectorAll('article.result'), function (r) {
      var l = r.querySelector('h3 a, a.url_header, a[href]');
      return !l || !/(^|\.)wikipedia\.org$/.test(l.hostname);
    });
    if (otros) return;
    // El aviso va en el idioma del navegador: la interfaz sale siempre en español por defecto.
    var L = (navigator.language || document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
    var M = {
      es: ['No tenemos buenos resultados propios ahora. Seguimos en Brave Search: tu navegador se conecta directo con Brave…', 'Quedarme'],
      en: ['We have no good results of our own right now. Continuing on Brave Search: your browser connects directly to Brave…', 'Stay here'],
      fr: ['Nous n’avons pas de bons résultats pour le moment. Suite sur Brave Search : votre navigateur se connecte directement à Brave…', 'Rester ici'],
      pt: ['Não temos bons resultados próprios agora. Seguimos no Brave Search: seu navegador se conecta direto ao Brave…', 'Ficar aqui'],
      de: ['Wir haben gerade keine guten eigenen Ergebnisse. Weiter bei Brave Search: Dein Browser verbindet sich direkt mit Brave…', 'Hierbleiben'],
      ar: ['ليست لدينا نتائج جيدة الآن. نتابع في Brave Search: يتصل متصفحك مباشرةً بـ Brave…', 'البقاء هنا']
    }[L] || null;
    if (!M) M = ['We have no good results of our own right now. Continuing on Brave Search: your browser connects directly to Brave…', 'Stay here'];
    var cat = (new URLSearchParams(location.search).get('categories') || '').split(',')[0];
    var ruta = { images: 'images', videos: 'videos', news: 'news' }[cat] || 'search';
    var url = 'https://search.brave.com/' + ruta + '?q=' + encodeURIComponent(q);
    var d = document.createElement('div');
    d.className = 'vq-respaldo'; d.setAttribute('role', 'status');
    var t = document.createElement('span'); t.textContent = M[0] + ' ';
    var b = document.createElement('button'); b.type = 'button'; b.textContent = M[1];
    d.appendChild(t); d.appendChild(b);
    document.body.appendChild(d);
    var reloj = setTimeout(function () { location.replace(url); }, 1000);
    b.addEventListener('click', function () { clearTimeout(reloj); d.remove(); mostrarCartel(); });
    addEventListener('pagehide', function () { clearTimeout(reloj); });
    return true;
  }
  // Primero el índice propio (vq-indice.js): si mostró resultados, acá no hay nada que hacer. Si no está, falla o tarda, a Brave.
  function seguir(propio) { if (propio !== true && !iniciar()) mostrarCartel(); }
  function empezar() { Promise.resolve(window.vqIndice).then(seguir, seguir); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', empezar); else empezar();
})();

// Noticias con pocos resultados: aviso con enlace (sin redirigir) a Brave News.
(function () {
  function noticias() {
    var p = new URLSearchParams(location.search);
    if (!/\/search/.test(location.pathname) || !/news/.test(p.get('categories') || '')) return;
    var q = (p.get('q') || '').trim(); if (!q) return;
    var n = document.querySelectorAll('article.result').length;
    if (!n || n >= 5) return;                   // con 0 ya deriva el respaldo de arriba
    var L = (document.documentElement.lang || 'es').slice(0, 2);
    var T = { es: ['Pocas noticias por ahora. Probá también en Brave News:', 'Ver en Brave News'],
              fr: ['Peu d’actualités pour l’instant. Essayez aussi Brave News :', 'Voir sur Brave News'],
              pt: ['Poucas notícias por enquanto. Tente também no Brave News:', 'Ver no Brave News'],
              de: ['Noch wenige Nachrichten. Probiere auch Brave News:', 'Auf Brave News ansehen'],
              ar: ['أخبار قليلة حاليًا. جرّب أيضًا Brave News:', 'عرض في Brave News'] }[L] ||
            ['Few news results for now. Also try Brave News:', 'Open Brave News'];
    var d = document.createElement('div'); d.className = 'vq-respaldo'; d.setAttribute('role', 'status');
    var t = document.createElement('span'); t.textContent = T[0] + ' ';
    var a = document.createElement('a'); a.href = 'https://search.brave.com/news?q=' + encodeURIComponent(q);
    a.textContent = T[1]; a.rel = 'noopener noreferrer';
    d.appendChild(t); d.appendChild(a); document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', noticias); else noticias();
})();
