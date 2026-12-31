// Funciona sem internet: abre do cache e busca a versão nova por trás (vale na próxima abertura).
const CACHE = "sola-11";
const ARQ = ["./", "app.css", "devocionais.js", "cartoes.js", "aprofundar.js", "shorts.js", "series.js", "familia.js", "mais.js", "habitos.js", "oracoes.js", "episodios.js", "data/cruzadas.json", "voz.js", "voz/lista.txt", ...["ceu", "delft", "efeso", "leitora", "lutero", "lutero-estudo", "paulo", "tempestade", "teses"].map(x => `pinturas/${x}.jpg`), "base.js", "cenarios.js", "feed.js", "telas.js", "manifest.webmanifest", "data/biblia.json", "data/mcheyne.json", "icones/192.png", "icones/180.png", ...["400-normal", "400-italic", "500-normal", "600-normal"].map(x => `fontes/eb-garamond-latin-${x}.woff2`)];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQ)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("sola-") && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin || /\/videos\/|\.mp3$/.test(e.request.url)) return;   // vídeos e voz vêm direto da rede
  e.respondWith(caches.open(CACHE).then(async c => {
    const tem = await c.match(e.request, { ignoreSearch: true });
    if (tem && e.request.url.includes("/data/")) return tem;
    const rede = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!tem) return rede;
    e.waitUntil(rede.catch(() => { })); return tem;
  }));
});
