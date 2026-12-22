// Arreglo: links relativos de Brave ("/go/v1/...") que salen como http:///go/... se completan aquí.
(function () {
  var a = document.querySelectorAll('a[href^="http:///go/"], a[href^="http://go/"]');
  for (var i = 0; i < a.length; i++) {
    a[i].setAttribute('href', 'https://search.brave.com/go/' + a[i].getAttribute('href').replace(/^http:\/\/\/?go\//, ''));
  }
})();
/* VeriQuaes: "Tu algoritmo" + "Etiqueta de verdad"
 * Todo pasa en el navegador de la persona: no se envia nada a ningun servidor.
 * Ajustes guardados en localStorage ("vq-algo"). Datos de rastreadores:
 * WhoTracks.me (Ghostery), licencia CC BY 4.0 (archivo vq-datos.txt).
 * Si este archivo falla, el buscador sigue funcionando igual que antes.
 */
(function () {
  'use strict';
  var DATA_VER = '2026-11';
  var urls = document.getElementById('urls');
  if (!urls || !window.localStorage) return;
  var me = document.currentScript;
  var BASE = me && me.src ? me.src.replace(/[^\/]*$/, '') : '/static/themes/simple/';

  /* ---------- idioma ---------- */
  var LANG = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
  var S = {
    es: {
      btn: 'Tu algoritmo', title: 'Tu algoritmo', intro: 'Vos decidís cómo se ordenan tus resultados. Se guarda solo en este navegador: VeriQuaes no ve tus ajustes.',
      com: 'Comercial', aca: 'Académico y referencia', loc: 'Local', news: 'Noticias', soc: 'Redes sociales', trk: 'Sitios limpios (menos rastreadores)', fresh: 'Recientes', gov: 'Fuentes oficiales',
      less: 'menos', more: 'más', hideSoc: 'Ocultar redes sociales', tags: 'Mostrar la etiqueta de verdad', on: 'Activar mi algoritmo', country: 'Tu país (para "Local")', none: 'Ninguno',
      p0: 'Equilibrado', p1: 'Investigar', p2: 'Sin comercio', p3: 'Lo más limpio', reset: 'Restablecer', close: 'Cerrar',
      blocked: 'Sitios ocultos', boosted: 'Sitios priorizados', empty: 'ninguno', remove: 'quitar',
      trk0: 'Sin rastreadores externos', trk1: '1 rastreador externo', trkN: '{n} rastreadores externos', trkU: 'Rastreadores: sin datos',
      owner: 'De: {o}', ownerU: 'Dueño: sin datos', nonprofit: 'sin fines de lucro', public: 'medio público',
      date: 'Fecha: {d}', dateU: 'Sin fecha',
      ad: 'Enlace publicitario o de afiliado', why: '¿Por qué acá?',
      whyTxt: 'Posición original n.º {a}, según {e}. Con tu algoritmo: n.º {b}.', whyAdj: 'Ajustes que influyeron: {l}.', whyNone: 'Tu algoritmo no cambió su lugar.',
      engines: 'los motores', hideSite: 'Ocultar este sitio', boostSite: 'Priorizar este sitio', unboost: 'Dejar de priorizar',
      hiddenN: '{n} resultado(s) ocultos por tu algoritmo.', showAll: 'Mostrarlos', noAds: 'VeriQuaes no vende posiciones: ningún resultado está pago.',
      credit: 'Datos de rastreadores: WhoTracks.me (Ghostery), licencia CC BY 4.0. Promedio de rastreadores de terceros detectados por página.',
      t: { c: 'Tienda', n: 'Noticias', r: 'Referencia', g: 'Oficial', b: 'Banco', e: 'Entretenimiento', x: 'Adultos', p: 'Política', m: 'Empresa', o: 'Ocio', h: 'Salud', s: 'Red social', a: 'Académico', v: 'Video' }
    },
    en: {
      btn: 'Your algorithm', title: 'Your algorithm', intro: 'You decide how your results are ranked. Saved only in this browser: VeriQuaes never sees your settings.',
      com: 'Commercial', aca: 'Academic & reference', loc: 'Local', news: 'News', soc: 'Social networks', trk: 'Clean sites (fewer trackers)', fresh: 'Recent', gov: 'Official sources',
      less: 'less', more: 'more', hideSoc: 'Hide social networks', tags: 'Show the truth label', on: 'Turn on my algorithm', country: 'Your country (for "Local")', none: 'None',
      p0: 'Balanced', p1: 'Research', p2: 'No shopping', p3: 'Cleanest', reset: 'Reset', close: 'Close',
      blocked: 'Hidden sites', boosted: 'Boosted sites', empty: 'none', remove: 'remove',
      trk0: 'No third-party trackers', trk1: '1 third-party tracker', trkN: '{n} third-party trackers', trkU: 'Trackers: no data',
      owner: 'By: {o}', ownerU: 'Owner: no data', nonprofit: 'non-profit', public: 'public broadcaster',
      date: 'Date: {d}', dateU: 'No date',
      ad: 'Advertising or affiliate link', why: 'Why here?',
      whyTxt: 'Original position #{a}, from {e}. With your algorithm: #{b}.', whyAdj: 'Settings that mattered: {l}.', whyNone: 'Your algorithm did not move it.',
      engines: 'the engines', hideSite: 'Hide this site', boostSite: 'Boost this site', unboost: 'Stop boosting',
      hiddenN: '{n} result(s) hidden by your algorithm.', showAll: 'Show them', noAds: 'VeriQuaes does not sell rankings: no result is paid.',
      credit: 'Tracker data: WhoTracks.me (Ghostery), CC BY 4.0 license. Average third-party trackers detected per page.',
      t: { c: 'Shop', n: 'News', r: 'Reference', g: 'Official', b: 'Bank', e: 'Entertainment', x: 'Adult', p: 'Politics', m: 'Business', o: 'Leisure', h: 'Health', s: 'Social network', a: 'Academic', v: 'Video' }
    },
    fr: {
      btn: 'Ton algorithme', title: 'Ton algorithme', intro: 'Tu décides comment tes résultats sont classés. Enregistré uniquement dans ce navigateur : VeriQuaes ne voit pas tes réglages.',
      com: 'Commercial', aca: 'Académique et référence', loc: 'Local', news: 'Actualités', soc: 'Réseaux sociaux', trk: 'Sites propres (moins de traqueurs)', fresh: 'Récents', gov: 'Sources officielles',
      less: 'moins', more: 'plus', hideSoc: 'Masquer les réseaux sociaux', tags: "Afficher l'étiquette de vérité", on: 'Activer mon algorithme', country: 'Ton pays (pour « Local »)', none: 'Aucun',
      p0: 'Équilibré', p1: 'Recherche', p2: 'Sans commerce', p3: 'Le plus propre', reset: 'Réinitialiser', close: 'Fermer',
      blocked: 'Sites masqués', boosted: 'Sites prioritaires', empty: 'aucun', remove: 'retirer',
      trk0: 'Aucun traqueur tiers', trk1: '1 traqueur tiers', trkN: '{n} traqueurs tiers', trkU: 'Traqueurs : pas de données',
      owner: 'De : {o}', ownerU: 'Propriétaire : pas de données', nonprofit: 'à but non lucratif', public: 'média public',
      date: 'Date : {d}', dateU: 'Sans date',
      ad: "Lien publicitaire ou d'affiliation", why: 'Pourquoi ici ?',
      whyTxt: "Position d'origine n° {a}, selon {e}. Avec ton algorithme : n° {b}.", whyAdj: 'Réglages qui ont compté : {l}.', whyNone: "Ton algorithme ne l'a pas déplacé.",
      engines: 'les moteurs', hideSite: 'Masquer ce site', boostSite: 'Prioriser ce site', unboost: 'Ne plus prioriser',
      hiddenN: '{n} résultat(s) masqué(s) par ton algorithme.', showAll: 'Les afficher', noAds: 'VeriQuaes ne vend pas de positions : aucun résultat n’est payé.',
      credit: 'Données sur les traqueurs : WhoTracks.me (Ghostery), licence CC BY 4.0. Moyenne de traqueurs tiers détectés par page.',
      t: { c: 'Boutique', n: 'Actualités', r: 'Référence', g: 'Officiel', b: 'Banque', e: 'Divertissement', x: 'Adultes', p: 'Politique', m: 'Entreprise', o: 'Loisirs', h: 'Santé', s: 'Réseau social', a: 'Académique', v: 'Vidéo' }
    },
    pt: {
      btn: 'Seu algoritmo', title: 'Seu algoritmo', intro: 'Você decide como seus resultados são ordenados. Fica salvo só neste navegador: a VeriQuaes não vê seus ajustes.',
      com: 'Comercial', aca: 'Acadêmico e referência', loc: 'Local', news: 'Notícias', soc: 'Redes sociais', trk: 'Sites limpos (menos rastreadores)', fresh: 'Recentes', gov: 'Fontes oficiais',
      less: 'menos', more: 'mais', hideSoc: 'Ocultar redes sociais', tags: 'Mostrar a etiqueta da verdade', on: 'Ativar meu algoritmo', country: 'Seu país (para "Local")', none: 'Nenhum',
      p0: 'Equilibrado', p1: 'Pesquisar', p2: 'Sem comércio', p3: 'O mais limpo', reset: 'Restaurar', close: 'Fechar',
      blocked: 'Sites ocultos', boosted: 'Sites priorizados', empty: 'nenhum', remove: 'remover',
      trk0: 'Sem rastreadores externos', trk1: '1 rastreador externo', trkN: '{n} rastreadores externos', trkU: 'Rastreadores: sem dados',
      owner: 'De: {o}', ownerU: 'Dono: sem dados', nonprofit: 'sem fins lucrativos', public: 'mídia pública',
      date: 'Data: {d}', dateU: 'Sem data',
      ad: 'Link publicitário ou de afiliado', why: 'Por que aqui?',
      whyTxt: 'Posição original n.º {a}, segundo {e}. Com seu algoritmo: n.º {b}.', whyAdj: 'Ajustes que influenciaram: {l}.', whyNone: 'Seu algoritmo não mudou o lugar.',
      engines: 'os motores', hideSite: 'Ocultar este site', boostSite: 'Priorizar este site', unboost: 'Deixar de priorizar',
      hiddenN: '{n} resultado(s) ocultos pelo seu algoritmo.', showAll: 'Mostrar', noAds: 'A VeriQuaes não vende posições: nenhum resultado é pago.',
      credit: 'Dados de rastreadores: WhoTracks.me (Ghostery), licença CC BY 4.0. Média de rastreadores de terceiros detectados por página.',
      t: { c: 'Loja', n: 'Notícias', r: 'Referência', g: 'Oficial', b: 'Banco', e: 'Entretenimento', x: 'Adultos', p: 'Política', m: 'Empresa', o: 'Lazer', h: 'Saúde', s: 'Rede social', a: 'Acadêmico', v: 'Vídeo' }
    },
    de: {
      btn: 'Dein Algorithmus', title: 'Dein Algorithmus', intro: 'Du entscheidest, wie deine Ergebnisse sortiert werden. Nur in diesem Browser gespeichert: VeriQuaes sieht deine Einstellungen nicht.',
      com: 'Kommerziell', aca: 'Wissenschaft & Nachschlagewerke', loc: 'Lokal', news: 'Nachrichten', soc: 'Soziale Netzwerke', trk: 'Saubere Seiten (weniger Tracker)', fresh: 'Aktuell', gov: 'Offizielle Quellen',
      less: 'weniger', more: 'mehr', hideSoc: 'Soziale Netzwerke ausblenden', tags: 'Wahrheits-Etikett anzeigen', on: 'Meinen Algorithmus aktivieren', country: 'Dein Land (für „Lokal“)', none: 'Keins',
      p0: 'Ausgewogen', p1: 'Recherche', p2: 'Ohne Shopping', p3: 'Am saubersten', reset: 'Zurücksetzen', close: 'Schließen',
      blocked: 'Ausgeblendete Seiten', boosted: 'Bevorzugte Seiten', empty: 'keine', remove: 'entfernen',
      trk0: 'Keine Dritt-Tracker', trk1: '1 Dritt-Tracker', trkN: '{n} Dritt-Tracker', trkU: 'Tracker: keine Daten',
      owner: 'Von: {o}', ownerU: 'Eigentümer: keine Daten', nonprofit: 'gemeinnützig', public: 'öffentlich-rechtlich',
      date: 'Datum: {d}', dateU: 'Kein Datum',
      ad: 'Werbe- oder Affiliate-Link', why: 'Warum hier?',
      whyTxt: 'Ursprüngliche Position Nr. {a}, laut {e}. Mit deinem Algorithmus: Nr. {b}.', whyAdj: 'Einflussreiche Einstellungen: {l}.', whyNone: 'Dein Algorithmus hat es nicht verschoben.',
      engines: 'den Suchmaschinen', hideSite: 'Diese Seite ausblenden', boostSite: 'Diese Seite bevorzugen', unboost: 'Nicht mehr bevorzugen',
      hiddenN: '{n} Ergebnis(se) von deinem Algorithmus ausgeblendet.', showAll: 'Anzeigen', noAds: 'VeriQuaes verkauft keine Platzierungen: kein Ergebnis ist bezahlt.',
      credit: 'Tracker-Daten: WhoTracks.me (Ghostery), Lizenz CC BY 4.0. Durchschnittliche Drittanbieter-Tracker pro Seite.',
      t: { c: 'Shop', n: 'Nachrichten', r: 'Nachschlagewerk', g: 'Offiziell', b: 'Bank', e: 'Unterhaltung', x: 'Erwachsene', p: 'Politik', m: 'Unternehmen', o: 'Freizeit', h: 'Gesundheit', s: 'Soziales Netzwerk', a: 'Wissenschaft', v: 'Video' }
    },
    ar: {
      btn: 'خوارزميتك', title: 'خوارزميتك', intro: 'أنت تقرر كيف تُرتَّب نتائجك. تُحفظ الإعدادات في هذا المتصفح فقط: VeriQuaes لا ترى إعداداتك.',
      com: 'تجاري', aca: 'أكاديمي ومراجع', loc: 'محلي', news: 'أخبار', soc: 'شبكات اجتماعية', trk: 'مواقع نظيفة (متتبعات أقل)', fresh: 'حديث', gov: 'مصادر رسمية',
      less: 'أقل', more: 'أكثر', hideSoc: 'إخفاء الشبكات الاجتماعية', tags: 'إظهار بطاقة الحقيقة', on: 'تفعيل خوارزميتي', country: 'بلدك (لخيار «محلي»)', none: 'لا شيء',
      p0: 'متوازن', p1: 'بحث', p2: 'بلا تسوق', p3: 'الأنظف', reset: 'إعادة الضبط', close: 'إغلاق',
      blocked: 'مواقع مخفية', boosted: 'مواقع مفضّلة', empty: 'لا شيء', remove: 'إزالة',
      trk0: 'بلا متتبعات خارجية', trk1: 'متتبع خارجي واحد', trkN: '{n} متتبعات خارجية', trkU: 'المتتبعات: لا بيانات',
      owner: 'المالك: {o}', ownerU: 'المالك: لا بيانات', nonprofit: 'غير ربحية', public: 'إعلام عام',
      date: 'التاريخ: {d}', dateU: 'بلا تاريخ',
      ad: 'رابط إعلاني أو تسويق بالعمولة', why: 'لماذا هنا؟',
      whyTxt: 'الترتيب الأصلي رقم {a}، حسب {e}. مع خوارزميتك: رقم {b}.', whyAdj: 'الإعدادات المؤثرة: {l}.', whyNone: 'لم تغيّر خوارزميتك مكانه.',
      engines: 'المحركات', hideSite: 'إخفاء هذا الموقع', boostSite: 'تفضيل هذا الموقع', unboost: 'إلغاء التفضيل',
      hiddenN: '{n} نتيجة مخفية بواسطة خوارزميتك.', showAll: 'إظهارها', noAds: 'VeriQuaes لا تبيع المراتب: لا توجد نتيجة مدفوعة.',
      credit: 'بيانات المتتبعات: WhoTracks.me (Ghostery)، رخصة CC BY 4.0. متوسط متتبعات الطرف الثالث المرصودة لكل صفحة.',
      t: { c: 'متجر', n: 'أخبار', r: 'مرجع', g: 'رسمي', b: 'بنك', e: 'ترفيه', x: 'للبالغين', p: 'سياسة', m: 'شركة', o: 'ترفيه', h: 'صحة', s: 'شبكة اجتماعية', a: 'أكاديمي', v: 'فيديو' }
    }
  };
  var L = S[LANG] || S.en;
  function tr(k, o) { var s = L[k] || S.es[k] || k; if (o) for (var p in o) s = s.split('{' + p + '}').join(o[p]); return s; }

  /* ---------- datos propios (hechos públicos, lista corta) ---------- */
  // dueño de los sitios más grandes. "*" = cualquier dominio de país (amazon.com.ar, amazon.fr...)
  var NP = 1, PUB = 2; // 1 = sin fines de lucro, 2 = medio público
  var OWN = {
    'google.*': 'Alphabet (Google)', 'youtube.com': 'Alphabet (Google)', 'blogger.com': 'Alphabet (Google)', 'blogspot.com': 'Alphabet (Google)', 'android.com': 'Alphabet (Google)',
    'facebook.com': 'Meta', 'instagram.com': 'Meta', 'whatsapp.com': 'Meta', 'threads.net': 'Meta', 'threads.com': 'Meta', 'messenger.com': 'Meta',
    'microsoft.com': 'Microsoft', 'bing.com': 'Microsoft', 'linkedin.com': 'Microsoft', 'github.com': 'Microsoft', 'msn.com': 'Microsoft', 'live.com': 'Microsoft', 'outlook.com': 'Microsoft', 'office.com': 'Microsoft', 'xbox.com': 'Microsoft',
    'amazon.*': 'Amazon', 'twitch.tv': 'Amazon', 'imdb.com': 'Amazon', 'goodreads.com': 'Amazon', 'audible.com': 'Amazon', 'primevideo.com': 'Amazon', 'washingtonpost.com': 'Nash Holdings (Jeff Bezos)',
    'apple.com': 'Apple', 'icloud.com': 'Apple',
    'x.com': 'X Corp. (Elon Musk)', 'twitter.com': 'X Corp. (Elon Musk)', 'tiktok.com': 'ByteDance', 'capcut.com': 'ByteDance',
    'reddit.com': 'Reddit, Inc.', 'pinterest.*': 'Pinterest', 'snapchat.com': 'Snap Inc.', 'quora.com': 'Quora', 'tumblr.com': 'Automattic', 'wordpress.com': 'Automattic', 'medium.com': 'A Medium Corporation',
    'telegram.org': 'Telegram', 't.me': 'Telegram', 'discord.com': 'Discord', 'vk.com': 'VK', 'yandex.*': 'Yandex', 'baidu.com': 'Baidu', 'naver.com': 'Naver',
    'wikipedia.org': ['Wikimedia Foundation', NP], 'wikimedia.org': ['Wikimedia Foundation', NP], 'wiktionary.org': ['Wikimedia Foundation', NP], 'wikidata.org': ['Wikimedia Foundation', NP], 'wikiquote.org': ['Wikimedia Foundation', NP], 'wikisource.org': ['Wikimedia Foundation', NP], 'wikibooks.org': ['Wikimedia Foundation', NP],
    'archive.org': ['Internet Archive', NP], 'openstreetmap.org': ['OpenStreetMap Foundation', NP], 'mozilla.org': ['Mozilla Foundation', NP], 'arxiv.org': ['Cornell University', NP], 'gutenberg.org': ['Project Gutenberg', NP], 'khanacademy.org': ['Khan Academy', NP], 'scielo.org': ['SciELO', NP], 'plos.org': ['PLOS', NP],
    'mercadolibre.*': 'Mercado Libre', 'mercadolivre.*': 'Mercado Libre', 'mercadopago.*': 'Mercado Libre',
    'ebay.*': 'eBay', 'aliexpress.*': 'Alibaba Group', 'alibaba.com': 'Alibaba Group', 'taobao.com': 'Alibaba Group', 'temu.com': 'PDD Holdings', 'shein.*': 'Shein',
    'walmart.*': 'Walmart', 'ikea.*': 'IKEA', 'zara.com': 'Inditex', 'paypal.*': 'PayPal', 'netflix.com': 'Netflix', 'spotify.com': 'Spotify',
    'disney.*': 'The Walt Disney Company', 'disneyplus.com': 'The Walt Disney Company', 'espn.*': 'The Walt Disney Company', 'hulu.com': 'The Walt Disney Company',
    'cnn.com': 'Warner Bros. Discovery', 'hbomax.com': 'Warner Bros. Discovery', 'max.com': 'Warner Bros. Discovery',
    'foxnews.com': 'Fox Corporation', 'wsj.com': 'News Corp', 'nypost.com': 'News Corp', 'thetimes.co.uk': 'News Corp', 'nytimes.com': 'The New York Times Company',
    'bloomberg.com': 'Bloomberg L.P.', 'reuters.com': 'Thomson Reuters', 'apnews.com': ['Associated Press', NP], 'theguardian.com': 'Guardian Media Group (Scott Trust)',
    'bbc.com': ['BBC', PUB], 'bbc.co.uk': ['BBC', PUB], 'rfi.fr': ['France Médias Monde', PUB], 'france24.com': ['France Médias Monde', PUB], 'francetvinfo.fr': ['France Télévisions', PUB], 'radiofrance.fr': ['Radio France', PUB],
    'dw.com': ['Deutsche Welle', PUB], 'tagesschau.de': ['ARD', PUB], 'zdf.de': ['ZDF', PUB], 'rtve.es': ['RTVE', PUB], 'npr.org': ['NPR', NP], 'pbs.org': ['PBS', NP], 'abc.net.au': ['ABC Australia', PUB], 'cbc.ca': ['CBC/Radio-Canada', PUB], 'rtp.pt': ['RTP', PUB], 'ebc.com.br': ['EBC', PUB],
    'clarin.com': 'Grupo Clarín', 'tn.com.ar': 'Grupo Clarín', 'ole.com.ar': 'Grupo Clarín', 'lanacion.com.ar': 'S.A. La Nación', 'infobae.com': 'Infobae', 'pagina12.com.ar': 'Grupo Octubre', 'perfil.com': 'Editorial Perfil',
    'elpais.com': 'Grupo PRISA', 'elmundo.es': 'Unidad Editorial', 'marca.com': 'Unidad Editorial', 'expansion.com': 'Unidad Editorial', 'abc.es': 'Vocento', 'lavanguardia.com': 'Grupo Godó',
    'lemonde.fr': 'Groupe Le Monde', 'lefigaro.fr': 'Groupe Figaro (Dassault)', 'liberation.fr': 'Libération', 'lesechos.fr': 'LVMH', 'leparisien.fr': 'LVMH',
    'globo.com': 'Grupo Globo', 'uol.com.br': 'Grupo Folha', 'folha.uol.com.br': 'Grupo Folha', 'spiegel.de': 'Spiegel-Verlag', 'bild.de': 'Axel Springer', 'welt.de': 'Axel Springer', 'politico.com': 'Axel Springer', 'businessinsider.com': 'Axel Springer',
    'forbes.com': 'Forbes Global Media', 'nationalgeographic.com': 'The Walt Disney Company', 'britannica.com': 'Encyclopædia Britannica, Inc.',
    'booking.com': 'Booking Holdings', 'kayak.*': 'Booking Holdings', 'priceline.com': 'Booking Holdings', 'expedia.*': 'Expedia Group', 'hotels.com': 'Expedia Group', 'trivago.*': 'Expedia Group', 'tripadvisor.*': 'Tripadvisor', 'airbnb.*': 'Airbnb',
    'stackoverflow.com': 'Prosus', 'yahoo.com': 'Yahoo (Apollo)', 'aol.com': 'Yahoo (Apollo)', 'duckduckgo.com': 'DuckDuckGo', 'brave.com': 'Brave Software', 'qwant.com': 'Qwant', 'ecosia.org': 'Ecosia',
    'sciencedirect.com': 'Elsevier (RELX)', 'elsevier.com': 'Elsevier (RELX)', 'springer.com': 'Springer Nature', 'nature.com': 'Springer Nature', 'wiley.com': 'Wiley', 'researchgate.net': 'ResearchGate', 'academia.edu': 'Academia.edu',
    'veriquaes.com': 'VeriQuaes'
  };
  var SOCIAL = ['facebook.com', 'instagram.com', 'x.com', 'twitter.com', 'tiktok.com', 'reddit.com', 'pinterest.com', 'linkedin.com', 'threads.net', 'threads.com', 'snapchat.com', 'tumblr.com', 'quora.com', 'vk.com', 'weibo.com', 't.me', 'discord.com', 'mastodon.social', 'bsky.app', 'twitch.tv'];
  var VIDEO = ['youtube.com', 'youtu.be', 'vimeo.com', 'dailymotion.com', 'netflix.com', 'peertube.tv'];
  var ACADEMIC = ['arxiv.org', 'scholar.google.com', 'scielo.org', 'scielo.br', 'scielo.org.ar', 'researchgate.net', 'jstor.org', 'ncbi.nlm.nih.gov', 'pubmed.ncbi.nlm.nih.gov', 'nature.com', 'sciencedirect.com', 'springer.com', 'wiley.com', 'academia.edu',
    'semanticscholar.org', 'doi.org', 'plos.org', 'frontiersin.org', 'mdpi.com', 'ieee.org', 'acm.org', 'hal.science', 'cairn.info', 'persee.fr', 'dialnet.unirioja.es', 'redalyc.org', 'conicet.gov.ar', 'core.ac.uk', 'openalex.org',
    'britannica.com', 'wikipedia.org', 'wiktionary.org', 'wikidata.org', 'wikisource.org', 'gutenberg.org', 'khanacademy.org', 'rae.es', 'larousse.fr', 'duden.de', 'cnrtl.fr', 'stanford.edu', 'mit.edu', 'uba.ar', 'unlp.edu.ar', 'unam.mx', 'usp.br', 'sorbonne-universite.fr', 'cnrs.fr', 'inria.fr'];
  var SHOP = ['amazon.*', 'mercadolibre.*', 'mercadolivre.*', 'ebay.*', 'aliexpress.*', 'alibaba.com', 'temu.com', 'shein.*', 'walmart.*', 'etsy.com', 'bestbuy.com', 'target.com', 'ikea.*', 'fravega.com', 'garbarino.com', 'tiendamia.com', 'cdiscount.com', 'fnac.*', 'otto.de', 'zalando.*', 'magazineluiza.com.br', 'americanas.com.br', 'falabella.*', 'carrefour.*', 'coto.com.ar', 'rakuten.*', 'wish.com', 'booking.com', 'kayak.*', 'expedia.*', 'despegar.*', 'trivago.*'];

  /* ---------- ajustes ---------- */
  var KNOBS = ['com', 'aca', 'loc', 'news', 'soc', 'trk', 'fresh', 'gov'];
  var PRESETS = {
    p0: {},
    p1: { aca: 2, gov: 1, com: -2, soc: -1 },
    p2: { com: -2, soc: -1 },
    p3: { trk: 2, com: -1 }
  };
  function guessCountry() {
    var l = (navigator.language || '').split('-')[1];
    return l ? l.toLowerCase() : '';
  }
  function load() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem('vq-algo') || '{}') || {}; } catch (e) { p = {}; }
    KNOBS.forEach(function (k) { p[k] = clamp(+p[k] || 0); });
    if (typeof p.country !== 'string') p.country = guessCountry();
    p.hide = Array.isArray(p.hide) ? p.hide : [];
    p.boost = Array.isArray(p.boost) ? p.boost : [];
    p.hideSoc = !!p.hideSoc;
    p.tags = p.tags !== false;
    p.on = p.on !== false;
    return p;
  }
  function clamp(v) { return Math.max(-2, Math.min(2, Math.round(v))); }
  function save() { try { localStorage.setItem('vq-algo', JSON.stringify(P)); } catch (e) {} }
  var P = load();

  /* ---------- datos de rastreadores (se guardan en el navegador) ---------- */
  var DB = {};
  function parseDB(txt) {
    var out = {}, lines = txt.split('\n');
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i]; if (!ln || ln.charAt(0) === '#') continue;
      var f = ln.split('\t');
      out[f[0]] = [f[1] === '' || f[1] === undefined ? null : +f[1], f[2] || ''];
    }
    return out;
  }
  function getDB(cb) {
    var key = 'vq-datos-' + DATA_VER;
    var cached = null;
    try { cached = localStorage.getItem(key); } catch (e) {}
    if (cached) { DB = parseDB(cached); cb(); return; }
    if (!window.fetch) { cb(); return; }
    fetch(BASE + 'vq-datos.txt', { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error(r.status); return r.text();
    }).then(function (txt) {
      DB = parseDB(txt);
      try {
        for (var i = localStorage.length - 1; i >= 0; i--) { var k = localStorage.key(i); if (k && k.indexOf('vq-datos-') === 0) localStorage.removeItem(k); }
        localStorage.setItem(key, txt);
      } catch (e) {}
      cb();
    }).catch(function () { cb(); });
  }

  /* ---------- análisis de dominios ---------- */
  var SLD = /^(com|co|org|net|gov|gob|edu|ac|nic|mil|or|ne|go|info|tur)$/;
  function hostOf(url) {
    try { return new URL(url, location.href).hostname.toLowerCase().replace(/^www\d?\./, ''); } catch (e) { return ''; }
  }
  function parents(h) { // a.b.c.com -> [a.b.c.com, b.c.com, c.com]
    var p = h.split('.'), out = [];
    for (var i = 0; i < p.length - 1; i++) out.push(p.slice(i).join('.'));
    return out;
  }
  function brand(h) { // amazon.com.ar -> amazon ; es.shein.com -> shein
    var p = h.split('.'); if (p.length < 2) return h;
    var i = p.length - 2;
    if (p.length >= 3 && SLD.test(p[i]) && p[i + 1].length === 2) i--;
    return p[i];
  }
  function inList(h, list) {
    var ps = parents(h), b = brand(h) + '.*';
    for (var i = 0; i < list.length; i++) if (list[i] === b || ps.indexOf(list[i]) >= 0) return true;
    return false;
  }
  function ownerOf(h) {
    var ps = parents(h);
    for (var i = 0; i < ps.length; i++) if (OWN[ps[i]]) return OWN[ps[i]];
    return OWN[brand(h) + '.*'] || null;
  }
  function dbOf(h) {
    var ps = parents(h);
    for (var i = 0; i < ps.length; i++) if (DB[ps[i]]) return DB[ps[i]];
    return null;
  }
  function typeOf(h, d, url) {
    if (inList(h, SOCIAL)) return 's';
    if (inList(h, VIDEO)) return 'v';
    if (/(^|\.)(gov|gob|gouv|mil|int|bund|admin|gc|gv|govt|go)\.[a-z]{2}$|\.(gov|mil|int)$|(^|\.)europa\.eu$|(^|\.)gob\.[a-z]{2}$/.test(h)) return 'g';
    if (inList(h, ACADEMIC) || /\.(edu)(\.[a-z]{2})?$|(^|\.)ac\.[a-z]{2}$|(^|\.)(univ|uni)[-.]/.test(h)) return 'a';
    if (inList(h, SHOP)) return 'c';
    if (d && d[1]) return d[1];
    if (/\/(dp|gp\/product|item|producto|produto|product|products|p)\/|MLA-?\d|MLB-?\d|MLM-?\d/i.test(url)) return 'c';
    return '';
  }
  function isAd(url) {
    return /([?&](gclid|msclkid|fbclid|aff(iliate)?(_?id)?|tag|ref_?id|utm_medium=(cpc|ppc|paid|affiliate|display))=)|(^https?:\/\/[^\/]*(doubleclick\.net|googleadservices\.com|bing\.com\/aclick|ad\.|ads\.|aclk|awin1\.com|clickbank\.net|tradedoubler\.com|go\.skimresources\.com|linksynergy\.com|amzn\.to)[^\/]*)/i.test(url);
  }

  /* ---------- puntuación ---------- */
  var LOCAL_TLD = { gb: 'uk' };
  function scoreOf(it) {
    var s = 0, why = [];
    function add(k, v) { if (v) { s += v * 3; why.push((v > 0 ? '+' : '−') + tr(k)); } }
    var t = it.type;
    if (t === 'c') add('com', P.com); else if (t === 'm') add('com', P.com * 0.5);
    if (t === 'a' || t === 'r') add('aca', P.aca);
    if (t === 'n') add('news', P.news);
    if (t === 's') add('soc', P.soc);
    if (t === 'g') add('gov', P.gov);
    if (P.country && P.loc) {
      var tld = '.' + (LOCAL_TLD[P.country] || P.country);
      if (it.host.slice(-tld.length) === tld) add('loc', P.loc);
    }
    if (P.trk && it.trk !== null) {
      var c = it.trk === 0 ? 1.2 : it.trk <= 3 ? 0.6 : it.trk <= 8 ? -0.4 : it.trk <= 15 ? -1 : -1.5;
      add('trk', P.trk * c);
    }
    if (P.fresh && it.date) {
      var days = (Date.now() - it.date) / 864e5;
      var f = days < 7 ? 1.5 : days < 60 ? 1 : days < 365 ? 0.3 : -0.6;
      add('fresh', P.fresh * f);
    }
    if (P.boost.indexOf(it.site) >= 0) { s += 12; why.push('★ ' + it.site); }
    return { s: s, why: why };
  }

  /* ---------- interfaz ---------- */
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var DF;
  try { DF = new Intl.DateTimeFormat(document.documentElement.lang || LANG, { year: 'numeric', month: 'short', day: 'numeric' }); } catch (e) { DF = null; }

  var items = [];
  function collect() {
    var arts = urls.querySelectorAll('article.result');
    items = [];
    for (var i = 0; i < arts.length; i++) {
      var a = arts[i];
      if (/result-(images|map)/.test(a.className)) continue;
      var link = a.querySelector('h3 a, a.url_header');
      if (!link || !link.href) continue;
      var url = link.href, host = hostOf(url);
      if (!host) continue;
      var d = dbOf(host);
      var tm = a.querySelector('time[datetime], time.published_date');
      var date = null;
      if (tm) { var dt = Date.parse(tm.getAttribute('datetime') || tm.textContent); if (!isNaN(dt)) date = dt; }
      var engs = [];
      a.querySelectorAll('.engines span').forEach(function (sp) { var x = sp.textContent.trim(); if (x) engs.push(x); });
      items.push({ el: a, url: url, host: host, site: registrable(host),
        idx: items.length, trk: d ? d[0] : null, type: typeOf(host, d, url), owner: ownerOf(host), date: date, engines: engs, ad: isAd(url) });
    }
  }
  function registrable(h) { // dominio "registrable" aproximado: amazon.com.ar, wikipedia.org
    var p = h.split('.'); if (p.length <= 2) return h;
    var n = (SLD.test(p[p.length - 2]) && p[p.length - 1].length === 2) ? 3 : 2;
    return p.slice(-n).join('.');
  }

  function chip(cls, txt, title) { var c = el('span', 'vq-chip ' + cls, txt); if (title) c.title = title; return c; }

  function renderTag(it) {
    var old = it.el.querySelector('.vq-tag'); if (old) old.remove();
    if (!P.tags) return;
    var box = el('div', 'vq-tag');
    // rastreadores
    if (it.trk === null) box.appendChild(chip('vq-unk', '🛡 ' + tr('trkU')));
    else {
      var lvl = it.trk === 0 ? 'vq-ok' : it.trk <= 5 ? 'vq-mid' : 'vq-bad';
      box.appendChild(chip(lvl, '🛡 ' + (it.trk === 0 ? tr('trk0') : it.trk === 1 ? tr('trk1') : tr('trkN', { n: it.trk })), tr('credit')));
    }
    if (it.type && L.t[it.type]) box.appendChild(chip('vq-type', L.t[it.type]));
    if (it.owner) {
      var o = Array.isArray(it.owner) ? it.owner : [it.owner];
      box.appendChild(chip('vq-own', tr('owner', { o: o[0] + (o[1] === NP ? ' · ' + tr('nonprofit') : o[1] === PUB ? ' · ' + tr('public') : '') })));
    } else box.appendChild(chip('vq-unk', tr('ownerU')));
    if (it.date) box.appendChild(chip('vq-date', tr('date', { d: DF ? DF.format(new Date(it.date)) : new Date(it.date).toISOString().slice(0, 10) })));
    if (it.ad) box.appendChild(chip('vq-bad', '⚠ ' + tr('ad')));
    var w = el('button', 'vq-why', tr('why')); w.type = 'button';
    var detail = el('div', 'vq-detail'); detail.hidden = true;
    w.addEventListener('click', function () { detail.hidden = !detail.hidden; if (!detail.hidden) fillWhy(it, detail); });
    box.appendChild(w);
    box.appendChild(detail);
    var content = it.el.querySelector('p.content');
    if (content) content.parentNode.insertBefore(box, content.nextSibling);
    else it.el.appendChild(box);
  }
  function fillWhy(it, detail) {
    detail.textContent = '';
    var p = el('p', null, tr('whyTxt', { a: it.idx + 1, e: it.engines.length ? it.engines.join(', ') : tr('engines'), b: (it.pos || it.idx) + 1 }));
    detail.appendChild(p);
    detail.appendChild(el('p', null, it.why && it.why.length ? tr('whyAdj', { l: it.why.join(', ') }) : tr('whyNone')));
    var acts = el('p', 'vq-acts');
    var boosted = P.boost.indexOf(it.site) >= 0;
    var b1 = el('button', 'vq-link', boosted ? tr('unboost') : tr('boostSite') + ' (' + it.site + ')'); b1.type = 'button';
    b1.addEventListener('click', function () {
      if (boosted) P.boost = P.boost.filter(function (x) { return x !== it.site; }); else P.boost.push(it.site);
      save(); apply();
    });
    var b2 = el('button', 'vq-link', tr('hideSite') + ' (' + it.site + ')'); b2.type = 'button';
    b2.addEventListener('click', function () { if (P.hide.indexOf(it.site) < 0) P.hide.push(it.site); save(); apply(); });
    acts.appendChild(b1); acts.appendChild(b2); detail.appendChild(acts);
    detail.appendChild(el('p', 'vq-small', tr('noAds')));
  }

  var showHidden = false, notice, slots = null;
  function apply() {
    var on = P.on;
    items.forEach(function (it) {
      var r = on ? scoreOf(it) : { s: 0, why: [] };
      it.score = -it.idx + r.s; it.why = r.why;
      it.hidden = on && !showHidden && (P.hide.indexOf(it.site) >= 0 || (P.hideSoc && it.type === 's'));
    });
    var sorted = items.slice().sort(function (a, b) { return b.score - a.score || a.idx - b.idx; });
    // reubica solo los artículos analizados, en los mismos lugares que ocupaban
    if (!slots) slots = items.map(function (it) { var m = document.createComment('vq'); it.el.parentNode.insertBefore(m, it.el); return m; });
    var shown = 0, hiddenN = 0;
    sorted.forEach(function (it, i) {
      var a = slots[i]; a.parentNode.insertBefore(it.el, a.nextSibling);
      it.el.style.display = it.hidden ? 'none' : '';
      if (it.hidden) hiddenN++; else it.pos = shown++;
      renderTag(it);
    });
    if (notice) notice.remove();
    notice = null;
    if (hiddenN) {
      notice = el('p', 'vq-notice', tr('hiddenN', { n: hiddenN }) + ' ');
      var s = el('button', 'vq-link', tr('showAll')); s.type = 'button';
      s.addEventListener('click', function () { showHidden = true; apply(); });
      notice.appendChild(s);
      urls.appendChild(notice);
    }
    var bt = document.getElementById('vq-algo-btn');
    if (bt) bt.classList.toggle('vq-active', on && (KNOBS.some(function (k) { return P[k]; }) || P.hideSoc || P.hide.length || P.boost.length));
  }

  function panel() {
    var bar = el('div', 'vq-bar');
    var btn = el('button', 'vq-btn', '⚖ ' + tr('btn')); btn.type = 'button'; btn.id = 'vq-algo-btn';
    btn.setAttribute('aria-expanded', 'false');
    var box = el('div', 'vq-panel'); box.hidden = true; box.id = 'vq-algo-panel';
    btn.addEventListener('click', function () { box.hidden = !box.hidden; btn.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden) build(); });
    bar.appendChild(btn); bar.appendChild(box);
    urls.insertBefore(bar, urls.firstChild);

    function build() {
      box.textContent = '';
      box.appendChild(el('h4', null, tr('title')));
      box.appendChild(el('p', 'vq-small', tr('intro')));
      var pr = el('div', 'vq-presets');
      ['p0', 'p1', 'p2', 'p3'].forEach(function (k) {
        var b = el('button', 'vq-pill', tr(k)); b.type = 'button';
        b.addEventListener('click', function () { KNOBS.forEach(function (n) { P[n] = PRESETS[k][n] || 0; }); P.hideSoc = false; P.on = true; save(); apply(); build(); });
        pr.appendChild(b);
      });
      box.appendChild(pr);
      KNOBS.forEach(function (k) {
        var row = el('label', 'vq-row');
        row.appendChild(el('span', 'vq-lab', tr(k)));
        var lo = el('span', 'vq-end', tr('less'));
        var r = el('input'); r.type = 'range'; r.min = -2; r.max = 2; r.step = 1; r.value = P[k];
        r.setAttribute('aria-label', tr(k));
        r.addEventListener('input', function () { P[k] = clamp(+r.value); save(); apply(); });
        var hi = el('span', 'vq-end', tr('more'));
        var w = el('span', 'vq-range'); w.appendChild(lo); w.appendChild(r); w.appendChild(hi);
        row.appendChild(w); box.appendChild(row);
      });
      // país
      var cr = el('label', 'vq-row'); cr.appendChild(el('span', 'vq-lab', tr('country')));
      var sel = el('select', 'vq-sel');
      var codes = ['ar', 'uy', 'cl', 'py', 'bo', 'pe', 'co', 've', 'ec', 'mx', 'cr', 'cu', 'do', 'es', 'pt', 'br', 'fr', 'be', 'ch', 'ca', 'de', 'at', 'it', 'gb', 'ie', 'us', 'ma', 'dz', 'tn', 'eg', 'sa', 'ae', 'jp', 'in'];
      if (P.country && codes.indexOf(P.country) < 0) codes.unshift(P.country);
      var dn = null; try { dn = new Intl.DisplayNames([document.documentElement.lang || LANG], { type: 'region' }); } catch (e) {}
      var o0 = el('option', null, tr('none')); o0.value = ''; sel.appendChild(o0);
      codes.map(function (c) { var n = c.toUpperCase(); try { n = dn ? dn.of(c.toUpperCase()) : n; } catch (e) {} return [c, n]; })
        .sort(function (a, b) { return a[1].localeCompare(b[1]); })
        .forEach(function (c) { var o = el('option', null, c[1] + ' (.' + (LOCAL_TLD[c[0]] || c[0]) + ')'); o.value = c[0]; if (c[0] === P.country) o.selected = true; sel.appendChild(o); });
      sel.addEventListener('change', function () { P.country = sel.value; save(); apply(); });
      cr.appendChild(sel); box.appendChild(cr);
      // casillas
      [['hideSoc', 'hideSoc'], ['tags', 'tags'], ['on', 'on']].forEach(function (c) {
        var l = el('label', 'vq-check'); var i = el('input'); i.type = 'checkbox'; i.checked = !!P[c[0]];
        i.addEventListener('change', function () { P[c[0]] = i.checked; save(); apply(); });
        l.appendChild(i); l.appendChild(document.createTextNode(' ' + tr(c[1]))); box.appendChild(l);
      });
      // listas
      [['hide', 'blocked'], ['boost', 'boosted']].forEach(function (c) {
        var p = el('p', 'vq-small'); p.appendChild(document.createTextNode(tr(c[1]) + ': '));
        if (!P[c[0]].length) p.appendChild(document.createTextNode(tr('empty')));
        P[c[0]].forEach(function (s) {
          var b = el('button', 'vq-pill vq-x', s + ' ✕'); b.type = 'button'; b.title = tr('remove');
          b.addEventListener('click', function () { P[c[0]] = P[c[0]].filter(function (x) { return x !== s; }); save(); apply(); build(); });
          p.appendChild(b);
        });
        box.appendChild(p);
      });
      var foot = el('div', 'vq-presets');
      var rs = el('button', 'vq-pill', tr('reset')); rs.type = 'button';
      rs.addEventListener('click', function () { localStorage.removeItem('vq-algo'); P = load(); showHidden = false; apply(); build(); });
      var cl = el('button', 'vq-pill', tr('close')); cl.type = 'button';
      cl.addEventListener('click', function () { box.hidden = true; btn.setAttribute('aria-expanded', 'false'); });
      foot.appendChild(rs); foot.appendChild(cl); box.appendChild(foot);
      box.appendChild(el('p', 'vq-small', tr('noAds') + ' ' + tr('credit')));
    }
  }

  var started = false;
  function start() {
    try {
      collect();
      if (!items.length) { if (window.console) console.info('VeriQuaes algoritmo: sin resultados para analizar'); return; }
      if (!started) { panel(); started = true; }
      apply();
    } catch (e) { if (window.console) console.error('VeriQuaes algoritmo:', e); }
  }
  // primero se muestra todo con los datos propios; cuando llega la lista de rastreadores, se actualiza
  function boot() {
    start();
    getDB(function () {
      if (!started) return;
      items.forEach(function (it) { var d = dbOf(it.host); it.trk = d ? d[0] : null; it.type = typeOf(it.host, d, it.url); });
      apply();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
