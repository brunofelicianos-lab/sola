// Sugestões de Shorts do YouTube, por pregador. Já vêm no feed em aparelho novo; a pessoa tira o que não quiser. [código do vídeo, título]
const SUGESTOES = [
  { canal: "Augustus Nicodemus", v: [
    ["wyXQ-_U3iPc", "Como saber se sou salvo?"], ["rHrhudTDZxQ", "Qual a maneira correta de orar?"], ["n5gVD7KTxa8", "Como se aproximar de Deus?"], ["swbHsgOvay8", "De onde vem o termo Filho do Homem?"],
    ["yQWi8k3f8AE", "Por que a teologia da prosperidade é antibíblica?"], ["n_EUtmutb2I", "Por que a Bíblia protestante tem menos livros?"], ["sAwwPYlhMSk", "Deus nos pune mesmo quando pedimos perdão?"], ["REHd4lX9btE", "Como perdoar sem sentir dor?"],
    ["WIYvAEjaJ90", "Como lidar com a ansiedade?"], ["bb-xW5ExO7M", "Como jejuar de forma correta?"], ["0ZlpYibD78w", "Devemos frequentar uma igreja?"], ["xyrFuhD0BWc", "Você reconhece a graça de Deus em sua vida?"],
    ["Iiojpo0SHMw", "Sofrer por Cristo vale a pena?"], ["sw4YiVCYzIE", "A quebra de maldições existe?"], ["h_l8fzhM2QY", "Quais são os pecados da língua?"], ["NyZD07gQpCc", "Como lidar com a rejeição?"], ["SHTRnzOGQGo", "Posso me batizar mais de uma vez?"], ["mAicCbCWRVo", "Quem fez as estrelas dormiu debaixo delas"]] },
  { canal: "Hernandes Dias Lopes", v: [
    ["HAHma_dz0FY", "Por que Jesus morreu na cruz?"], ["DqK54Uocc80", "A prova máxima do amor de Deus"], ["SGehPfe8U2E", "Só gente perfeita entra no céu?"], ["R6gFqlgmAvY", "É tarde demais para ser salvo?"],
    ["GJdQXptojsY", "O verdadeiro propósito das boas obras"], ["j1ZBd1FY7FU", "A prova definitiva da sua conversão"], ["vx5-vrwwo20", "Você está perdido dentro da igreja?"], ["IA_ogAcFHwU", "A morte não teve a última palavra"],
    ["d9SSLeQjK18", "O antídoto bíblico para a ansiedade"], ["5fxR41ApKZs", "Como não temer o mal?"], ["67nph_TJ6kA", "Como alcançar a misericórdia de Deus?"], ["ewEplThM-sU", "A volta de Cristo: você está preparado?"],
    ["O3NHBC9zeQg", "Como ter alegria em meio às lutas?"], ["VhhWLM7q5uk", "A marca do verdadeiro discípulo"], ["xuOkeNYG6HE", "Por que você reclama tanto?"], ["tLt2noiIC3Q", "Onde está sua verdadeira esperança?"], ["D2wsmKNkOTA", "O perigo mortal da incredulidade"], ["MMRd03Q4o1I", "Jesus, o único caminho para Deus"]] },
  { canal: "Heber Campos Jr.", nota: "cortes de vários canais", v: [
    ["XipzHmgDu_8", "Cristo deve ser tudo"], ["J2CdNW5XAEQ", "O mesmo evangelho é capaz de salvar a todos"], ["Z8Dxo8LDrH4", "A graça de Deus"], ["UgsVjUiI6nQ", "Não volte para uma vida de escravidão"],
    ["uxD-1SLFiD8", "O que Deus quer para mim?"], ["0-NXtquX2hw", "É possível compreender a vontade de Deus?"], ["Gcts1GiSlqM", "Romanos 8 e a predestinação"], ["XGEnjpa49ZY", "Deus dispõe os corações"],
    ["VFLBe4GfkoE", "Por que nem sempre tudo sai como planejado?"], ["P4RBUUfZKaM", "Jesus também tinha que crer na promessa do Pai"], ["PokLnHJotsk", "Evangelho: a verdade que desperta desprezo"], ["IOPzamLRb0E", "As consequências do pecado têm solução"],
    ["Oi2t998Uvwo", "Pecado e sofrimento"], ["oMSInqY-PEQ", "O pecado nasce no coração antes da ação"], ["WltNWiQ6ibA", "Reconheça o seu pecado e o confesse a Deus"], ["WoptzulVZ34", "Na batalha espiritual, o foco tem que ser Cristo"],
    ["1TX2Bq1hGNQ", "Impressões: sentimentos ou voz de Deus?"], ["xRHl6R5dq8w", "Não julgueis: o que Jesus quis dizer?"], ["1vVqZT5QemY", "Você não pode servir a Deus e ao dinheiro"], ["6-eRFMRaZXc", "Os Cânones de Dort"]] },
  { canal: "Emilio Garofalo Neto", nota: "cortes de vários canais", v: [
    ["HF8rlnwqTNM", "O Deus que vence o mal"], ["KtdIWnAe2dU", "Sacrifícios que são investimentos"], ["SPa4UMAtCEU", "O que é um cristão?"], ["YZRlR8GViEw", "Não confunda legalismo com evangelho"],
    ["DyGiD4HWOcU", "Existe verdade absoluta? Como interpretar um texto bíblico?"], ["hYUEzrvQ2L8", "Lidando com o luto olhando para a ressurreição"], ["6j7o1RMgYuI", "A vitória sobre a morte e a volta de Cristo"], ["9bKUfzYWiTI", "Vivemos nos últimos dias?"],
    ["ccuA7tcZuj0", "Teologia esfria o crente?"], ["ueQmBPoPcMs", "O engano do pensamento secular"], ["RQsT274-II4", "O que é um casamento?"], ["O2E_w6ba4Zg", "Qual a esperança de Jó?"],
    ["G9NvAZvHz0w", "Quando Deus nos faz sangrar"], ["lqalNdl9CIQ", "Um pacto na eternidade: Davi e Mefibosete"], ["kxlZ9GWLw00", "Foi isso que Jesus fez por nós"], ["23X8Tlu7cmo", "Temos um Rei"],
    ["bunvxdMLXD0", "Não desista"], ["3TQyNbXYfA8", "Não se encante com as coisas daqui"], ["9X3H3csGeQY", "O preço de seguir a Jesus"], ["7fb7vxPR6ho", "O alívio de não ter que lutar mais contra si mesmo"]] },
  { canal: "Paulo Junior", nota: "cortes de vários canais", v: [
    ["vyvcOHrTLKM", "Salvação pela graça: crendo somente em Cristo"], ["dhe0jitjCPg", "Inocência não leva ao céu: a justiça de Cristo"], ["uIvl6hc2IRg", "O que realmente aconteceu com Jesus na cruz?"], ["08tKrFv0gOk", "Dependência exclusiva em Cristo é necessária"],
    ["aLHybm50tac", "A graça nos salva do poder do pecado"], ["r-mbtre0KHU", "Como pode Deus perdoar uma pessoa como eu?"], ["RjkPrUwcX-U", "Negue-se a si mesmo e tome a sua cruz"], ["riNC3VyvhvM", "Conversão verdadeira: a ruptura com o mundo"],
    ["nJK_R9YD7RI", "O verdadeiro cristão pelos frutos"], ["7t-N0-88xPs", "Sentir o peso do pecado é prova de filiação"], ["Ndq1s8Ir0_o", "Confesse o seu pecado"], ["UWBMBxvMT9g", "A santidade de Deus e o pecado"],
    ["6yiWzGQn1Mk", "A soberania de Deus sobre o sofrimento"], ["nO2F5mBhNrE", "Conheça a Deus"], ["jkuLXcE2bXM", "Heróis da fé: homens de oração"], ["YtGMhHlLvpg", "Por que suas orações não são respondidas"],
    ["nnSi9YAtn2g", "A importância do culto familiar"], ["0H3qAe_zj70", "A família é um reflexo da igreja"], ["fUBE1FdnUDs", "Nenhum sucesso compensa perder a família"], ["BoCI6fvQ6BM", "Você não pode ir à igreja só quando quer"]] }
];
const linkShort = id => `https://www.youtube.com/shorts/${id}`;
const idsDoTexto = t => [...new Set([...t.matchAll(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|live\/|watch\?(?:[^\s]*&)?v=))([\w-]{11})(?![\w-])/g)].map(m => m[1]))];

// Player oficial do YouTube: criado só no cartão que está na tela
const manda = (el, func) => $("iframe", el)?.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: [] }), "https://www.youtube-nocookie.com");
function tocaShort(el, id) {
  el.classList.toggle("mudo", !S.ajustes.som);
  if ($("iframe", el)) { manda(el, S.ajustes.som ? "unMute" : "mute"); manda(el, "playVideo"); return; }
  const f = document.createElement("iframe");
  f.title = "Vídeo do YouTube"; f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"; f.referrerPolicy = "strict-origin-when-cross-origin";
  f.src = `https://www.youtube-nocookie.com/embed/${id}?` + new URLSearchParams({ autoplay: 1, mute: S.ajustes.som ? 0 : 1, playsinline: 1, rel: 0, enablejsapi: 1, origin: location.origin });
  f.onload = () => f.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1 }), "https://www.youtube-nocookie.com");
  $(".tubo", el).replaceChildren(f);
}
addEventListener("message", e => {
  if (e.origin !== "https://www.youtube-nocookie.com" || !ativo || e.source !== $("iframe", ativo)?.contentWindow) return;
  let i; try { i = JSON.parse(e.data).info; } catch { return; }
  if (i?.playerState === 1 || i?.currentTime) ultimoToque = Date.now();   // assistir conta como tempo de uso
  if (i?.playerState === 0 && !$("dialog[open]")) { if (S.ajustes.auto) passa(1); else manda(ativo, "playVideo"); }
});

function telaShorts() {
  const meus = vivos(S.shorts).sort((a, b) => b[1].t - a[1].t);
  tela.innerHTML = `<a class="volta" href="#/estudos">${ic("volta")}Estudos</a>` + topo("Shorts do YouTube") + `
  <p>No YouTube, toque em Compartilhar, copie o link e cole aqui. Pode colar vários de uma vez.</p>
  <form class="busca" id="cola"><input name="l" aria-label="Link do YouTube" placeholder="Cole o link do vídeo" autocomplete="off" required><button class="botao">Adicionar</button></form>
  <h2>Sugestões</h2><ul class="lista">${SUGESTOES.map((s, n) => { const falta = s.v.filter(([id]) => !S.shorts[id] || S.shorts[id].x).length; return `<li class="short"><span>${esc(s.canal)}<small>${s.v.length} vídeos, ${s.nota || "do canal dele"}</small></span><button class="botao vazado" data-a="canal" data-n="${n}" ${falta ? "" : "disabled"}>${falta ? "Pôr no feed" : "No feed"}</button></li>`; }).join("")}</ul>
  <h2>No seu feed</h2>${meus.length ? `<ul class="lista">${meus.map(([id, v]) => `<li class="short"><a href="${linkShort(id)}" target="_blank" rel="noopener">${esc(v.titulo)}<small>${esc(v.canal)}</small></a><button class="ico" data-a="tira" data-id="${id}" aria-label="Tirar do feed: ${esc(v.titulo)}">${ic("lixo")}</button></li>`).join("")}</ul>` : `<p class="vazio">Nenhum Short ainda. Cole um link ou use uma das sugestões.</p>`}
  <p class="credito">Os vídeos tocam pelo player do YouTube, com internet, e podem mostrar anúncios. Eles pertencem aos canais que os publicaram.</p>`;
  acoes.canal = b => { const s = SUGESTOES[b.dataset.n]; for (const [id, titulo] of s.v) if (!S.shorts[id] || S.shorts[id].x) S.shorts[id] = { t: Date.now(), titulo, canal: s.canal }; grava(); telaShorts(); avisa(`${s.canal} está no seu feed.`); };
  acoes.tira = b => { S.shorts[b.dataset.id] = { ...S.shorts[b.dataset.id], t: Date.now(), x: 1 }; grava(); telaShorts(); };
  $("#cola").onsubmit = async e => {
    e.preventDefault(); const ids = idsDoTexto(e.target.l.value), b = $("button", e.target); if (!ids.length) return avisa("Não achei um link do YouTube aí.");
    b.disabled = true; let ok = 0;
    for (const id of ids) try {
      const r = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(linkShort(id))); if (!r.ok) continue;
      const d = await r.json(); S.shorts[id] = { t: Date.now(), titulo: d.title.replace(/\s*#\S+/g, "").replace(/[\s-]+$/, "").trim() || d.title, canal: d.author_name }; ok++;
    } catch { }
    grava(); if (location.hash.startsWith("#/shorts")) telaShorts();
    avisa(ok === ids.length ? (ok > 1 ? `${ok} vídeos no seu feed.` : "Vídeo no seu feed.") : navigator.onLine ? `${ids.length - ok} não pode ser usado: é privado ou o dono não permite.` : "Sem internet. Tente de novo depois.");
  };
}
