// Voz gravada (ferramentas/gerar-voz.py). Cada frase vira um arquivo com o nome tirado do próprio texto:
// se o texto mudar, a gravação antiga deixa de valer e o app usa a voz do aparelho até gravar de novo.
let VOZ = new Set();
function nomeVoz(t) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
const refFalada = r => fmtRef(r).replace(/\.(\d+)-(\d+)$/, ", versículos $1 a $2").replace(/\.(\d+)$/, ", versículo $1");

// O que se lê em cada cartão, em pedaços
function partes(c, aberto) {
  switch (c.tipo) {
    case "verso": case "lembranca": return [c.texto, refFalada(c.ref)];
    case "quiz": return ["Complete o versículo."];
    case "devocional": return [c.titulo + ".", c.texto];
    case "contexto": case "serie": return c.i ? [c.telas[c.i]] : [c.titulo + ".", c.telas[0]];
    case "palavra": return [aberto ? c.pal[7] : c.texto];
    case "memo": return aberto ? [c.texto, refFalada(c.ref)] : ["Complete o versículo."];
    case "catecismo": return [aberto ? c.resp : c.texto];
    case "plano": return ["Leitura do plano: " + refFalada(c.ref)];
    default: return [c.texto];
  }
}
function textosDaVoz() {   // tudo o que vale gravar, sem repetir
  const l = ["Complete o versículo."];
  for (const x of CONTEXTOS) l.push(x.t + ".", ...x.p);
  for (const s of SERIES) for (const x of s.e) l.push(x.t + ".", ...x.p);
  for (const x of PALAVRAS) l.push(x[6], x[7]);
  for (const x of ORAR) l.push(x[1]);
  for (const x of CENAS) l.push(x[0]);
  for (const x of VERSOS) { const r = lerRef(x); l.push(textoRef(r), refFalada(r)); }
  for (const x of CATECISMO) l.push(x[1], x[2]);
  for (const x of DEVOCIONAIS) l.push(x[0] + ".", x[2], x[3], x[4], x[5]);
  return [...new Set(l)];
}

const tocador = new Audio(); let falando = false;
function falaPartes(ps, fim) {   // devolve false quando não há gravação de tudo
  if (!navigator.onLine || !ps.every(t => VOZ.has(nomeVoz(t)))) return false;
  let i = 0; falando = true;
  const prox = () => { if (i >= ps.length) { falando = false; return fim(); } tocador.src = `voz/${nomeVoz(ps[i++])}.mp3`; tocador.play().catch(() => { falando = false; }); };
  tocador.onended = prox; prox(); return true;
}
function calaVoz() { falando = false; tocador.onended = null; tocador.pause(); }
fetch("voz/lista.txt").then(r => r.ok ? r.text() : "").then(t => VOZ = new Set(t.split("\n").filter(Boolean))).catch(() => { });
