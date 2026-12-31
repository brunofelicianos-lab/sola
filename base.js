// Dados, referências e estado salvo no aparelho.
const LIVROS = `Gn Gênesis|Êx Êxodo|Lv Levítico|Nm Números|Dt Deuteronômio|Js Josué|Jz Juízes|Rt Rute|1Sm 1 Samuel|2Sm 2 Samuel|1Rs 1 Reis|2Rs 2 Reis|1Cr 1 Crônicas|2Cr 2 Crônicas|Ed Esdras|Ne Neemias|Et Ester|Jó Jó|Sl Salmos|Pv Provérbios|Ec Eclesiastes|Ct Cânticos|Is Isaías|Jr Jeremias|Lm Lamentações|Ez Ezequiel|Dn Daniel|Os Oseias|Jl Joel|Am Amós|Ob Obadias|Jn Jonas|Mq Miqueias|Na Naum|Hc Habacuque|Sf Sofonias|Ag Ageu|Zc Zacarias|Ml Malaquias|Mt Mateus|Mc Marcos|Lc Lucas|Jo João|At Atos|Rm Romanos|1Co 1 Coríntios|2Co 2 Coríntios|Gl Gálatas|Ef Efésios|Fp Filipenses|Cl Colossenses|1Ts 1 Tessalonicenses|2Ts 2 Tessalonicenses|1Tm 1 Timóteo|2Tm 2 Timóteo|Tt Tito|Fm Filemom|Hb Hebreus|Tg Tiago|1Pe 1 Pedro|2Pe 2 Pedro|1Jo 1 João|2Jo 2 João|3Jo 3 João|Jd Judas|Ap Apocalipse`
  .split("|").map(s => { const i = s.indexOf(" "); return { ab: s.slice(0, i), nome: s.slice(i + 1) }; });
let BIBLIA = null, MCHEYNE = null;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const limpo = t => t.replace(/[[\]]/g, "");
const comItalico = t => esc(t).replace(/\[([^\]]*)\]/g, "<i>$1</i>");   // [palavras] acrescentadas pelos tradutores
const pad = n => String(n).padStart(2, "0");
const dataISO = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const deISO = s => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
const somaDias = (iso, n) => { const d = deISO(iso); d.setDate(d.getDate() + n); return dataISO(d); };
const diasEntre = (a, b) => Math.round((deISO(b) - deISO(a)) / 864e5);
const dataBonita = iso => deISO(iso).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
const sorteia = l => l[Math.floor(Math.random() * l.length)];
const embaralha = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

// ---------- Referências: [livro, cap1, cap2, v1?, v2?]
const versos = (b, c) => BIBLIA[b][c - 1].length;
function achaLivro(s) {
  s = s.trim().replace(/\.$/, "").replace(/\s+/g, " ");
  if (s.toLowerCase() === "jó") return 17;
  const k = norm(s).replace(/ /g, "");
  let i = LIVROS.findIndex((l, n) => n !== 17 && norm(l.ab) === k);
  if (i < 0 && k.length > 2) i = LIVROS.findIndex(l => norm(l.nome).replace(/ /g, "").startsWith(k));
  return i;
}
function lerRef(s) {
  const m = /^\s*([1-3]?\s*[^\d.:,]+?)\.?\s*(\d+)(?:\s*[.:,]\s*(\d+))?(?:\s*[-–]\s*(?:(\d+)\s*[.:]\s*)?(\d+))?\s*$/.exec(s || "");
  if (!m) return null;
  const b = achaLivro(m[1]); if (b < 0) return null;
  let c1 = +m[2], v1 = m[3] && +m[3], c2 = m[4] && +m[4], fim = m[5] && +m[5];
  if (BIBLIA[b].length === 1 && !v1 && (c1 > 1 || fim)) { v1 = c1; c1 = 1; }
  let v2;
  if (c2) { v2 = fim; v1 = v1 || 1; } else if (v1) { c2 = c1; v2 = fim || v1; } else c2 = fim || c1;
  if (c1 < 1 || c2 < c1 || c2 > BIBLIA[b].length) return null;
  if (!v1) return [b, c1, c2];
  if (v1 > versos(b, c1) || v2 > versos(b, c2) || (c1 === c2 && v2 < v1)) return null;
  return [b, c1, c2, v1, v2];
}
function fmtRef([b, c1, c2, v1, v2], curta) {
  const n = curta ? LIVROS[b].ab : LIVROS[b].nome === "Salmos" ? (c1 === c2 ? "Salmo" : "Salmos") : LIVROS[b].nome;
  if (!v1) return `${n} ${c1}${c2 > c1 ? "-" + c2 : ""}`;
  if (c1 === c2) return `${n} ${c1}.${v1}${v2 > v1 ? "-" + v2 : ""}`;
  return `${n} ${c1}.${v1}-${c2}.${v2}`;
}
function versosDaRef([b, c1, c2, v1, v2]) {
  const r = [];
  for (let c = c1; c <= c2; c++)
    for (let v = (c === c1 && v1) || 1; v <= ((c === c2 && v2) || versos(b, c)); v++) r.push([b, c, v, BIBLIA[b][c - 1][v - 1]]);
  return r;
}
// Texto para os cartões: sem o título do salmo, sem aspas soltas e com ponto final.
function textoRef(r) {
  let t = versosDaRef(r).map(x => limpo(x[3])).join(" ");
  if (r[0] === 18) t = t.replace(/^(Salmo|Cântico|Para o regente)[^:]*: /, "");
  const a = t.split("“").length, f = t.split("”").length;
  if (a > f) t += "”"; else if (f > a) t = t.replace("”", "");
  return (t[0].toUpperCase() + t.slice(1)).replace(/[,;:]$/, ".");
}

// ---------- Estado
const CHAVE = "sola.v1";
const VAZIO = { marcas: {}, diario: {}, notas: {}, curtidas: {}, salvos: {}, planos: {}, estudos: {}, shorts: {}, memo: {}, series: {}, cultos: {}, tempo: {}, vistos: {}, quiz: { certas: 0, total: 0 }, ajustes: { letra: 21, tema: "auto", som: false, auto: false }, planoAtivo: null, ultimo: { b: 42, c: 1 } };
function completa(o) { const r = structuredClone(VAZIO); for (const k in r) if (o && o[k] != null) r[k] = r[k] && typeof r[k] === "object" ? { ...r[k], ...o[k] } : o[k]; return r; }
let S;
function carrega() { try { S = completa(JSON.parse(localStorage.getItem(CHAVE))); } catch { S = completa(); } }
carrega();
let tSalvar = null;
function gravaJa() {
  clearTimeout(tSalvar); tSalvar = null;
  try { localStorage.setItem(CHAVE, JSON.stringify(S)); return true; }
  catch { avisa("Não consegui salvar: o armazenamento do aparelho está cheio."); return false; }
}
function grava() { if (!tSalvar) tSalvar = setTimeout(gravaJa, 300); }
addEventListener("pagehide", () => tSalvar && gravaJa());
document.addEventListener("visibilitychange", () => document.hidden && tSalvar && gravaJa());
addEventListener("storage", e => { if (e.key === CHAVE && !tSalvar) carrega(); });
const vivos = o => Object.entries(o).filter(([, v]) => !v.x);      // x = apagado (some também ao juntar backups)

function juntaBackup(o) {
  const n = completa(o);
  for (const k of ["marcas", "diario", "notas", "curtidas", "salvos", "planos", "estudos", "shorts", "memo", "series", "cultos"])
    for (const id in n[k]) if (n[k][id] && typeof n[k][id] === "object" && (!S[k][id] || (n[k][id].t || 0) > (S[k][id].t || 0))) S[k][id] = n[k][id];
  for (const d in n.tempo) S.tempo[d] = Math.max(+S.tempo[d] || 0, +n.tempo[d] || 0);
  if (!S.planoAtivo) S.planoAtivo = n.planoAtivo;
}

let tAviso;
function avisa(txt) { const a = $("#aviso"); a.textContent = txt; a.classList.add("on"); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("on"), 2600); }

// ---------- Sequência de dias e tempo de uso
const MINIMO = 120;   // segundos para o dia contar
function sequencia() {
  let d = dataISO(), n = 0;
  if ((S.tempo[d] || 0) < MINIMO) d = somaDias(d, -1);
  while ((S.tempo[d] || 0) >= MINIMO) { n++; d = somaDias(d, -1); }
  return n;
}
let ultimoToque = Date.now();
for (const e of ["pointerdown", "keydown", "scroll", "wheel"]) addEventListener(e, () => ultimoToque = Date.now(), { capture: true, passive: true });
setInterval(() => {
  if (document.hidden || (Date.now() - ultimoToque > 180e3 && !speechSynthesis?.speaking)) return;
  const d = dataISO(); S.tempo[d] = (S.tempo[d] || 0) + 10; grava();
}, 10000);

// ---------- Planos
function equilibra(livros, dias) {
  const caps = livros.flatMap(b => BIBLIA[b].map((c, i) => [b, i + 1, Math.min(c.length, 45)]));
  const total = caps.reduce((s, c) => s + c[2], 0), out = Array.from({ length: dias }, () => []);
  let ac = 0;
  for (const [b, c, p] of caps) {
    const d = out[Math.min(dias - 1, Math.floor((ac + p / 2) / total * dias))], u = d.at(-1);
    if (u && u[0] === b) u[2] = c; else d.push([b, c, c]);
    ac += p;
  }
  return out.filter(d => d.length);
}
const faixa = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
const PLANOS = {
  mcheyne: { nome: "M'Cheyne", desc: "O plano que Robert Murray M'Cheyne preparou para a sua igreja em 1842. Quatro leituras por dia: em um ano, o Antigo Testamento uma vez, o Novo e os Salmos duas.", dias: () => MCHEYNE },
  ano: { nome: "Bíblia em 1 ano", desc: "De Gênesis a Apocalipse, na ordem dos livros, com leituras de tamanho parecido.", dias: () => equilibra(faixa(0, 66), 365) },
  nt: { nome: "Novo Testamento em 90 dias", desc: "De Mateus a Apocalipse em três meses.", dias: () => equilibra(faixa(39, 66), 90) },
  sabedoria: { nome: "Salmos e Provérbios em 60 dias", desc: "Oração e sabedoria para dois meses.", dias: () => equilibra([18, 19], 60) }
};
const cacheDias = {};
const diasDoPlano = id => cacheDias[id] ||= PLANOS[id].dias();
function planoHoje() {
  const id = S.planoAtivo, p = PLANOS[id] && S.planos[id]; if (!p || p.x) return null;
  const dias = diasDoPlano(id), cal = diasEntre(p.inicio, dataISO());
  const feito = (d, i) => !!p.feitos[d + ":" + i], completo = d => dias[d].every((_, i) => feito(d, i));
  const hoje = Math.max(0, Math.min(cal, dias.length - 1));
  let atraso = 0; for (let d = 0; d < Math.min(cal, dias.length); d++) if (!completo(d)) atraso++;
  const feitas = Object.keys(p.feitos).length, total = dias.reduce((s, d) => s + d.length, 0);
  return { id, p, dias, cal, hoje, feito, completo, atraso, feitas, total };
}
function marcaLeitura(chave, on) {
  const p = S.planos[S.planoAtivo]; if (!p) return;
  if (on) p.feitos[chave] = 1; else delete p.feitos[chave];
  p.t = Date.now(); grava();
}

// ---------- Devocional do dia: segue a ordem, sem pular quando a pessoa falta
function devocionalDe(data) {
  const e = S.diario[data];
  if (e && !e.x && e.dev != null) return e.dev;
  return vivos(S.diario).filter(([d, v]) => d !== data && v.ok && v.fonte !== "plano").length % DEVOCIONAIS.length;
}
