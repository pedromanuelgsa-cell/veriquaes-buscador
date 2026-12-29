// Buscador del índice propio. Corre entero en el navegador: al servidor solo se le piden "cajones" numerados, nunca la búsqueda.
export const VACIAS=Object.fromEntries(Object.entries({
es:'a al algo ante como con cual cuales cuando de del desde donde e el ella ellos en entre era es esa ese eso esta este esto fue ha hay la las le les lo los mas me mi muy ni no nos o para pero por que quien se ser si sin sobre son su sus te tu un una uno unos unas y ya yo',
en:'a an and are as at be been but by can did do does for from had has have he her his how i if in into is it its me my no not of on or our she so than that the their them then there these they this to was we were what when where which who why will with you your',
fr:'a au aux avec c ce ces cette comme d dans de des du elle elles en est et etait eu il ils j je l la le les leur leurs lui m ma mais me mes mon n ne nos notre nous on ont ou par pas plus pour qu que quel quelle quelles quels qui s sa se ses si son sont sur t ta te tes ton tu un une vos votre vous y',
pt:'a ao aos as com como da das de do dos e ela elas ele eles em entre era essa esse esta este eu foi ha isso isto ja la lhe mais mas me meu minha muito na nao nas nem no nos nossa nosso o os ou para pela pelas pelo pelos por porque qual quais quando que quem se sem ser seu sua seus suas sobre sao tem tu um uma umas uns voce voces',
de:'ab aber als am an auf aus bei bin bis das dass dein dem den der des die du durch ein eine einem einen einer eines er es fur hat haben ich ihr im in ins ist kann man mein meine mit nach nicht noch oder sein sich sie sind so uber um und uns unser unter vom von vor wann war warum was welche welcher welches wer wie wir wird wo wurde zu zum zur'
}).map(([k,v])=>[k,new Set(v.split(' '))]));
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export function raiz(w,l){
  if(/^\d+$/.test(w)||w.length<4)return w;
  if(l=='es'&&w.length>5&&w.endsWith('es')&&'nrldzj'.includes(w.at(-3)))return w.slice(0,-2);
  if(l=='fr'&&w.length>4&&w.endsWith('aux'))return w.slice(0,-3)+'al';
  if(l=='en'){if(w.length>4&&w.endsWith('ies'))return w.slice(0,-3)+'y';if(/(ss|us|is)$/.test(w))return w}
  if(l=='pt'){if(w=='pais')return w;if(w.length>4){if(/(oes|aes)$/.test(w))return w.slice(0,-3)+'ao';if(/[ae]is$/.test(w))return w.slice(0,-2)+'l';
    if(w.endsWith('ns'))return w.slice(0,-2)+'m';if(/[rz]es$/.test(w))return w.slice(0,-2)}}
  if(l=='de'){w=w.replace(/ß/g,'ss');return w.length>5&&w.endsWith('en')?w.slice(0,-2):w.length>4&&/(e|[^s]s)$/.test(w)?w.slice(0,-1):w}
  if(w.endsWith('s')||(l=='fr'&&w.length>4&&w.endsWith('x')))return w.slice(0,-1);
  return w}
export const palabras=(s,l)=>(norm(s).match(/[\p{L}\p{N}]+/gu)||[]).filter(w=>!VACIAS[l].has(w)&&w.length<31).map(w=>raiz(w,l));
const enc=new TextEncoder();
export function fnv(s){let h=2166136261;for(const b of enc.encode(s))h=Math.imul(h^b,16777619)>>>0;return h>>>0}
const cache=new Map();
// Palabras de un idioma que en otro son comunes ("Die Hard", "war", "man"): solas no prueban nada.
const ENGANA={de:new Set('uber die war man was hat am an in so bin um es er bei des den dem mit'.split(' ')),en:new Set('a as me no on or do he i in is so an we but his can did my'.split(' ')),fr:new Set('plus a on or son sa ma mon ton sur par pas est tu ta te me c d j l m n s t y'.split(' ')),pt:new Set('a as do da no dos das e o em sem ser tem ha ja la mas'.split(' ')),es:new Set('a al me mi no e o son te tu un y ha son'.split(' '))};
export function idioma(q,def='es'){ // por palabras típicas; empate o ninguna pista → idioma de la persona
  const w=norm(q).match(/[\p{L}]+/gu)||[],p={es:0,en:0,fr:0,pt:0,de:0};
  for(const l in p){for(const x of w)if(VACIAS[l].has(x)&&(l==def||!ENGANA[l].has(x)))p[l]++;if(l==def)p[l]+=.5}
  if(/[ñ¿¡]/.test(q))p.es+=3;if(/[œèùîû]|(^|\s)([ldjnscm]|qu)['’]\p{L}/iu.test(q))p.fr+=2;if(/[çê]/i.test(q)){p.fr+=1;p.pt+=1}if(/[ãõ]/i.test(q))p.pt+=3;if(/(^|\s)é(\s|$)/i.test(q))p.pt+=3;if(/[äöüß]/i.test(q))p.de+=2;
  const o=Object.entries(p).sort((a,b)=>b[1]-a[1]);return o[0][1]>o[1][1]?o[0][0]:def}
// Búsquedas que piden algo del momento, comprar, entrar a una cuenta o usar una herramienta: un índice que se renueva cada tanto no las resuelve bien.
const AHORA=/\b(hoy|ahora|noticias?|clima|pronostico|precios?|cotizacion|dolar|horarios?|venta|alquiler|comprar|barat[oa]s?|mejor(es)?|vuelos?|turnos?|20[2-9]\d|today|now|news|weather|forecast|prices?|cheap|buy|deals?|flights?|login|sign in|reviews?|best|near me|schedule|aujourd hui|actualites?|meteo|prix|horaires?|vendre|louer|acheter|pas cher|meilleur(e?s?)|vols?|connexion|recettes?|recetas?|recipes?|dernier(e?s?)|proxim[oa]s?|next|prochaine?s?|resultados?|results?|resultats?|en vivo|live|en direct|score|partidos?|cerca|horoscopos?|horoscopes?|telefono|direccion|address|telephone|adresse)\b/;
const HERRAMIENTA=/\b(generador|traductor|traducir|conversor|convertir|calculadora|calcular|descargar|generator|translat(e|or)|convert(er)?|calculator|download|generateur|traduct(ion|eur)|traduire|convertisseur|convertir|calculatrice|calculer|telecharger|gratis|free|gratuit|online|en linea|en ligne|pdf|plantilla|template|modele)\b/;
// Lo mismo, solo para búsquedas en ese idioma (en otro, la palabra puede ser inocente: "ágora", "Tempo").
const AHORA_L={en:/\b(tickets?|hotels?|jobs?|stocks?|tonight|tomorrow|scores?|opening hours|open now|for sale|for rent|rent|salary|coupons?|release date|season|episodes?|vs)\b/,
  fr:/\b(billets?|hotels?|emplois?|bourse|demain|ce soir|programme tv|a vendre|location|salaire|promo|saison|episodes?|calendrier|classement|heures d ouverture)\b/,
  pt:/\b(hoje|agora|amanha|noticias?|previsao|clima|tempo|cotacao|dolar|horarios?|precos?|valor|quanto custa|comprar|venda|alugar|aluguel|barat[oa]s?|promocao|cupom|melhor(es)?|voos?|passagens?|hote(l|is)|receitas?|proxim[oa]s?|resultados?|ao vivo|jogos?|placar|tabela|escalacao|perto|telefone|endereco|cep|vagas?|empregos?|salario|boleto|segunda via|consultar?|inscricao|calendario|temporada|episodios?|lancamento|loterias?|mega sena|bicho)\b/,
  de:/\b(heute|jetzt|morgen|nachrichten|wetter\p{L}*|vorhersage|preise?|kosten|kostet|kurs|kaufen|verkaufen|mieten|gunstige?[nrs]?|billige?[nrs]?|beste[nrs]?|test|vergleich|fluge?|hotels?|tickets?|angebote?|rezepte?|nachste[nrs]?|ergebnisse?|live|liveticker|spielplan|tabelle|spiel|spiele|offnungszeiten|fahrplan|verspatung|nahe|telefon(nummer)?|adresse|postleitzahl|plz|stellenangebote|jobs?|gehalt|termine?|kalender|feiertage|ferien|staffel|folgen?|lotto\p{L}*|lottozahlen|prospekt|gutschein|horoskop)\b/u};
const HERR_L={pt:/\b(gerador|tradutor|traduzir|conversor|converter|calculadora|calcular|baixar|gratuito|gratis|modelo|on ?line)\b/,de:/\b(generator|ubersetzer|ubersetzung|ubersetzen|umrechner|umrechnen|(taschen)?rechner|berechnen|herunterladen|download|kostenlos(e|es|er|en)?|vorlagen?|muster|online)\b/};
const pide1=(s,l)=>AHORA.test(s)||!!AHORA_L[l]?.test(s),pide2=(s,l)=>HERRAMIENTA.test(s)||!!HERR_L[l]?.test(s);
// Palabras que solo dicen "quiero entrar a…": se sacan para reconocer el sitio.
const ENTRAR=/\b(iniciar sesion|inicio de sesion|ingresar|entrar|acceso|mi cuenta|sitio oficial|pagina oficial|sitio web|pagina web|log ?in|sign ?in|my account|official (web ?)?site|website|se connecter|connexion|mon compte|espace client|site officiel|site web|site internet|entrar|fazer login|minha conta|site oficial|pagina oficial|anmelden|einloggen|mein konto|offizielle (web)?seite|webseite|homepage)\b/g;
const compacta=s=>norm(s).replace(/[^\p{L}\p{N}]/gu,'');
// Sitio oficial: devuelve la ficha solo si el nombre no se presta a confusión. E = páginas del índice que se llaman justo así.
export async function sitio(q,l,traer){
  const n=norm(q).replace(/^\s*(https?:\/\/)?(www\.)?/,'').replace(/\/+\s*$/,''),lim=n.replace(ENTRAR,' ').trim(),pidio=lim!=n.trim(),c=compacta(lim||n);
  if(c.length<2)return null;
  const b=await traer(`${l=='es'?'':l+'/'}s/${fnv(c)%256}.json`);if(!Object.hasOwn(b,c))return null;
  const [U,t,T,niv]=b[c];return{u:U[l]||U[''],t,T,niv,pidio,varias:(lim.match(/[\p{L}\p{N}]+/gu)||[]).length>1,dominio:/\.[a-z]{2,}$/.test(lim),q:lim||n}}
// Decide bajando una sola ficha (la primera); `completar()` baja las demás. Así, si no alcanza, casi no se gastan datos.
export async function buscar(q,l,traer,k=10){
  const m=await traer(`${l}/meta.json`),ws=[...new Set(palabras(q,l))].slice(0,8);
  if(!ws.length)return{res:[],alcanza:false,motivo:'sin palabras',completar:async()=>{}};
  const pide=f=>{if(!cache.has(f)){cache.set(f,traer(f));if(cache.size>200)cache.delete(cache.keys().next().value)}return cache.get(f)};
  const toma=async w=>{const c=await pide(`${l}/t/${fnv(w)%m.partes}.gz`);return Object.hasOwn(c,w)?c[w]:null},N=ws.length;
  const [E,...L]=await Promise.all(['='+[...ws].sort().join(' '),...ws].map(toma)); // E: páginas que se llaman justo así
  const idf=L.map(x=>Math.log(1+m.n/((x?x[0]:0)+1))),tot=idf.reduce((a,b)=>a+b,0),S=new Map(),X=new Set();
  if(E){let d=0;E[1].forEach((x,j)=>{d+=x;X.add(d);S.set(d,[E[2][j]>>3,0,0])})}
  // por página: [puntos, cobertura, cobertura en el título]
  L.forEach((x,i)=>{if(!x)return;let d=0;for(let j=0;j<x[1].length;j++){d+=x[1][j];const e=S.get(d)||[0,0,0];e[0]+=x[2][j]>>3;e[1]+=idf[i];if(x[2][j]&1)e[2]+=idf[i];S.set(d,e)}});
  const c=[...S].map(([d,[s,c,n]])=>{const ex=X.has(d);c=ex?1:c/tot;n/=tot;return{d,cob:c,enT:n,ex,s:s*c*c*(1+n)*(ex?1.8:1)}}).sort((a,b)=>b.s-a.s).slice(0,k+3);
  // De las que se llaman justo así, la más enlazada va primera; "clara" si tiene al menos 4 veces más enlaces que la segunda.
  let clara=true,top=null;
  if(E){let d=0;const P=E[1].map((x,j)=>[d+=x,E[2][j]>>3]).sort((a,b)=>b[1]-a[1]),paso=2.5*Math.log(1+(m.n-E[0]+.5)/(E[0]+.5))*.2;
    top=P[0][0];if(P[1])clara=P[1][1]<511&&P[0][1]-P[1][1]>=paso*Math.log(4);
    const i=c.findIndex(z=>z.d==top);if(i>=0)c.unshift(...c.splice(i,1));else c.unshift({d:top,cob:1,enT:0,ex:true,s:0})}
  // Las primeras m.pop fichas (las más enlazadas) van de a m.d1 por archivo; el resto, de a m.docs.
  const pop=m.pop||0,lugar=d=>d<pop?[Math.floor(d/m.d1),d%m.d1]:[(pop?pop/m.d1:0)+Math.floor((d-pop)/m.docs),(d-pop)%m.docs];
  const ficha=async z=>{const [f,i]=lugar(z.d);[z.u,z.t,z.x]=(await pide(`${l}/d/${f}.gz`))[i]};
  if(c[0])await ficha(c[0]);
  const res=c.slice(0,1);
  const completar=async(n=k)=>{const g=c.slice(0,n+3);await Promise.all(g.map(z=>z.u?0:ficha(z)));
    const vis=new Set();res.splice(0,res.length,...g.filter(z=>{const t=norm(z.t);if(vis.has(t))return false;vis.add(t);return true}).slice(0,n))};
  const r=res[0],sq=norm(q).replace(/['’]/g,' '),ahora=pide1(sq,l),herr=pide2(sq,l);
  // ¿Alcanza lo nuestro? Solo si hay una página que se llama justo como lo buscado y no se confunde con otra. Ante la duda, a Brave.
  const ini=sq.replace(/^[^\p{L}]+/u,''),como=/^(como|how|comment|wie)\b/.test(ini),quien=/^(quien|who|qui|quem|wer)\b/.test(ini)&&/ (de|del|of|du|des|the|la|le|do|da|dos|das|der|von|vom) /.test(ini);
  const alcanza=!!r&&r.ex&&clara&&!ahora&&!herr&&!como&&!quien;
  return{res,completar,alcanza,exacta:r&&r.ex?r.t:null,clara,iguales:E?E[0]:0,motivo:!r?'nada':ahora?'pide algo del momento':herr?'pide una herramienta':como?'pide un paso a paso':!r.ex?'no es exacto':!clara?'nombre con varios significados':quien?'pide una persona':'es justo eso',palabras:ws}}
// La página exacta describe un sitio, empresa o servicio que no está en la lista: seguramente se quiere entrar ahí, no leer sobre eso.
const SERVICIO=/\b(sitio web|pagina web|portal|plataforma|red social|tienda|banco|periodico|diario|aerolinea|empresa|compania|supermercados?|streaming|aplicacion|software|cadena de|tiendas|corporacion|mercado en linea|comercio electronico|multinacional|correo electronico|grandes almacenes|operador|app|store|chain of|chaine de|magasins?|web ?site|platform|social (network|media)|online|e-commerce|bank|newspaper|airline|company|retailer|corporation|site web|site internet|plateforme|reseau social|banque|quotidien|compagnie|entreprise|enseigne|marque|brand|marca|rede social|lojas?|jornal|varejista|companhia|aplicativo|varejo|unternehmen|konzern|plattform|soziales netzwerk|handelskette|supermarktkette|webseite|onlineshop|versandhaus|tageszeitung|fluggesellschaft|kreditinstitut|einzelhand\p{L}*|mobel\p{L}*)\b|\.(com|org|net|fr|es|ar|br|pt|de)\b/u;
// Idioma automático: el que delatan las palabras o, si no, el de la persona.
export async function buscarAuto(q,def,traer,k=10,fijo=''){const r=await decidir(q,def,traer,{fijo});await r.completar(k);return r}
// Lo mismo sin bajar las demás fichas. `idiomas`: los que están activos. `rapido`: si ya se sabe que no alcanza, ni baja el índice.
export async function decidir(q,def,traer,{fijo='',idiomas=['es','en','pt','fr','de'],rapido=false,comun=null,pais}={}){const k=10,nada=m=>({res:[],alcanza:false,motivo:m,completar:async()=>{}});
  const l=fijo||idioma(q,def);
  if(!idiomas.includes(l))return nada('idioma sin índice');
  // Lo que más se busca tiene respuesta preparada (comun.js): va primero.
  const [C,S]=await Promise.all([comun&&l=='es'?comun(q,traer,pais).catch(()=>null):null,sitio(q,l,traer).catch(()=>null)]);
  if(C)return{...nada('respuesta preparada'),alcanza:true,comun:C,l};
  if(S){ // ¿el sitio es lo que se busca? Dominio escrito; la página más conocida con ese nombre es la del sitio;
  // o marca de varias palabras igual a un dominio muy enlazado (A) o sin otra página con ese nombre (Mont Blanc, Marie Curie no entran).
    const r=await buscar(S.q,l,traer,k);r.l=l;
    const mismo=r.exacta&&Object.values(S.T).some(t=>norm(t)==norm(r.exacta))&&r.clara;
    if(S.dominio||S.niv=='M'||mismo||(S.varias&&(S.niv=='A'||S.niv=='a'&&!r.exacta))||(!r.exacta&&S.niv!='b'&&S.pidio))
      return Object.assign(r,{sitio:{u:S.u,t:S.t},alcanza:true,motivo:'sitio oficial'})}
  if(rapido){const s=norm(q).replace(/['’]/g,' ');if(pide1(s,l)||pide2(s,l))return nada('pide algo del momento o una herramienta')}
  const frena=r=>{
    // Se encontró solo por un apodo ("mate" → Matemáticas): puede no ser lo que se busca.
    if(r.alcanza){const T=new Set(palabras(r.res[0].t,r.l));if(!r.palabras.every(w=>T.has(w))){r.alcanza=false;r.motivo='la página se llama distinto'}}
    // Una sola palabra: tiene que estar tal cual, no parecida ("mars" → Mar). Y si el título aclara algo que no se pidió ("Cold War (película)"), hay otros sentidos.
    if(r.alcanza){const t=norm(r.res[0].t),w=norm(q).match(/[\p{L}\p{N}]+/gu)||[],pr=(t.match(/\(([^)]*)\)\s*$/)||[])[1];
      const suelta=r.palabras.length==1&&!w.some(x=>x.length>1&&!VACIAS[r.l].has(x)&&(t.match(/[\p{L}\p{N}]+/gu)||[]).includes(x));
      if(suelta||(pr&&!norm(q).includes(pr))){r.alcanza=false;r.motivo=suelta?'la página se llama distinto':'nombre con varios significados'}}
    // El acento final cambia la palabra ("manga" → Mangá, "papa" → Papá): si varias páginas se llaman así, no se sabe cuál.
    if(r.alcanza&&r.palabras.length==1&&r.iguales>1){const t=r.res[0].t.replace(/ \(.*/,'').toLowerCase().normalize('NFC'),w=q.trim().toLowerCase().normalize('NFC');if(t!=w&&norm(t)==norm(w)&&t.at(-1)!=w.at(-1)){r.alcanza=false;r.motivo='nombre con varios significados'}}
    // El mismo nombre es también un sitio conocido (Decathlon, el deporte o la tienda).
    if(r.alcanza&&S&&S.niv!='b'){r.alcanza=false;r.motivo='también es el nombre de un sitio'}
    if(r.alcanza&&(/\.[a-z]{2,}\/?$/.test(norm(q).trim())||SERVICIO.test(norm(r.res[0].t+' '+r.res[0].x.slice(0,90))))){r.alcanza=false;r.motivo='parece un sitio que no tenemos'}return r};
  // Un solo idioma por búsqueda: probar los demás gastaría datos y tiempo antes de seguir en Brave.
  const r=await buscar(q,l,traer,k);r.l=l;return frena(r)}
