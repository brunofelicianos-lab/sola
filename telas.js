// Telas: Hoje, Devocional, Bíblia, Planos, Estudos, Diário, Ajustes.
const tela = $("#tela");
const CORES = { ambar: "Âmbar", verde: "Verde", azul: "Azul", rosa: "Rosa" };
const marca = k => S.marcas[k] && !S.marcas[k].x ? S.marcas[k] : null;
const topo = (t, extra = "") => `<header class="topo"><h1>${t}</h1><div class="acoes">${extra}</div></header>`;
const icone = (href, n, rot) => `<a class="ico" href="${href}" aria-label="${rot}" title="${rot}">${ic(n)}</a>`;
const area = (k, rot, val, dica = "", linhas = 3) => `<label class="campo"><span>${rot}</span>${dica ? `<small>${dica}</small>` : ""}<textarea data-k="${k}" rows="${linhas}">${esc(val)}</textarea></label>`;
const passagemHTML = ref => `<div class="leitura">${versosDaRef(ref).map(([, c, v, t], i) => `${ref[2] > ref[1] && (v === 1 || !i) ? `<h3>Capítulo ${c}</h3>` : ""}<p class="v"><sup>${v}</sup>${comItalico(t)}</p>`).join("")}</div>`;

// ---------- Hoje
function telaHoje() {
  const h = dataISO(), e = S.diario[h], d = DEVOCIONAIS[devocionalDe(h)], p = planoHoje(), seq = sequencia(), min = Math.floor((S.tempo[h] || 0) / 60);
  const est = vivos(S.estudos).sort((a, b) => b[1].t - a[1].t)[0], u = S.ultimo, rever = paraRever().length, sa = serieAtiva();
  const semana = faixa(-6, 1).map(n => { const x = somaDias(h, n), m = S.tempo[x] || 0; return `<li class="${m >= MINIMO ? "on" : ""}"><i></i>${deISO(x).toLocaleDateString("pt-BR", { weekday: "narrow" })}</li>`; }).join("");
  tela.innerHTML = topo("Hoje", icone("#/diario", "diario", "Diário") + icone("#/ajustes", "ajuste", "Ajustes")) + `
  <p class="data">${dataBonita(h)}</p>
  <section class="painel"><div><b>${seq}</b> ${seq === 1 ? "dia seguido" : "dias seguidos"}</div><div><b>${min}</b> min hoje</div><ol class="semana" aria-label="Últimos sete dias">${semana}</ol></section>
  <a class="devo" href="#/devocional/${h}"><span>Devocional de hoje</span><strong>${esc(e?.fonte === "plano" ? e.ref : d[0])}</strong><em>${e?.fonte === "plano" ? "Leitura do plano" : esc(fmtRef(lerRef(d[1])))}</em><b>${e?.ok ? "Feito. Rever" : e ? "Continuar" : "Começar"}</b></a>
  <h2>Leitura do plano</h2>${p ? blocoDia(p, p.hoje) : `<p class="vazio">Você ainda não escolheu um plano. <a href="#/planos">Ver os planos</a></p>`}
  <h2>Hoje também</h2><ul class="lista"><li><a href="#/memorizar">Memorizar<small>${rever ? `${rever} para rever hoje` : vivos(S.memo).length ? "Nada para rever hoje" : "Guarde a Palavra no coração, um versículo por vez"}</small></a></li><li><a href="#/series">Série<small>${sa ? `${esc(sa.s.nome)}, ${sa.p.u === h ? "episódio de hoje visto" : `dia ${sa.p.i + 1}: ${esc(sa.s.e[sa.p.i].t)}`}` : "Escolha uma e receba um episódio por dia no feed"}</small></a></li><li><a href="#/oracoes">Orações<small>${esc(coletaDe(h)[1])}, e as orações da manhã e da noite</small></a></li><li><a href="#/familia">Culto em família<small>${S.cultos[h] ? "Feito hoje" : "Um roteiro de 10 minutos"}</small></a></li></ul>
  <h2>Continuar</h2><ul class="lista"><li><a href="#/biblia/${u.b}/${u.c}">${esc(fmtRef([u.b, u.c, u.c]))}<small>Onde você parou na Bíblia</small></a></li>${est ? `<li><a href="#/estudos/${est[0]}">${esc(est[1].titulo || "Estudo sem título")}<small>Último estudo</small></a></li>` : ""}</ul>`;
}
function blocoDia(p, d) {
  if (p.cal < 0) return `<p class="vazio">${esc(PLANOS[p.id].nome)} começa em ${dataBonita(p.p.inicio)}.</p>`;
  return `<ul class="leituras">${p.dias[d].map((r, i) => `<li><input type="checkbox" id="l${d}-${i}" data-l="${d}:${i}" ${p.feito(d, i) ? "checked" : ""} aria-label="Lida: ${esc(fmtRef(r))}"><a href="#/biblia/${r[0]}/${r[1]}?p=${d}:${i}">${esc(fmtRef(r))}</a></li>`).join("")}</ul>`;
}

// ---------- Devocional
function telaDevocional(data) {
  if (!/^\d{4}-\d\d-\d\d$/.test(data)) return ir("#/hoje");
  const e = S.diario[data] && !S.diario[data].x ? S.diario[data] : {}, i = devocionalDe(data), d = DEVOCIONAIS[i], p = planoHoje();
  const doPlano = e.fonte === "plano", ref = lerRef(doPlano ? e.ref : d[1]) || lerRef(d[1]), r = e.r || {};
  const refPlano = p && p.cal >= 0 && data === dataISO() ? p.dias[p.hoje][0] : null;
  tela.innerHTML = `<a class="volta" href="#/hoje">${ic("volta")}Hoje</a><p class="data">${dataBonita(data)}</p>
  <h1 class="tema">${esc(doPlano ? fmtRef(ref) : d[0])}</h1>
  ${refPlano || doPlano ? `<div class="troca"><button data-a="fonte" data-v="dev" aria-pressed="${!doPlano}">Devocional do dia</button><button data-a="fonte" data-v="plano" aria-pressed="${doPlano}">Leitura do plano</button></div>` : ""}
  <section class="passo"><h2>Prepare o coração</h2><p>Fique um momento em silêncio e ore como o salmista: “${esc(limpo(BIBLIA[18][118][17]))}” <small>Salmo 119.18</small></p></section>
  <section class="passo"><h2>Leia</h2><p class="sub">${esc(fmtRef(ref))}</p>${passagemHTML(ref)}</section>
  <section class="passo"><h2>Medite</h2>${doPlano ? "" : `<p class="reflexao">${esc(d[2])}</p>${d[6] ? `<p class="dica">Para aprofundar: Confissão de Fé de Westminster, capítulo ${d[6]}.</p>` : ""}`}
  ${area("p1", doPlano ? "O que este texto mostra sobre Deus?" : esc(d[3]), r.p1)}${area("p2", doPlano ? "O que ele mostra sobre o ser humano e a nossa necessidade de Cristo?" : esc(d[4]), r.p2)}</section>
  <section class="passo"><h2>Aplique</h2>${area("ap", "O que vou fazer, crer ou abandonar por causa deste texto?", r.ap, "Escreva algo que dê para fazer hoje.")}</section>
  <section class="passo"><h2>Ore</h2><p>${esc(doPlano ? "Transforme o que você leu em oração." : d[5])}</p>${area("or", "Minha oração", r.or, "Adoração, confissão, gratidão e pedidos.", 5)}</section>
  <button class="botao cheio" data-a="concluir">${e.ok ? "Devocional concluído" : "Concluir o devocional"}</button>`;
  $$("textarea", tela).forEach(crescer);
  const pega = () => { const x = S.diario[data] && !S.diario[data].x ? S.diario[data] : (S.diario[data] = { dev: i, tema: d[0], ref: fmtRef(ref), r: {} }); x.t = Date.now(); return x; };
  tela.oninput = ev => { if (ev.target.dataset.k) { pega().r[ev.target.dataset.k] = ev.target.value; crescer(ev.target); grava(); } };
  acoes.fonte = b => { const x = pega(); if (b.dataset.v === "plano") { x.fonte = "plano"; x.ref = fmtRef(refPlano || lerRef(x.ref)); x.tema = x.ref; } else { delete x.fonte; x.ref = fmtRef(lerRef(d[1])); x.tema = d[0]; } grava(); telaDevocional(data); };
  acoes.concluir = () => { const x = pega(); x.ok = 1; grava(); avisa("Devocional concluído. Está no seu diário."); ir("#/hoje"); };
}

// ---------- Bíblia
let PAL_REF = [];   // versículo de cada palavra estudada
let selecao = new Set();
function telaBiblia(b, c, q) {
  b = +b; c = +c; if (!BIBLIA[b]?.[c - 1]) { b = S.ultimo.b; c = S.ultimo.c; }
  S.ultimo = { b, c }; grava(); selecao.clear();
  const pl = q.get("p"), ph = pl && planoHoje(), [pd, pi] = (pl || "").split(":").map(Number), r = ph?.dias[pd]?.[pi], suf = r ? "?p=" + pl : "";
  const ant = c > 1 ? [b, c - 1] : b ? [b - 1, BIBLIA[b - 1].length] : null, prox = c < BIBLIA[b].length ? [b, c + 1] : b < 65 ? [b + 1, 1] : null;
  const fimPlano = r && b === r[0] && c >= r[2];
  tela.innerHTML = `<header class="topo"><button class="escolhe" data-a="livros">${esc(fmtRef([b, c, c]))}<i></i></button><div class="acoes">${icone("#/busca", "busca", "Buscar")}<button class="ico" data-a="letra" data-v="-2" aria-label="Diminuir a letra">A−</button><button class="ico" data-a="letra" data-v="2" aria-label="Aumentar a letra">A+</button></div></header>
  ${r ? `<p class="faixa">Leitura do plano: ${esc(fmtRef(r))}</p>` : ""}
  <div class="leitura toca" style="--letra:${+S.ajustes.letra}px">${BIBLIA[b][c - 1].map((t, i) => { const m = marca([b, c, i + 1].join(".")); return `<p class="v ${m && CORES[m.c] ? "m-" + m.c : ""}" data-v="${i + 1}" tabindex="0"><sup>${i + 1}</sup>${comItalico(t) || "<small>(Não consta no texto desta edição.)</small>"}${m?.n ? `<span class="tem-nota">${esc(m.n)}</span>` : ""}${PALAVRAS.map((p, n) => PAL_REF[n] === [b, c, i + 1].join(".") ? `<button class="chip" data-pal="${n}">${p[0]} <span>${esc(p[1])}</span></button>` : "").join("")}</p>`; }).join("")}</div>
  ${fimPlano ? `<button class="botao cheio" data-a="lido">${ph.feito(pd, pi) ? "Leitura concluída" : "Concluir esta leitura"}</button>` : ""}
  <nav class="passa">${ant ? `<a href="#/biblia/${ant[0]}/${ant[1]}${suf}">${ic("volta")}${esc(fmtRef([ant[0], ant[1], ant[1]], 1))}</a>` : "<span></span>"}${prox && !fimPlano ? `<a href="#/biblia/${prox[0]}/${prox[1]}${suf}">${esc(fmtRef([prox[0], prox[1], prox[1]], 1))}${ic("vai")}</a>` : ""}</nav>
  <p class="credito">Bíblia Livre, © 2018 Diego Santos, Mario Sérgio e Marco Teles. CC BY 3.0 Brasil.</p>`;
  if (q.get("v")) { const v = $(`.toca [data-v="${+q.get("v")}"]`); v?.scrollIntoView({ block: "center" }); v?.classList.add("alvo"); }
  acoes.lido = () => { marcaLeitura(pl, true); const x = planoHoje(), i = x.dias[pd].findIndex((_, i) => !x.feito(pd, i)); if (i < 0) { avisa("Leituras do dia concluídas."); ir("#/hoje"); } else { const n = x.dias[pd][i]; avisa("Leitura concluída. Próxima: " + fmtRef(n)); ir(`#/biblia/${n[0]}/${n[1]}?p=${pd}:${i}`); } };
  acoes.letra = x => { S.ajustes.letra = Math.max(15, Math.min(33, S.ajustes.letra + +x.dataset.v)); grava(); $(".leitura", tela).style.setProperty("--letra", S.ajustes.letra + "px"); };
  acoes.livros = () => escolheLivro(b);
  const toca = p => { const v = +p.dataset.v; selecao.has(v) ? selecao.delete(v) : selecao.add(v); p.classList.toggle("sel", selecao.has(v)); barraVerso(b, c); };
  $(".toca").onclick = e => { const n = e.target.closest("[data-pal]"); if (n) return folhaPalavra(PALAVRAS[n.dataset.pal]); const p = e.target.closest(".v"); if (p && !String(getSelection())) toca(p); };
  $(".toca").onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".v")) { e.preventDefault(); toca(e.target); } };
}
function barraVerso(b, c) {
  $("#barra")?.remove(); if (!selecao.size) return;
  const vs = [...selecao].sort((x, y) => x - y), el = document.createElement("div"); el.id = "barra";
  const grupos = []; for (const v of vs) { const g = grupos.at(-1); if (g && g[1] === v - 1) g[1] = v; else grupos.push([v, v]); }
  const ref = `${fmtRef([b, c, c])}.${grupos.map(([x, y]) => x === y ? x : x + "-" + y).join(",")}`;
  el.innerHTML = `<div class="cores">${Object.entries(CORES).map(([k, n]) => `<button class="cor m-${k}" data-c="${k}" aria-label="Marcar em ${n}"></button>`).join("")}<button class="cor nenhuma" data-c="" aria-label="Tirar a marcação"></button></div><button data-b="nota">${ic("nota")}Anotar</button><button data-b="copiar">${ic("enviar")}Copiar</button><button data-b="estudo">${ic("estudo")}Estudar</button><button data-b="decorar">${ic("cerebro")}Decorar</button>${vs.length === 1 ? `<button data-b="cruza">${ic("livro")}Relacionados</button>` : ""}`;
  document.body.append(el);
  el.onclick = async e => {
    const x = e.target.closest("button"); if (!x) return;
    if (x.dataset.c != null) { for (const v of vs) { const k = [b, c, v].join("."), m = marca(k) || {}, n = { ...m, t: Date.now() }; if (x.dataset.c) n.c = x.dataset.c; else delete n.c; S.marcas[k] = n.c || n.n ? n : { x: 1, t: Date.now() }; const p = $(`.toca [data-v="${v}"]`); p.className = "v " + (n.c ? "m-" + n.c : ""); } grava(); }
    else if (x.dataset.b === "nota") { folhaNota({ tipo: "verso", ref: [b, c, c, vs[0], vs[0]] }); $("#folha").addEventListener("close", rota, { once: true }); }
    else if (x.dataset.b === "copiar") { try { await navigator.clipboard.writeText(vs.map(v => limpo(BIBLIA[b][c - 1][v - 1])).join(" ") + `\n${ref}`); avisa("Copiado."); } catch { avisa("Não consegui copiar."); } }
    else if (x.dataset.b === "decorar") decora([b, c, c, vs[0], vs.at(-1)]);
    else if (x.dataset.b === "cruza") folhaCruzadas(b, c, vs[0]);
    else novoEstudo(fmtRef([b, c, c, vs[0], vs.at(-1)]));
    selecao.clear(); $$(".sel", tela).forEach(p => p.classList.remove("sel")); el.remove();
  };
}
function escolheLivro(atual) {
  const g = (t, a, z) => `<h3>${t}</h3><div class="livros">${faixa(a, z).map(i => `<button data-livro="${i}" ${i === atual ? 'aria-current="true"' : ""}>${LIVROS[i].nome}</button>`).join("")}</div>`;
  const d = folha(`<h2>Escolha o livro</h2>${g("Antigo Testamento", 0, 39)}${g("Novo Testamento", 39, 66)}`);
  $$("[data-livro]", d).forEach(b => b.onclick = () => { const i = +b.dataset.livro; folha(`<h2>${LIVROS[i].nome}</h2><div class="caps">${BIBLIA[i].map((_, c) => `<a href="#/biblia/${i}/${c + 1}" data-fecha>${c + 1}</a>`).join("")}</div>`); });
}

// ---------- Busca
let indice = null;
function telaBusca(q) {
  const t = q.get("q") || "", onde = q.get("t") || "";
  tela.innerHTML = topo("Buscar") + `<form class="busca" role="search"><input type="search" name="q" value="${esc(t)}" placeholder="graça, ou Rm 8.28" aria-label="Palavras ou referência" enterkeyhint="search"><select name="t" aria-label="Onde buscar"><option value="">Bíblia toda</option><option value="at" ${onde === "at" ? "selected" : ""}>Antigo Testamento</option><option value="nt" ${onde === "nt" ? "selected" : ""}>Novo Testamento</option></select><button class="botao">Buscar</button></form><div id="res"></div>`;
  const f = $("form", tela); f.onsubmit = e => { e.preventDefault(); const s = f.q.value.trim(), r = lerRef(s); r ? ir(`#/biblia/${r[0]}/${r[1]}${r[3] ? "?v=" + r[3] : ""}`) : ir(`#/busca?q=${encodeURIComponent(s)}&t=${f.t.value}`); };
  if (!t) return f.q.focus();
  indice ||= BIBLIA.flatMap((l, b) => l.flatMap((c, i) => c.map((x, v) => [b, i + 1, v + 1, limpo(x).normalize("NFC"), norm(limpo(x))])));
  const ps = norm(t).match(/[a-z0-9]+/g) || []; if (!ps.length) return $("#res").innerHTML = `<p class="vazio">Digite uma palavra.</p>`;
  const res = ps.map(p => new RegExp(`\\b${p}${p.length < 4 ? "\\b" : ""}`));    // palavras curtas: exatas; longas: pelo começo
  const achou = indice.filter(x => (!onde || (onde === "at") === x[0] < 39) && res.every(r => r.test(x[4])));
  const pintaTxt = x => { const g = new RegExp(`\\b(?:${ps.map(p => p + (p.length < 4 ? "\\b" : "[a-z]*")).join("|")})`, "g"); let o = "", i = 0; for (const m of x[4].matchAll(g)) { o += esc(x[3].slice(i, m.index)) + `<mark>${esc(x[3].slice(m.index, m.index + m[0].length))}</mark>`; i = m.index + m[0].length; } return o + esc(x[3].slice(i)); };
  $("#res").innerHTML = `<p class="dica">${achou.length ? `${achou.length.toLocaleString("pt-BR")} ${achou.length === 1 ? "versículo" : "versículos"}${achou.length > 200 ? ". Mostrando os 200 primeiros." : ""}` : "Nenhum versículo encontrado. Tente uma palavra só, ou outra forma da palavra."}</p><ul class="achados">${achou.slice(0, 200).map(x => `<li><a href="#/biblia/${x[0]}/${x[1]}?v=${x[2]}"><b>${esc(fmtRef([x[0], x[1], x[1], x[2], x[2]]))}</b>${pintaTxt(x)}</a></li>`).join("")}</ul>`;
}

// ---------- Planos
function telaPlanos(q) {
  const p = planoHoje();
  if (p && !q.has("outros")) {
    const d = Math.max(0, Math.min(p.dias.length - 1, q.has("d") ? +q.get("d") || 0 : p.hoje)), pc = Math.round(p.feitas / p.total * 100);
    tela.innerHTML = topo("Planos") + `<h2 class="nomeplano">${esc(PLANOS[p.id].nome)}</h2><div class="barra" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso"><i style="width:${pc}%"></i></div><p class="dica">${pc}% do plano, ${p.feitas} de ${p.total} leituras</p>
    ${p.atraso ? `<div class="faixa"><p>${p.atraso === 1 ? "Um dia ficou" : p.atraso + " dias ficaram"} para trás. Você pode mudar as datas e seguir de onde parou.</p><button class="botao" data-a="reajusta">Reajustar as datas</button></div>` : ""}
    <nav class="dias">${d ? `<a class="ico" href="#/planos?d=${d - 1}" aria-label="Dia anterior">${ic("volta")}</a>` : "<span></span>"}<div><b>Dia ${d + 1}</b><small>${d === p.cal ? "Hoje" : dataBonita(somaDias(p.p.inicio, d))}</small></div>${d < p.dias.length - 1 ? `<a class="ico" href="#/planos?d=${d + 1}" aria-label="Próximo dia">${ic("vai")}</a>` : "<span></span>"}</nav>
    ${blocoDia({ ...p, cal: Math.max(p.cal, 0) }, d)}<p class="rodape"><a href="#/planos?outros">Trocar de plano</a></p>`;
    acoes.reajusta = () => { const i = p.dias.findIndex((_, i) => !p.completo(i)); p.p.inicio = somaDias(dataISO(), -i); p.p.t = Date.now(); grava(); avisa("Datas reajustadas."); rota(); };
    return;
  }
  tela.innerHTML = topo("Planos") + `<label class="campo linha"><span>Começar em</span><input type="date" id="ini" value="${dataISO()}"></label><ul class="planos">${Object.entries(PLANOS).map(([id, x]) => { const s = S.planos[id] && !S.planos[id].x; return `<li><h2>${esc(x.nome)}</h2><p>${esc(x.desc)}</p><button class="botao" data-a="comeca" data-id="${id}">${s ? "Continuar este plano" : "Começar este plano"}</button></li>`; }).join("")}</ul>`;
  acoes.comeca = b => { const id = b.dataset.id; if (!S.planos[id] || S.planos[id].x) S.planos[id] = { inicio: $("#ini").value || dataISO(), feitos: {}, t: Date.now() }; S.planoAtivo = id; grava(); ir("#/planos"); };
}

// ---------- Estudos e pregação
const ROTEIRO = [
  ["Texto e oração", [["oracao", "Oração antes do estudo", "Peça luz para entender e humildade para obedecer antes de ensinar."], ["leitura", "Primeiras impressões", "Leia o texto várias vezes. O que chama a atenção? O que você ainda não entende?"]]],
  ["Contexto", [["historico", "Contexto histórico", "Quem escreveu, para quem, quando e por quê?"], ["literario", "Contexto literário", "Que gênero é este? O que vem antes e depois? Onde o trecho começa e termina?"]]],
  ["Observação", [["estrutura", "Estrutura do texto", "Divida o trecho. Procure conectivos, contrastes, repetições e o verbo principal."], ["palavras", "Palavras importantes", "Que termos carregam o peso do argumento? Como o autor os usa em outros lugares?"]]],
  ["Interpretação", [["sentido", "O que o autor quis dizer", "Explique o sentido para os primeiros leitores, em poucas frases."], ["paralelos", "A Escritura interpreta a Escritura", "Que passagens mais claras ajudam a entender esta?"], ["doutrina", "Doutrina", "O que o texto ensina sobre Deus, o pecado, a graça e a salvação? Onde as confissões tratam disso?"]]],
  ["Cristo no texto", [["cristo", "Como o texto leva a Cristo", "Por promessa e cumprimento, tipo, contraste, necessidade que só ele supre ou lugar na história da redenção. Evite forçar a ligação."]]],
  ["Aplicação", [["cristaos", "Para quem crê", "O que o texto manda crer, amar, abandonar ou fazer? A obediência deve nascer da graça."], ["naocristaos", "Para quem ainda não crê", "Como o texto chama ao arrependimento e à fé?"], ["mim", "Para mim, antes de pregar", "Onde este texto me confronta e me consola?"]]]
];
const ESBOCO = [["ideia", "Ideia central", "Uma única frase, tirada do texto."], ["proposito", "Propósito", "O que se espera que aconteça com quem ouve?"], ["introducao", "Introdução", ""], ["pontos", "Divisões", "Escreva cada ponto com o versículo, a explicação, a ilustração e a aplicação."], ["conclusao", "Conclusão", "Volte à ideia central e a Cristo."]];
function novoEstudo(texto = "") { const id = "e" + Date.now().toString(36); S.estudos[id] = { titulo: "", texto, r: {}, criado: dataISO(), t: Date.now() }; grava(); ir("#/estudos/" + id); }
function telaEstudos() {
  const l = vivos(S.estudos).sort((a, b) => b[1].t - a[1].t);
  tela.innerHTML = topo("Estudos", `<button class="botao" data-a="novo">Novo estudo</button>`) + (l.length ? `<ul class="lista">${l.map(([id, e]) => `<li><a href="#/estudos/${esc(id)}">${esc(e.titulo || "Sem título")}<small>${esc(e.texto || "Texto a definir")}${e.data ? ", " + esc(e.data.split("-").reverse().join("/")) : ""}</small></a></li>`).join("")}</ul>` : `<p class="vazio">Comece um estudo com um texto bíblico. O roteiro leva da oração ao esboço: contexto, observação, interpretação, Cristo no texto e aplicação.</p>`);
  tela.insertAdjacentHTML("beforeend", `<h2>Para aprofundar</h2><ul class="lista"><li><a href="#/episodios">Episódios<small>Histórias da Bíblia narradas e pintadas em aquarela</small></a></li><li><a href="#/series">Séries<small>Romanos, as doutrinas da graça, a cruz e os Eu sou, um episódio por dia</small></a></li><li><a href="#/aprofundar">Palavras no original<small>${PALAVRAS.length} palavras do hebraico, do grego e do aramaico</small></a></li><li><a href="#/aprofundar?a=contexto">Por trás do texto<small>${CONTEXTOS.length} histórias de contexto bíblico e da Reforma</small></a></li><li><a href="#/shorts">Shorts do YouTube<small>Escolha as pregações que aparecem no feed</small></a></li></ul>`);
  acoes.novo = () => novoEstudo();
}
function telaAprofundar(q) {
  const ctx = q.get("a") === "contexto", item = (n, t, s) => `<li><button data-a="ver" data-n="${n}">${t}<small>${esc(s)}</small></button></li>`;
  tela.innerHTML = `<a class="volta" href="#/estudos">${ic("volta")}Estudos</a>` + topo("Para aprofundar") + `<nav class="abas"><a href="#/aprofundar" ${ctx ? "" : 'aria-current="page"'}>Palavras no original</a><a href="#/aprofundar?a=contexto" ${ctx ? 'aria-current="page"' : ""}>Por trás do texto</a></nav><ul class="lista palavras">${ctx ? CONTEXTOS.map((c, n) => item(n, esc(c.t), fmtRef(lerRef(c.r)))).join("") : PALAVRAS.map((p, n) => item(n, `<span class="orig">${p[0]}</span> ${esc(p[1])}`, `${p[3]}, ${fmtRef(lerRef(p[4]))}`)).join("")}</ul>`;
  acoes.ver = b => { if (!ctx) return folhaPalavra(PALAVRAS[b.dataset.n]); const c = CONTEXTOS[b.dataset.n], r = lerRef(c.r); folha(`<h2>${esc(c.t)}</h2><div class="explica">${c.p.map(t => `<p>${esc(t)}</p>`).join("")}</div><a class="botao" data-fecha href="#/biblia/${r[0]}/${r[1]}?v=${r[3] || 1}">Ler ${esc(fmtRef(r))}</a>`); };
}
function telaEstudo(id) {
  const e = S.estudos[id]; if (!e || e.x) return ir("#/estudos");
  const campos = l => l.map(([k, rot, dica]) => area(k, rot, e.r[k], dica)).join("");
  tela.innerHTML = `<a class="volta" href="#/estudos">${ic("volta")}Estudos</a>
  <input class="titulao" data-e="titulo" value="${esc(e.titulo)}" placeholder="Título do estudo" aria-label="Título do estudo">
  <div class="meta"><label class="campo"><span>Texto bíblico</span><input data-e="texto" value="${esc(e.texto)}" placeholder="Rm 8.28-30"></label><label class="campo"><span>Data da pregação</span><input type="date" data-e="data" value="${esc(e.data)}"></label></div>
  <div class="duas"><details class="texto" open><summary>Texto bíblico</summary><div id="txt"></div></details><div>
  ${ROTEIRO.map(([t, c], i) => `<details class="etapa" ${i ? "" : "open"}><summary>${t}<small>${c.filter(([k]) => (e.r[k] || "").trim()).length} de ${c.length}</small></summary>${campos(c)}</details>`).join("")}
  <details class="etapa" open><summary>Esboço da pregação</summary>${campos(ESBOCO)}</details></div></div>
  <div class="fim"><a class="botao" href="#/pulpito/${esc(id)}">Ver o esboço no púlpito</a><button class="simples" data-a="apagar">${ic("lixo")}Apagar estudo</button></div>`;
  const mostra = () => { const r = lerRef(e.texto); $("#txt").innerHTML = r ? passagemHTML(r) : `<p class="dica">${e.texto ? "Não reconheci esta referência. Escreva como Rm 8.28-30 ou Salmo 23." : "Escreva a referência acima e o texto aparece aqui."}</p>`; };
  mostra(); $$("textarea", tela).forEach(crescer);
  $$("details", tela).forEach(d => d.ontoggle = () => $$("textarea", d).forEach(crescer));
  tela.oninput = ev => { const a = ev.target; if (a.dataset.k) { e.r[a.dataset.k] = a.value; crescer(a); const s = $("summary small", a.closest("details")), ks = $$("textarea", a.closest("details")); if (s) s.textContent = `${ks.filter(x => x.value.trim()).length} de ${ks.length}`; } else if (a.dataset.e) { e[a.dataset.e] = a.value; if (a.dataset.e === "texto") mostra(); } else return; e.t = Date.now(); S.estudos[id] = e; grava(); };
  acoes.apagar = () => { const d = folha(`<h2>Apagar este estudo?</h2><p>O texto que você escreveu nele será perdido.</p><button class="botao perigo" id="sim">Apagar estudo</button>`); $("#sim", d).onclick = () => { S.estudos[id] = { x: 1, t: Date.now() }; gravaJa(); d.close(); ir("#/estudos"); }; };
}
function telaPulpito(id) {
  const e = S.estudos[id]; if (!e || e.x) return ir("#/estudos"); const r = lerRef(e.texto);
  tela.innerHTML = `<div class="nao-imprime pulpitobar"><a class="volta" href="#/estudos/${esc(id)}">${ic("volta")}Editar</a><button class="botao" data-a="imprime">Imprimir ou salvar em PDF</button></div><article class="pulpito"><h1>${esc(e.titulo || "Sem título")}</h1><p class="sub">${esc(r ? fmtRef(r) : e.texto)}</p>${r ? passagemHTML(r) : ""}${ESBOCO.filter(([k]) => (e.r[k] || "").trim()).map(([k, t]) => `<h2>${t}</h2><div class="corrido">${esc(e.r[k])}</div>`).join("") || `<p class="vazio">O esboço ainda está vazio.</p>`}</article>`;
  acoes.imprime = () => print();
}

// ---------- Diário
function telaDiario(q) {
  const aba = q.get("a") || "devocionais", abas = { devocionais: "Devocionais", notas: "Anotações", marcas: "Marcações", salvos: "Salvos" };
  const porT = o => vivos(o).sort((a, b) => b[1].t - a[1].t), hrefRef = s => { const r = lerRef(s); return r ? `#/biblia/${r[0]}/${r[1]}${r[3] ? "?v=" + r[3] : ""}` : "#/diario"; };
  const doVerso = k => { const [b, c, v] = k.split(".").map(Number); return BIBLIA[b]?.[c - 1]?.[v - 1] != null ? { ref: fmtRef([b, c, c, v, v]), t: limpo(BIBLIA[b][c - 1][v - 1]) } : null; };
  const mk = porT(S.marcas).map(([k, m]) => [k, m, doVerso(k)]).filter(x => x[2]); let l;
  if (aba === "devocionais") l = vivos(S.diario).sort((a, b) => a[0] < b[0] ? 1 : -1).map(([d, e]) => `<li><a href="#/devocional/${esc(d)}">${esc(e.tema || e.ref)}<small>${esc(d.split("-").reverse().join("/"))}, ${esc(e.ref)}${e.ok ? "" : ", em andamento"}</small>${e.r?.ap ? `<p>${esc(e.r.ap)}</p>` : ""}</a></li>`);
  else if (aba === "notas") l = [...porT(S.notas).map(([, n]) => [n.t, `<li><a href="${hrefRef(n.ref)}">${esc(n.titulo)}<small>${esc(n.ref)}</small><p>${esc(n.n)}</p></a></li>`]), ...mk.filter(x => x[1].n).map(([, m, v]) => [m.t, `<li><a href="${hrefRef(v.ref)}">${esc(v.ref)}<small>${esc(v.t)}</small><p>${esc(m.n)}</p></a></li>`])].sort((a, b) => b[0] - a[0]).map(x => x[1]);
  else if (aba === "marcas") l = mk.filter(x => CORES[x[1].c]).map(([, m, v]) => `<li><a href="${hrefRef(v.ref)}"><span class="m-${m.c}">${esc(v.t)}</span><small>${esc(v.ref)}</small></a></li>`);
  else l = porT(S.salvos).map(([k, s]) => `<li><a href="${k.startsWith("short:") ? linkShort(esc(k.slice(6))) + '" target="_blank" rel="noopener' : hrefRef(s.ref)}">${esc(s.titulo)}<small>${k.startsWith("short:") ? "Short do YouTube" : esc(s.ref || "Breve Catecismo")}</small></a></li>`);
  const vazio = { devocionais: "O que você escrever nos devocionais aparece aqui, por data.", notas: "Toque em Anotar num cartão do feed ou num versículo.", marcas: "Toque num versículo da Bíblia e escolha uma cor.", salvos: "Toque em Salvar num cartão do feed." };
  tela.innerHTML = `<a class="volta" href="#/hoje">${ic("volta")}Hoje</a>` + topo("Diário") + `<nav class="abas">${Object.entries(abas).map(([k, n]) => `<a href="#/diario?a=${k}" ${k === aba ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</nav>${l.length ? `<ul class="lista">${l.join("")}</ul>` : `<p class="vazio">${vazio[aba] || ""}</p>`}`;
}

// ---------- Ajustes
function telaAjustes() {
  const a = S.ajustes, cx = (k, t, d) => `<label class="chave"><span>${t}<small>${d}</small></span><input type="checkbox" data-aj="${k}" ${a[k] ? "checked" : ""}></label>`;
  tela.innerHTML = `<a class="volta" href="#/hoje">${ic("volta")}Hoje</a>` + topo("Ajustes") + `
  <h2>Feed</h2>${cx("som", "Som", "Toca os vídeos com som e lê os cartões em voz alta.")}${cx("auto", "Avançar sozinho", "Passa ao próximo quando o vídeo ou a leitura em voz alta termina.")}
  <h2>Aparência</h2><label class="chave"><span>Tema das páginas</span><select data-aj="tema">${[["auto", "Igual ao aparelho"], ["claro", "Claro"], ["escuro", "Escuro"]].map(([v, n]) => `<option value="${v}" ${a.tema === v ? "selected" : ""}>${n}</option>`).join("")}</select></label>
  <h2>Backup</h2><p>Tudo o que você escreve fica só neste aparelho. Para levar ao outro, salve um backup aqui e abra lá: ele soma os dois, sem apagar nada.</p><div class="fim"><button class="botao" data-a="backup">Salvar backup</button><label class="botao vazado">Abrir backup<input type="file" accept=".json,application/json" id="arq" hidden></label></div>
  <h2>Sobre</h2><p>Você acertou ${S.quiz.certas} de ${S.quiz.total} perguntas do feed.</p><p class="credito">Texto bíblico: Bíblia Livre, © 2018 Diego Santos, Mario Sérgio e Marco Teles, licença Creative Commons Atribuição 3.0 Brasil, via eBible.org. Pequenos ajustes de pontuação e divisão de versículos foram feitos para este app. Breve Catecismo de Westminster (1647) em tradução própria. Plano de leitura de Robert Murray M'Cheyne (1842). Referências cruzadas: openbible.info (CC BY). Pinturas em domínio público ou CC0: Rembrandt, Vermeer, John Martin, Le Sueur, Cranach, Pauwels e Joseph Noel Paton, via Wikimedia Commons. Vídeos de rios: BLM Oregon &amp; Washington (domínio público). Voz gravada com Kokoro (Apache 2.0). Fonte EB Garamond, licença SIL OFL.</p>`;
  tela.onchange = e => { const k = e.target.dataset.aj; if (!k) return; a[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value; grava(); tema(); botaoSom(); };
  acoes.backup = async () => {
    const f = new File([JSON.stringify(S)], `sola-backup-${dataISO()}.json`, { type: "application/json" });
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch { } return; }
    const u = document.createElement("a"); u.href = URL.createObjectURL(f); u.download = f.name; u.click(); setTimeout(() => URL.revokeObjectURL(u.href), 5000); avisa("Backup salvo nos downloads.");
  };
  $("#arq").onchange = async e => { try { const o = JSON.parse(await e.target.files[0].text()); if (!o || !o.marcas || !o.diario) throw 0; juntaBackup(o); if (gravaJa()) avisa("Backup somado a este aparelho."); telaAjustes(); } catch { avisa("Este arquivo não é um backup do app."); } };
}

// ---------- Rotas
const acoes = {};
const ir = h => { if (location.hash === h) rota(); else location.hash = h; };
function tema() { document.documentElement.dataset.tema = S.ajustes.tema; }
function rota() {
  const [cam, qs] = location.hash.replace(/^#\/?/, "").split("?"), [nome = "", a, b] = cam.split("/"), q = new URLSearchParams(qs);
  const noFeed = !nome || nome === "feed"; document.body.classList.toggle("no-feed", noFeed);
  feed.classList.toggle("fora", !noFeed); feed.inert = !noFeed; tela.hidden = noFeed; $("#barra")?.remove();
  for (const k in acoes) delete acoes[k]; tela.oninput = tela.onchange = null;
  const aba = { "": "feed", devocional: "hoje", diario: "hoje", ajustes: "hoje", busca: "biblia", pulpito: "estudos", aprofundar: "estudos", shorts: "estudos", series: "estudos", episodios: "estudos", memorizar: "hoje", familia: "hoje", oracoes: "hoje" }[nome] ?? nome;
  $$("#nav a").forEach(x => x.dataset.n === aba ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current"));
  retoma(); if (noFeed) { if (ativo) { pinta(ativo); fala(); } return; }
  cala(); ({ hoje: telaHoje, devocional: () => telaDevocional(a), biblia: () => telaBiblia(a ?? S.ultimo.b, b ?? S.ultimo.c, q), busca: () => telaBusca(q), planos: () => telaPlanos(q), estudos: () => a ? telaEstudo(a) : telaEstudos(), pulpito: () => telaPulpito(a), aprofundar: () => telaAprofundar(q), shorts: telaShorts, series: telaSeries, episodios: () => telaEpisodios(a), memorizar: telaMemorizar, familia: telaFamilia, oracoes: () => telaOracoes(a), diario: () => telaDiario(q), ajustes: telaAjustes }[nome] || telaHoje)();
  if (!q.get("v")) scrollTo(0, 0);
}
tela.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b) acoes[b.dataset.a]?.(b); });
tela.addEventListener("change", e => { if (e.target.dataset.l) { marcaLeitura(e.target.dataset.l, e.target.checked); } });

(async () => {
  tema(); botaoSom();
  try { [BIBLIA, MCHEYNE] = await Promise.all(["data/biblia.json", "data/mcheyne.json"].map(u => fetch(u).then(r => { if (!r.ok) throw r.status; return r.json(); }))); }
  catch { $("#abrindo").innerHTML = `<p>Não consegui carregar a Bíblia. Verifique a internet e abra o app de novo.</p>`; return; }
  PAL_REF = PALAVRAS.map(p => { const r = lerRef(p[4]); return [r[0], r[1], r[3]].join("."); });
  if (!Object.keys(S.shorts).length) { for (const s of SUGESTOES) for (const [id, titulo] of s.v) S.shorts[id] = { t: 1, titulo, canal: s.canal }; grava(); }   // aparelho novo já vem com os pregadores sugeridos
  acrescenta(6); $("#abrindo").remove(); addEventListener("hashchange", rota); rota();
  navigator.storage?.persist?.(); navigator.serviceWorker?.register("sw.js").catch(() => { });
})();
