// Índice de VeriQuaes: casi todo son archivos fijos, que Cloudflare entrega sin pasar por acá.
// Este código solo responde /estado.json. Sale APAGADO: se enciende en el panel de Cloudflare con la variable ACTIVO = si.
// Con "no", o si se borra la variable, el buscador manda todo a Brave desde la búsqueda siguiente. No guarda ni registra nada.
const VERSION = '2026-12', IDIOMAS = ['es', 'en', 'pt', 'fr', 'de'];
export default {
  async fetch(pedido, env) {
    if (new URL(pedido.url).pathname !== '/estado.json') return env.ASSETS.fetch(pedido);
    const activo = /^s[ií]$/i.test(String(env.ACTIVO || '').trim());
    return new Response(JSON.stringify({ activo, idiomas: IDIOMAS, version: VERSION }), {
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'access-control-allow-origin': '*', 'x-content-type-options': 'nosniff' }
    });
  }
};
