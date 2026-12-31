// Memorização, séries, culto em família e referências cruzadas.

// ---------- Memorização. S.memo["Rm 8.28"] = { n: nível, v: dia de rever }
const ESPACO = [1, 1, 3, 7, 14, 30, 60], ESCONDE = [.2, .35, .5, .7, .85, 1, 1];   // por nível: dias até voltar e quanto do texto some
const PRIMEIROS = ["Rm 3.23-24", "Rm 6.23", "Rm 5.8", "Ef 2.8-9", "Rm 8.1", "2Co 5.17", "Sl 23.1", "Sl 119.11", "Mt 6.33", "Rm 8.28"];
const paraRever = () => vivos(S.memo).filter(([k, m]) => m.v <= dataISO() && lerRef(k)).sort((a, b) => a[1].v < b[1].v ? -1 : 1);
const quando = v => { const d = diasEntre(dataISO(), v); return d <= 0 ? "Hoje" : d === 1 ? "Amanhã" : `Em ${d} dias`; };
function decora(ref) {
  const k = fmtRef(ref, 1); if (S.memo[k] && !S.memo[k].x) return avisa("Você já está memorizando este.");
  S.memo[k] = { n: 0, v: dataISO(), t: Date.now() }; grava(); avisa("Vai voltar no feed para você memorizar.");
}
function lacunas(k, n) {   // some mais palavras a cada nível; sempre as mesmas dentro do nível
  const ps = textoRef(lerRef(k)).split(" "), ordem = ps.map((p, i) => [Math.imul(i + 7, 2654435761) >>> 0, i]).filter(([, i]) => /\p{L}/u.test(ps[i])).sort((a, b) => a[0] - b[0]);
  const some = new Set(ordem.slice(0, Math.max(1, Math.round(ordem.length * ESCONDE[n]))).map(x => x[1]));
  return ps.map((p, i) => some.has(i) ? `<span class="some">${esc(p).replace(/\p{L}+/u, w => `<i>${n < 4 ? `<b>${w[0]}</b>${w.slice(1)}` : w}</i>`)}</span>` : esc(p)).join(" ");
}
const treinoHTML = k => `<p class="fala ${tam(textoRef(lerRef(k)).length)} memo">${lacunas(k, S.memo[k].n)}</p><p class="ref-memo">${esc(fmtRef(lerRef(k)))}</p><button class="cta" data-f="memo-ver">Conferir</button><div class="opcoes duas-op" hidden><button data-f="memo-sim">Lembrei</button><button data-f="memo-nao">Ainda não</button></div>`;
function treina(el, k, f) {   // el: cartão ou folha. Devolve true quando respondeu
  if (f === "memo-ver") { $(".memo", el).classList.add("mostra"); $("[data-f=memo-ver]", el).remove(); $(".opcoes", el).hidden = false; return false; }
  const m = S.memo[k], ok = f === "memo-sim", n = m.n;
  S.memo[k] = { n: ok ? Math.min(6, n + 1) : Math.max(0, n - 1), v: somaDias(dataISO(), ok ? ESPACO[n] : 1), t: Date.now() }; grava();
  $(".opcoes", el).outerHTML = `<p class="veredito" role="status">${ok ? "Muito bem." : "Sem problema, é assim que se aprende."} Volta ${quando(S.memo[k].v).toLowerCase()}.</p>`;
  return true;
}
function folhaTreino() {
  const l = paraRever(); if (!l.length) { $("#folha").close(); return telaMemorizar(); }
  const k = l[0][0], d = folha(`<h2>Memorizar</h2><div class="treino">${treinoHTML(k)}</div>`);
  $(".treino", d).onclick = e => { const b = e.target.closest("[data-f]"); if (b?.dataset.f === "proximo") return folhaTreino(); if (b && treina(d, k, b.dataset.f)) $(".treino", d).insertAdjacentHTML("beforeend", `<button class="botao" data-f="proximo">${paraRever().length ? "Próximo" : "Terminar"}</button>`); };
}
function telaMemorizar() {
  const l = vivos(S.memo).filter(([k]) => lerRef(k)).sort((a, b) => a[1].v < b[1].v ? -1 : 1), h = paraRever().length;
  tela.innerHTML = `<a class="volta" href="#/hoje">${ic("volta")}Hoje</a>` + topo("Memorizar") + `
  <p>Os versículos voltam no feed em dias cada vez mais espaçados, com mais palavras escondidas. Para incluir um, toque em Decorar num cartão ou na Bíblia.</p>
  ${h ? `<button class="botao cheio" data-a="treinar">Treinar agora (${h})</button>` : l.length ? `<p class="faixa">Nada para rever hoje.</p>` : ""}
  ${l.length ? `<ul class="lista">${l.map(([k, m]) => { const r = lerRef(k); return `<li class="short"><a href="#/biblia/${r[0]}/${r[1]}?v=${r[3] || 1}">${esc(fmtRef(r))}<small>${m.n ? `Etapa ${m.n} de 6. ` : "Novo. "}${quando(m.v)}</small></a><button class="ico" data-a="solta" data-k="${esc(k)}" aria-label="Parar de memorizar ${esc(fmtRef(r))}">${ic("lixo")}</button></li>`; }).join("")}</ul>` : `<h2>Comece com estes dez</h2><p>Versículos que resumem o evangelho. Entra um por dia.</p><p class="dica">${PRIMEIROS.map(k => fmtRef(lerRef(k))).join(", ")}.</p><button class="botao" data-a="dez">Memorizar estes dez</button>`}`;
  acoes.treinar = folhaTreino;
  acoes.solta = b => { S.memo[b.dataset.k] = { x: 1, t: Date.now() }; grava(); telaMemorizar(); };
  acoes.dez = () => { PRIMEIROS.forEach((k, i) => S.memo[k] = { n: 0, v: somaDias(dataISO(), i), t: Date.now() }); grava(); telaMemorizar(); };
}

// ---------- Séries: um episódio por dia. S.series[id] = { i: episódios feitos, u: dia do último }
const serieAtiva = () => { const l = vivos(S.series).filter(([id, s]) => { const x = SERIES.find(y => y.id === id); return x && s.i < x.e.length; }).sort((a, b) => b[1].t - a[1].t)[0]; return l ? { s: SERIES.find(x => x.id === l[0]), p: l[1] } : null; };
const episodioDeHoje = () => { const a = serieAtiva(); return a && a.p.u !== dataISO() ? a : null; };
function concluiEpisodio(id, i) {
  const s = SERIES.find(x => x.id === id), p = S.series[id]; if (p.i === i) { S.series[id] = { ...p, i: i + 1, u: dataISO(), t: Date.now() }; grava(); }
  return s.e[i + 1] ? `Amanhã: ${s.e[i + 1].t}` : "Você terminou a série.";
}
function telaSeries() {
  tela.innerHTML = `<a class="volta" href="#/estudos">${ic("volta")}Estudos</a>` + topo("Séries") + `<p>Um episódio por dia, no feed. Leva um minuto, e a passagem está a um toque.</p><ul class="planos">${SERIES.map(s => { const p = S.series[s.id] && !S.series[s.id].x ? S.series[s.id] : null, a = serieAtiva()?.s === s; return `<li><h2>${esc(s.nome)}</h2><p>${esc(s.desc)}</p>${p ? `<p class="dica">${p.i} de ${s.e.length} episódios</p>` : ""}${a ? `<p class="faixa">${p.u === dataISO() ? "O próximo episódio chega amanhã." : `Hoje no feed: ${esc(s.e[p.i].t)}`}</p>` : ""}${p?.i ? `<details><summary>Rever</summary><ul class="lista">${s.e.slice(0, p.i).map((e, i) => `<li><button data-a="rever" data-s="${s.id}" data-i="${i}">${i + 1}. ${esc(e.t)}<small>${esc(fmtRef(lerRef(e.r)))}</small></button></li>`).join("")}</ul></details>` : ""}${a ? "" : `<button class="botao" data-a="segue" data-s="${s.id}">${p ? p.i >= s.e.length ? "Fazer de novo" : "Continuar" : "Começar"}</button>`}</li>`; }).join("")}</ul>`;
  acoes.segue = b => { const id = b.dataset.s, s = SERIES.find(x => x.id === id), p = S.series[id]; S.series[id] = p && !p.x && p.i < s.e.length ? { ...p, t: Date.now() } : { i: 0, t: Date.now() }; grava(); telaSeries(); avisa(S.series[id].u === dataISO() ? "Continua amanhã." : "O episódio de hoje vem no feed, daqui a alguns cartões."); };
  acoes.rever = b => { const e = SERIES.find(x => x.id === b.dataset.s).e[b.dataset.i], r = lerRef(e.r); folha(`<h2>${esc(e.t)}</h2><div class="explica">${e.p.map(t => `<p>${esc(t)}</p>`).join("")}<p><strong>${esc(e.q)}</strong></p></div><a class="botao" data-fecha href="#/biblia/${r[0]}/${r[1]}?v=${r[3] || 1}">Ler ${esc(fmtRef(r))}</a>`); };
}

// ---------- Culto em família
function telaFamilia() {
  const h = dataISO(), feito = S.cultos[h], n = vivos(S.cultos).filter(([d]) => d !== h).length, i = (feito?.i ?? n) % CULTOS.length, c = CULTOS[i], cat = CATECISMO[(feito?.i ?? n) % CATECISMO.length], ref = lerRef(c.r);
  const passo = (t, m, x) => `<section class="passo"><h2>${t} <small>${m}</small></h2>${x}</section>`;
  tela.innerHTML = `<a class="volta" href="#/hoje">${ic("volta")}Hoje</a><p class="data">Culto em família, uns 10 minutos</p><h1 class="tema">${esc(c.t)}</h1>
  ${passo("Comecem orando", "1 minuto", "<p>Alguém agradece a Deus por estarem juntos e pede ajuda para ouvir a Palavra.</p>")}
  ${passo("Leiam juntos", "2 minutos", `<p class="sub">${esc(fmtRef(ref))}</p>${passagemHTML(ref)}`)}
  ${passo("Expliquem", "2 minutos", `<p class="reflexao">${esc(c.x)}</p>`)}
  ${passo("Conversem", "3 minutos", `<dl class="conversa"><dt>Para os pequenos</dt><dd>${esc(c.q[0])}</dd><dt>Para os maiores</dt><dd>${esc(c.q[1])}</dd><dt>Para todos</dt><dd>${esc(c.q[2])}</dd></dl><details><summary>Pergunta do catecismo</summary><p><strong>${esc(cat[1])}</strong></p><p>${esc(cat[2])}</p></details>`)}
  ${passo("Cantem", "1 minuto", `<p>${esc(c.h)}</p>`)}
  ${passo("Orem uns pelos outros", "1 minuto", `<p>${esc(c.o)}</p>`)}
  ${passo("Para esta semana", "", `<p>${esc(c.s)}</p>`)}
  <button class="botao cheio" data-a="amem">${feito ? "Culto concluído" : "Concluir o culto"}</button><p class="dica">${n + (feito ? 1 : 0)} ${n + (feito ? 1 : 0) === 1 ? "culto feito" : "cultos feitos"} em família.</p>`;
  acoes.amem = () => { S.cultos[h] ||= { i: n, t: Date.now() }; grava(); avisa("Que Deus abençoe a sua casa."); ir("#/hoje"); };
}

// ---------- Referências cruzadas (carregadas só quando a pessoa pede)
let cruzadas;
async function folhaCruzadas(b, c, v) {
  try { cruzadas ||= await fetch("data/cruzadas.json").then(r => { if (!r.ok) throw 0; return r.json(); }); } catch { return avisa("Não consegui abrir as referências. Tente com internet."); }
  const l = (cruzadas[[b, c, v].join(".")] || "").split(" ").filter(Boolean).map(s => { const [x, f] = s.split("-"), [b2, c2, v2] = x.split(".").map(Number); return [b2, c2, c2, v2, f ? +f : v2]; });
  const d = folha(`<h2>Relacionados a ${esc(fmtRef([b, c, c, v, v]))}</h2>${l.length ? `<ul class="achados">${l.map(r => { const t = textoRef(r); return `<li><a href="#/biblia/${r[0]}/${r[1]}?v=${r[3]}" data-fecha><b>${esc(fmtRef(r))}</b>${esc(t.length > 260 ? t.slice(0, 250).replace(/\s\S*$/, "") + "…" : t)}</a></li>`; }).join("")}</ul>` : `<p class="vazio">Este versículo não tem referências na base.</p>`}<p class="credito">Referências: openbible.info (CC BY), com base no Treasury of Scripture Knowledge.</p>`);
}
