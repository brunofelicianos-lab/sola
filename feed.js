// Feed vertical em tela cheia.
const ICONES = {
  coracao: '<path d="M12 20.5S3.5 15.6 3.5 9.3A4.8 4.8 0 0 1 12 6.4a4.8 4.8 0 0 1 8.5 2.9c0 6.3-8.5 11.2-8.5 11.2Z"/>',
  salvar: '<path d="M6 3.5h12v17l-6-4.6-6 4.6z"/>', nota: '<path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19z"/><path d="M14 6.5 17.5 10"/>',
  enviar: '<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 13v7.5h14V13"/>', livro: '<path d="M12 6.5C10 4.8 7 4.3 3.5 4.5v14c3.5-.2 6.5.3 8.5 2 2-1.7 5-2.2 8.5-2v-14C17 4.3 14 4.8 12 6.5Zm0 0v14"/>',
  feed: '<rect x="6" y="3.5" width="12" height="17" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z"/>', hoje: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
  plano: '<rect x="4" y="5" width="16" height="15.5" rx="2"/><path d="M4 10h16M8.5 3v4M15.5 3v4M9 15l2 2 4-4"/>', estudo: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M9.5 11h6M9.5 14.5h6M9.5 18h3.5"/>',
  som: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', mudo: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',
  volta: '<path d="M14.5 5.5 8 12l6.5 6.5"/>', vai: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>', busca: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
  ajuste: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', diario: '<path d="M6 3.5h12.5v17H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM8.5 3.5v17M12 8.5h3.5"/>', cerebro: '<path d="M12 6.5a3 3 0 0 0-5.6-1.2A3.2 3.2 0 0 0 4 9.8a3.4 3.4 0 0 0 .6 5A3.2 3.2 0 0 0 9 18.7a3 3 0 0 0 3-1.7zM12 6.5a3 3 0 0 1 5.6-1.2A3.2 3.2 0 0 1 20 9.8a3.4 3.4 0 0 1-.6 5 3.2 3.2 0 0 1-4.4 3.9 3 3 0 0 1-3-1.7z"/>', certo: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', lixo: '<path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[n]}</svg>`;
const ROTULO = { verso: "Versículo", quiz: "Você lembra?", onde: "De onde é?", cena: "Cena", pergunta: "Para meditar", devocional: "Devocional", catecismo: "Breve Catecismo", oracao: "Um minuto de oração", lembranca: "Você curtiu", plano: "Leitura do plano", palavra: "No original", contexto: "Por trás do texto", video: "Pregação", short: "Short do YouTube", memo: "Memorizar", serie: "Série" };
const PESO = { video: 3.6, short: 3.6, palavra: 3.6, contexto: 3.4, verso: 3.6, quiz: 1.7, onde: 1.1, cena: 2.4, pergunta: 1.1, devocional: 1, catecismo: 1.1, oracao: 1.6, lembranca: .8 };
const LINGUA = { h: "hebraico", g: "grego", a: "aramaico" }, RIOS = ["rio1", "rio2"], ABERTURA = ["video", "palavra", "devocional", "contexto"];
const NOMES_CEN = Object.keys(CENARIOS);

const feed = $("#feed"), cartoes = new Map();
let ativo = null, ultTipo = "", ultCen = "", nCartoes = 0;

// Sorteia sem repetir o que apareceu há pouco (lembra entre uma visita e outra)
function inedito(tipo, lista, chave) {
  const v = S.vistos[tipo] ||= [], corte = Math.floor(lista.length * .75);
  const livres = lista.filter(x => !v.includes(chave(x)));
  const x = sorteia(livres.length ? livres : lista); v.push(chave(x)); if (v.length > corte) v.splice(0, v.length - corte);
  return x;
}
function curtidasPorTipo() { const n = {}; for (const [id] of vivos(S.curtidas)) { const t = id.split(":")[0]; n[t] = (n[t] || 0) + 1; } return n; }

// Versículo para rever hoje que ainda não esteja nos cartões à frente
const proximoMemo = () => paraRever().find(([k]) => ![...cartoes.values()].some(c => c.memo === k && !c.feito));
const faltaEpisodio = () => { const a = episodioDeHoje(); return a && ![...cartoes.values()].some(c => c.serie === a.s.id && c.ep === a.p.i); };
function proximoTipo() {
  const ab = ABERTURA[nCartoes]; if (ab && !(nCartoes === 2 && faltaEpisodio()) && !(ab === "devocional" && S.diario[dataISO()]?.ok) && !(ab === "video" && !navigator.onLine)) return ab;
  const p = planoHoje();
  if (nCartoes >= 2 && faltaEpisodio()) return "serie";
  if (nCartoes % 6 === 4 && proximoMemo()) return "memo";
  if ((nCartoes === 5 || nCartoes % 14 === 13) && p && p.cal >= 0 && !p.completo(p.hoje)) return "plano";
  const gosto = curtidasPorTipo(), op = Object.entries(PESO).filter(([t]) => t !== ultTipo && (t !== "video" || navigator.onLine) && (t !== "short" || navigator.onLine && vivos(S.shorts).length) && (t !== "lembranca" || (nCartoes > 6 && vivos(S.curtidas).some(([id]) => id.startsWith("verso:")))));
  const peso = ([t, w]) => w * (1 + Math.min(gosto[t] || 0, 20) / 20 * 1.5);     // quanto mais curtidas, mais aparece
  let r = Math.random() * op.reduce((s, o) => s + peso(o), 0);
  for (const o of op) if ((r -= peso(o)) <= 0) return o[0];
  return "verso";
}

function criaCartao(tipo) {
  const c = { tipo };
  if (["verso", "quiz", "onde", "lembranca"].includes(tipo)) {
    const rs = tipo === "lembranca" ? sorteia(vivos(S.curtidas).filter(([id]) => id.startsWith("verso:")))[0].slice(6) : inedito(tipo, tipo === "verso" ? VERSOS : VERSOS.filter(x => textoRef(lerRef(x)).length < 230), x => x);
    c.id = "verso:" + rs; c.ref = lerRef(rs); c.texto = textoRef(c.ref);
    if (tipo === "quiz") {
      const pal = s => s.match(/[\p{L}-]{5,}/gu) || [], minhas = pal(c.texto).filter(p => p !== p.toUpperCase());
      if (!minhas.length) return criaCartao("onde");
      c.certa = sorteia(minhas).toLowerCase(); const ja = new Set([c.certa]);
      const da = new Set(pal(c.texto).map(p => p.toLowerCase()));
      const outras = embaralha(VERSOS).slice(0, 40).flatMap(x => pal(textoRef(lerRef(x)))).filter(p => p !== p.toUpperCase()).map(p => p.toLowerCase()).filter(p => !da.has(p) && p.slice(-1) === c.certa.slice(-1) && Math.abs(p.length - c.certa.length) < 4 && !ja.has(p) && ja.add(p));
      c.op = embaralha([c.certa, ...outras.slice(0, 2)]);
    }
    if (tipo === "onde") { c.certa = LIVROS[c.ref[0]].nome; const o = [...new Set(embaralha(VERSOS).map(x => LIVROS[lerRef(x)[0]].nome))].filter(n => n !== c.certa); c.op = embaralha([c.certa, ...o.slice(0, 3)]); }
  } else if (tipo === "palavra") { const x = inedito(tipo, PALAVRAS, x => x[1]); c.id = "palavra:" + x[1]; c.ref = lerRef(x[4]); c.pal = x; c.titulo = `${x[1]}: ${x[3]}`; c.texto = x[6]; }
  else if (tipo === "contexto") { const x = inedito(tipo, CONTEXTOS, x => x.t); c.id = "contexto:" + x.t; c.ref = lerRef(x.r); c.telas = x.p; c.i = 0; c.titulo = x.t; c.texto = x.p.join(" "); c.fundo = x.f; }
  else if (tipo === "video") { const novo = VIDEOS.find(x => x.ep && !S.vistos.video?.includes(x.a)), x = novo || inedito(tipo, VIDEOS, x => x.a); if (novo) (S.vistos.video ||= []).push(x.a); c.id = "video:" + x.a; c.epi = x.ep; c.ref = lerRef(x.r); c.titulo = c.texto = x.t; c.video = x.a; }
  else if (tipo === "short") { const [id, v] = inedito(tipo, vivos(S.shorts), x => x[0]); c.id = "short:" + id; c.short = id; c.titulo = v.titulo; c.canal = v.canal; c.texto = `${v.titulo}\n${linkShort(id)}`; }
  else if (tipo === "cena") { const x = inedito(tipo, CENAS, x => x[1]); c.id = "cena:" + x[1]; c.ref = lerRef(x[1]); c.texto = x[0]; }
  else if (tipo === "catecismo") { const x = inedito(tipo, CATECISMO, x => x[0]); c.id = "catecismo:" + x[0]; c.n = x[0]; c.texto = x[1]; c.resp = x[2]; }
  else if (tipo === "pergunta") { const i = inedito(tipo, DEVOCIONAIS.map((_, i) => i), x => x), q = 3 + Math.floor(Math.random() * 2), d = DEVOCIONAIS[i]; c.id = `pergunta:${d[1]}:${q}`; c.ref = lerRef(d[1]); c.texto = d[q]; }
  else if (tipo === "oracao" && Math.random() < .7) { const x = inedito("loc", ORAR.filter(x => x[1].length < 360), x => x[0]); c.id = "oracao:" + x[0]; c.loc = c.titulo = x[0]; c.texto = x[1]; }
  else if (tipo === "oracao") { const i = inedito(tipo, DEVOCIONAIS.map((_, i) => i), x => x), d = DEVOCIONAIS[i]; c.id = "oracao:" + d[1]; c.ref = lerRef(d[1]); c.texto = d[5]; }
  else if (tipo === "devocional") { const hoje = !S.diario[dataISO()]?.ok, i = hoje ? devocionalDe(dataISO()) : inedito(tipo, DEVOCIONAIS.map((_, i) => i), x => x), d = DEVOCIONAIS[i]; c.id = "devocional:" + d[1]; c.dev = i; c.hoje = hoje; c.ref = lerRef(d[1]); c.titulo = d[0]; c.texto = d[2]; }
  else if (tipo === "memo") { const k = proximoMemo()[0]; c.id = "memo:" + k; c.memo = k; c.ref = lerRef(k); c.texto = textoRef(c.ref); }
  else if (tipo === "serie") { const { s, p } = episodioDeHoje(), x = s.e[p.i]; c.id = `serie:${s.id}:${p.i}`; c.serie = s.id; c.ep = p.i; c.ref = lerRef(x.r); c.telas = x.p; c.i = 0; c.titulo = x.t; c.texto = x.p.join(" "); c.fundo = s.f; c.q = x.q; }
  else if (tipo === "plano") { const p = planoHoje(), i = p.dias[p.hoje].findIndex((_, i) => !p.feito(p.hoje, i)); c.ref = p.dias[p.hoje][i]; c.chave = p.hoje + ":" + i; c.id = "plano:" + c.chave; c.texto = fmtRef(c.ref); }
  return c;
}

const palavras = t => { let i = 0; return t.split(" ").map(p => `<span style="--i:${i++}">${esc(p)}</span>`).join(" "); };
const tam = n => n < 70 ? "g" : n < 140 ? "m" : n < 260 ? "p" : "pp";
function corpo(c) {
  const ref = c.ref ? `<button class="ref" data-f="abrir">${esc(fmtRef(c.ref))}</button>` : "", h = (t, k = "") => `<p class="fala ${tam(t.length)} ${k}">${palavras(t)}</p>`;
  switch (c.tipo) {
    case "verso": case "lembranca": return h(c.texto) + ref;
    case "palavra": return `<p class="orig" lang="${{ h: "he", g: "el", a: "el" }[c.pal[2]]}">${c.pal[0]}</p><p class="trans"><b>${esc(c.pal[1])}</b> ${esc(c.pal[3])}</p><p class="gancho">${esc(c.texto)}</p><button class="cta" data-f="revelar">Entender a palavra</button><div class="resp" hidden>${explica(c.pal)}</div>`;
    case "memo": return treinoHTML(c.memo);
    case "contexto": case "serie": return `<div class="barras">${c.telas.map(t => `<i style="--d:${(2 + t.length * .062).toFixed(1)}s"><b></b></i>`).join("")}</div><h2 class="nome">${esc(c.titulo)}</h2><div class="telas">${c.telas.map(t => `<div hidden>${h(t)}</div>`).join("")}</div>${c.serie ? `<button class="cta fim-tela" data-f="episodio">Concluir o dia ${c.ep + 1}</button>` : `<button class="cta fim-tela" data-f="abrir">Ler a passagem</button>`}`;
    case "video": if (c.epi) return `<div class="lado"><a class="cta" href="#/episodios/${c.epi}">Ver o episódio</a><button class="cta comsom" data-f="comsom" aria-label="Tocar com som">${ic("som")}Som</button></div>`; return `<h2 class="nome">${esc(c.titulo)}</h2>${ref}<button class="cta comsom" data-f="comsom">${ic("som")}Tocar com som</button>`;
    case "short": return `<div class="tubo"></div><h2 class="nome">${esc(c.titulo)}</h2><p class="canal">${esc(c.canal)}</p><button class="cta comsom" data-f="comsom">${ic("som")}Tocar com som</button>`;
    case "quiz": { const i = c.texto.toLowerCase().search(new RegExp(`(?<![\\p{L}-])${c.certa}(?![\\p{L}-])`, "u")); return `<p class="fala ${tam(c.texto.length)}">${esc(c.texto.slice(0, i))}<b class="lacuna">${"\u2007".repeat(6)}</b>${esc(c.texto.slice(i + c.certa.length))}</p>` + opcoes(c); }
    case "onde": return h(c.texto) + opcoes(c);
    case "cena": return h(c.texto, "cena") + `<button class="cta" data-f="abrir">Ver o que aconteceu</button>`;
    case "catecismo": return `<p class="num">Pergunta ${c.n}</p>` + h(c.texto) + `<button class="cta" data-f="revelar">Mostrar a resposta</button><p class="resp" hidden>${esc(c.resp)}</p>`;
    case "pergunta": return h(c.texto) + `<button class="cta" data-f="anotar">Escrever a resposta</button>` + ref;
    case "oracao": return h(c.texto) + `<button class="cta anel" data-f="orar"><span>Começar</span></button>` + ref;
    case "devocional": return `<h2 class="titulo">${esc(c.titulo)}</h2><p class="trecho">${esc(c.texto.split(/(?<=[.?!]) /).slice(0, 3).join(" "))}</p><button class="cta" data-f="devocional">${c.hoje ? "Fazer o devocional de hoje" : "Ler a passagem"}</button>`;
    case "plano": return `<h2 class="titulo">${esc(c.texto)}</h2><p class="trecho">${esc(PLANOS[S.planoAtivo].nome)}, dia ${+c.chave.split(":")[0] + 1}</p><button class="cta" data-f="ler">Ler agora</button>`;
  }
}
const comTermo = p => { const t = limpo(versosDaRef(lerRef(p[4]))[0][3]), i = t.toLowerCase().indexOf(p[5].toLowerCase()); return `${esc(t.slice(0, i))}<mark>${esc(t.slice(i, i + p[5].length))}</mark>${esc(t.slice(i + p[5].length))}`; };
const explica = p => `<p>${esc(p[7])}</p><blockquote>${comTermo(p)} <cite>${esc(fmtRef(lerRef(p[4])))}</cite></blockquote>`;
const opcoes = c => `<div class="opcoes">${c.op.map(o => `<button data-f="responder" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;

function acrescenta(n = 5) {
  for (let k = 0; k < n; k++) {
    const c = criaCartao(proximoTipo()), el = document.createElement("article");
    const cens = [...NOMES_CEN, ...(navigator.onLine && ["verso", "cena", "pergunta"].includes(c.tipo) ? RIOS : [])].filter(x => x !== ultCen);
    c.cen = c.tipo === "video" ? null : c.short ? "noite" : c.fundo || (c.tipo === "oracao" ? "luz" : sorteia(cens)); c.sem = 1 + Math.floor(Math.random() * 9999);
    ultCen = c.cen; ultTipo = c.tipo; nCartoes++;
    el.className = `cartao t-${c.tipo}${c.serie ? " t-contexto" : c.epi ? " t-epi" : ""}`;
    const on = (g) => S[g][c.id] && !S[g][c.id].x;
    const guardavel = !["plano", "memo"].includes(c.tipo);
    el.innerHTML = `<canvas></canvas>${fundo(c)}<div class="miolo"><p class="selo">${c.serie ? `${esc(SERIES.find(s => s.id === c.serie).nome)}, dia ${c.ep + 1}` : c.epi ? esc(c.titulo) : c.loc ? `Livro de Oração Comum<br>${esc(c.loc)}` : ROTULO[c.tipo]}${c.pal ? ", em " + LINGUA[c.pal[2]] : ""}</p>${corpo(c)}</div>
      <div class="trilho">${guardavel ? `<button data-f="curtir" aria-pressed="${!!on("curtidas")}" aria-label="Curtir">${ic("coracao")}<span>Curtir</span></button>
      <button data-f="salvar" aria-pressed="${!!on("salvos")}" aria-label="Salvar">${ic("salvar")}<span>Salvar</span></button>
      <button data-f="anotar" aria-label="Anotar">${ic("nota")}<span>Anotar</span></button>
      <button data-f="enviar" aria-label="Compartilhar">${ic("enviar")}<span>Enviar</span></button>` : ""}
      ${["verso", "lembranca"].includes(c.tipo) ? `<button data-f="decorar" aria-label="Memorizar este versículo">${ic("cerebro")}<span>Decorar</span></button>` : ""}
      ${c.ref ? `<button data-f="abrir" aria-label="Ler no contexto">${ic("livro")}<span>Ler</span></button>` : ""}</div>`;
    cartoes.set(el, c); if (c.telas) mostraTela(el, 0); preparaVideo(el); feed.append(el); olho.observe(el);
  }
  grava();
}

// Fundo: vídeo, pintura ou cenário desenhado (CENARIOS)
function fundo(c) {
  const v = c.video || (RIOS.includes(c.cen) && "fundo-" + c.cen);
  if (v) return `<video class="fundo" muted loop playsinline preload="none" poster="videos/${v}.jpg" data-src="videos/${v}.mp4"></video>${c.video ? '<div class="tempo"><i></i></div>' : ""}`;
  return CENARIOS[c.cen] ? "" : `<img class="fundo pintura" src="pinturas/${c.cen}.jpg" alt="">`;
}
function preparaVideo(el) {
  const v = $("video", el), c = cartoes.get(el); if (!v || !c.video) return; const b = $(".tempo i", el);
  v.ontimeupdate = () => { b.style.width = v.currentTime / v.duration * 100 + "%"; if (!v.paused) ultimoToque = Date.now(); };
  v.onended = () => { if (S.ajustes.auto && el === ativo && !$("dialog[open]")) passa(1); };
}
async function toca(el) {
  const v = $("video", el), c = cartoes.get(el); if (c.short) return tocaShort(el, c.short); if (!v) return;
  v.loop = !(c.video && S.ajustes.auto); v.muted = !(c.video && S.ajustes.som);
  try { await v.play(); } catch (e) { if (e.name === "NotAllowedError" && !v.muted) { v.muted = true; await v.play().catch(() => { }); } }
  el.classList.toggle("mudo", v.muted);
}
function paraVideo(el) { $("video", el)?.pause(); manda(el, "pauseVideo"); }
const visivel = () => ativo && !document.hidden && !feed.classList.contains("fora") && !$("dialog[open]");
function retoma() { if (!ativo) return; if (visivel()) toca(ativo); else paraVideo(ativo); }
document.addEventListener("visibilitychange", () => { retoma(); if (document.hidden) cala(); });

// Contexto em telas, como os Stories
function mostraTela(el, i) {
  const c = cartoes.get(el), n = c.telas.length; if (i < 0) i = 0; if (i >= n) { if (S.ajustes.auto && !S.ajustes.som) passa(1); return; } c.i = i;
  $$(".telas > div", el).forEach((d, j) => d.hidden = j !== i);
  $$(".barras i", el).forEach((b, j) => b.className = j < i ? "foi" : j === i ? "vez" : "");
  $(".fim-tela", el)?.classList.toggle("on", i === n - 1); if (el === ativo) fala();
}
feed.addEventListener("animationend", e => { if (e.animationName === "enche" && !(S.ajustes.som && (falando || window.speechSynthesis?.speaking))) { const el = e.target.closest(".cartao"); mostraTela(el, cartoes.get(el).i + 1); } });

// ---------- Qual cartão está na tela
const olho = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) ativa(e.target); }, { root: feed, threshold: .6 });
function ativa(el) {
  if (el === ativo) return;
  if (ativo) { ativo.classList.remove("ativo", "pausado"); paraOracao(ativo); paraVideo(ativo); $("iframe", ativo)?.remove(); }
  ativo = el; el.classList.add("ativo");
  const todos = [...feed.children], i = todos.indexOf(el);
  todos.forEach((x, j) => { const cv = x.firstElementChild; if (Math.abs(i - j) > 1) { if (cv.width > 1) cv.width = cv.height = 1; } else pinta(x, true); const v = $("video", x); if (!v) return; if (Math.abs(i - j) > 2) { if (v.src) { v.removeAttribute("src"); v.load(); } } else if (!v.src) { v.src = v.dataset.src; v.preload = j === i + 1 || j === i ? "auto" : "metadata"; } });
  retoma();
  if (i >= todos.length - 4) acrescenta();
  fala();
}
const parado = matchMedia("(prefers-reduced-motion: reduce)");
function pinta(el, nova) {
  const cv = el.firstElementChild, c = cartoes.get(el); if (!CENARIOS[c.cen]) return; const w = el.clientWidth, h = el.clientHeight; if (!w) return;
  const k = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(w * k), H = Math.round(h * k);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } else if (nova && el !== ativo) return;
  const g = cv.getContext("2d"); g.setTransform(k, 0, 0, k, 0, 0); CENARIOS[c.cen](g, w, h, performance.now() / 1000, c.sem);
}
let quadro = 0;
function anima() { requestAnimationFrame(anima); if (++quadro % 2 || document.hidden || !ativo || parado.matches || feed.classList.contains("fora")) return; pinta(ativo); }
requestAnimationFrame(anima);
addEventListener("resize", () => { if (ativo) { ativo.scrollIntoView(); for (const x of [ativo.previousElementSibling, ativo, ativo.nextElementSibling]) if (x) pinta(x, true); } });
function passa(n) { const a = n > 0 ? ativo?.nextElementSibling : ativo?.previousElementSibling; a?.scrollIntoView({ behavior: parado.matches ? "auto" : "smooth" }); }
addEventListener("keydown", e => {
  if (feed.classList.contains("fora") || $("dialog[open]") || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (["ArrowDown", "PageDown", "j"].includes(e.key)) { e.preventDefault(); passa(1); }
  if (["ArrowUp", "PageUp", "k"].includes(e.key)) { e.preventDefault(); passa(-1); }
  if (e.key === "l" && ativo) curte(ativo);
});

// ---------- Leitura em voz alta: gravação, ou a voz do aparelho quando não houver
let vez = 0;
function cala() { vez++; calaVoz(); window.speechSynthesis?.cancel(); }
function fala() {
  cala(); if (!S.ajustes.som || !ativo || document.hidden || feed.classList.contains("fora")) return;
  const c = cartoes.get(ativo), minha = vez; if (c.video || c.short) return;
  const ps = partes(c, ativo.classList.contains("aberto"));
  const fim = () => {
    if (minha !== vez || $("dialog[open]")) return;
    if (c.telas && c.i < c.telas.length - 1) return mostraTela(ativo, c.i + 1);
    if (!S.ajustes.auto) return; if (c.telas) return passa(1);
    if (["verso", "lembranca", "cena", "devocional"].includes(c.tipo)) setTimeout(() => minha === vez && passa(1), 1500);
  };
  if (falaPartes(ps, fim) || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(ps.join(" ").replace(/SENHOR/g, "Senhor")); u.lang = "pt-BR"; u.rate = .95;
  const vz = speechSynthesis.getVoices().filter(v => /^pt[-_]BR/i.test(v.lang)); u.voice = vz.find(v => /premium|enhanced|luciana|google/i.test(v.name + v.voiceURI)) || vz[0] || null;
  u.onend = fim;
  speechSynthesis.speak(u);
}
function botaoSom() { const b = $("#som"); b.innerHTML = ic(S.ajustes.som ? "som" : "mudo"); b.setAttribute("aria-pressed", S.ajustes.som); b.setAttribute("aria-label", S.ajustes.som ? "Desligar o som" : "Ligar o som"); }

// ---------- Ações
function alterna(grupo, el, forcar) {
  const c = cartoes.get(el), on = forcar ?? !(S[grupo][c.id] && !S[grupo][c.id].x);
  S[grupo][c.id] = { t: Date.now(), tipo: c.tipo, titulo: c.titulo || c.texto, ref: c.ref ? fmtRef(c.ref) : "", ...(on ? {} : { x: 1 }) };
  $(`[data-f=${grupo === "curtidas" ? "curtir" : "salvar"}]`, el)?.setAttribute("aria-pressed", on); grava(); return on;
}
function curte(el, x, y) {
  if (["plano", "memo"].includes(cartoes.get(el).tipo)) return;
  const on = alterna("curtidas", el, x != null ? true : undefined); if (!on) return;
  navigator.vibrate?.(12);
  const h = document.createElement("div"); h.className = "estouro"; h.innerHTML = ic("coracao"); const r = el.getBoundingClientRect();
  h.style.left = (x != null ? x - r.left : r.width / 2) + "px"; h.style.top = (y != null ? y - r.top : r.height / 2) + "px"; el.append(h); setTimeout(() => h.remove(), 900);
}
function responde(el, b) {
  const c = cartoes.get(el); if (c.feito) return; c.feito = true; const ok = b.dataset.o === c.certa;
  S.quiz.total++; if (ok) S.quiz.certas++; grava(); navigator.vibrate?.(ok ? 15 : [30, 40, 30]);
  for (const o of $$(".opcoes button", el)) { o.disabled = true; if (o.dataset.o === c.certa) o.classList.add("certa"); else if (o === b) o.classList.add("errada"); }
  const l = $(".lacuna", el); if (l) { l.textContent = c.certa; l.classList.add("cheia"); }
  $(".opcoes", el).insertAdjacentHTML("afterend", `<p class="veredito" role="status">${ok ? "Isso mesmo." : "Quase. A resposta era “" + esc(c.certa) + "”."} <button class="ref" data-f="abrir">${esc(fmtRef(c.ref))}</button></p>`);
}
const relogios = new Map();
function paraOracao(el) { if (!relogios.has(el)) return; clearInterval(relogios.get(el)); relogios.delete(el); const b = $(".anel", el); b.style.setProperty("--p", 0); b.firstElementChild.textContent = "Começar"; }
function ora(el, b) {
  if (relogios.has(el)) return paraOracao(el);
  const ini = Date.now(), tic = () => { const s = (Date.now() - ini) / 1000; ultimoToque = Date.now(); b.style.setProperty("--p", Math.min(1, s / 60)); b.firstElementChild.textContent = s < 60 ? Math.ceil(60 - s) : "Amém"; if (s >= 60) { clearInterval(relogios.get(el)); relogios.delete(el); navigator.vibrate?.(40); } };
  cala(); relogios.set(el, setInterval(tic, 250)); tic();
}
async function envia(c) {
  const t = c.tipo === "catecismo" ? `${c.texto}\n${c.resp}` : c.tipo === "devocional" ? `${c.titulo}\n\n${c.texto}` : c.texto, txt = `${t}${c.ref ? `\n\n${fmtRef(c.ref)}` : ""}`;
  try { if (navigator.share) await navigator.share({ text: txt }); else { await navigator.clipboard.writeText(txt); avisa("Texto copiado."); } } catch (e) { if (e.name !== "AbortError") avisa("Não consegui compartilhar."); }
}
let toque = { t: 0 }, tPausa;
feed.addEventListener("click", e => {
  if (e.target.closest("a")) return;
  const el = e.target.closest(".cartao"); if (!el) return; const b = e.target.closest("[data-f]"), c = cartoes.get(el);
  if (!b && c.telas) return mostraTela(el, c.i + (e.clientX - el.getBoundingClientRect().left < el.clientWidth * .3 ? -1 : 1));
  if (!b) { const n = Date.now(); if (c.video) { clearTimeout(tPausa); if (n - toque.t >= 320) tPausa = setTimeout(() => { const v = $("video", el); if (v.paused) toca(el); else v.pause(); el.classList.toggle("pausado", v.paused); }, 330); } if (n - toque.t < 320 && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 40) { curte(el, e.clientX, e.clientY); toque.t = 0; } else toque = { t: n, x: e.clientX, y: e.clientY }; return; }
  if (["anotar", "enviar", "abrir"].includes(b.dataset.f) && ["quiz", "onde"].includes(c.tipo) && !c.feito) return avisa("Responda primeiro.");
  switch (b.dataset.f) {
    case "curtir": return curte(el);
    case "salvar": return avisa(alterna("salvos", el) ? "Salvo no seu diário." : "Removido dos salvos.");
    case "anotar": return folhaNota(c);
    case "enviar": return envia(c);
    case "abrir": return folhaPassagem(c.ref);
    case "revelar": if (c.pal && el.clientHeight < 680) return folhaPalavra(c.pal);   // tela baixa: abre em folha com rolagem
      $(".resp", el).hidden = false; el.classList.add("aberto"); b.remove(); return fala();
    case "comsom": return mudaSom(true);
    case "decorar": return decora(c.ref);
    case "memo-ver": treina(el, c.memo, "memo-ver"); el.classList.add("aberto"); return fala();
    case "memo-sim": case "memo-nao": c.feito = true; return void treina(el, c.memo, b.dataset.f);
    case "episodio": b.outerHTML = `<p class="veredito fim-ep" role="status"><strong>${esc(c.q)}</strong>${esc(concluiEpisodio(c.serie, c.ep))}</p>`; return;
    case "responder": return responde(el, b);
    case "orar": return ora(el, b);
    case "ler": location.hash = `#/biblia/${c.ref[0]}/${c.ref[1]}?p=${c.chave}`; return;
    case "devocional": if (c.hoje) location.hash = "#/devocional/" + dataISO(); else folhaPassagem(c.ref);
  }
});
function mudaSom(on) { S.ajustes.som = on; grava(); botaoSom(); fala(); retoma(); avisa(on ? "Som ligado: vídeos e leitura em voz alta." : "Som desligado."); }
$("#som").onclick = () => mudaSom(!S.ajustes.som || ativo?.classList.contains("mudo") && !!cartoes.get(ativo).video);

// ---------- Folhas que sobem por cima do feed
function folha(html, classe = "") {
  const d = $("#folha"); d.className = classe; d.innerHTML = `<button class="fecha" data-fecha aria-label="Fechar">${ic("fechar")}</button>${html}`; cala(); if (!d.open) d.showModal(); retoma(); d.scrollTop = 0; return d;
}
$("#folha").addEventListener("click", e => { if (e.target === e.currentTarget || e.target.closest("[data-fecha]")) $("#folha").close(); });
$("#folha").addEventListener("close", retoma);
function folhaPalavra(p) { folha(`<p class="orig" lang="${p[2] === "h" ? "he" : "el"}">${p[0]}</p><p class="trans"><b>${esc(p[1])}</b> ${esc(p[3])}</p><p class="dica">Palavra em ${LINGUA[p[2]]}</p><div class="explica"><p><strong>${esc(p[6])}</strong></p>${explica(p)}</div>`, "palavra"); }
function folhaPassagem(ref) {
  const [b, c1, c2] = ref, alvo = new Set(versosDaRef(ref).map(x => x[1] + "." + x[2]));
  const d = folha(`<h2>${esc(fmtRef(ref))}</h2><div class="leitura">${versosDaRef([b, c1, c2]).map(([, c, v, t]) => `${v === 1 && c2 > c1 ? `<h3>Capítulo ${c}</h3>` : ""}<p class="v ${ref[3] && alvo.has(c + "." + v) ? "alvo" : ""}"><sup>${v}</sup>${comItalico(t)}</p>`).join("")}</div><a class="botao" href="#/biblia/${b}/${c1}" data-fecha>Abrir na Bíblia</a>`);
  const a = $(".alvo", d); if (a) d.scrollTop = a.offsetTop - 90;
}
function folhaNota(c) {
  const verso = ["verso", "quiz", "onde", "lembranca"].includes(c.tipo), k = verso ? [c.ref[0], c.ref[1], c.ref[3]].join(".") : null, atual = verso ? S.marcas[k] : S.notas[c.id];
  const d = folha(`<h2>${esc(verso ? fmtRef(c.ref) : c.titulo || c.texto)}</h2><label class="campo"><span>Sua anotação</span><textarea rows="7" autofocus>${esc((atual && !atual.x && atual.n) || "")}</textarea></label><p class="dica">Salva enquanto você escreve. Fica no Diário${verso ? " e no versículo" : ""}.</p>`);
  const ta = $("textarea", d); crescer(ta);
  ta.oninput = () => {
    crescer(ta); const n = ta.value, t = Date.now();
    if (verso) { const m = S.marcas[k] && !S.marcas[k].x ? S.marcas[k] : {}; S.marcas[k] = n.trim() || m.c ? { ...m, n, t } : { x: 1, t }; }
    else S.notas[c.id] = n.trim() ? { n, t, titulo: c.titulo || c.texto, ref: c.ref ? fmtRef(c.ref) : "" } : { x: 1, t };
    grava();
  };
}
function crescer(ta) { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 4 + "px"; }
