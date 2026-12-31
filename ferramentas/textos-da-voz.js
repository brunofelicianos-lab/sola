// Lista em JSON tudo o que o app lê em voz alta. Uso: node ferramentas/textos-da-voz.js > textos.json
const fs = require("fs"), vm = require("vm"), R = f => fs.readFileSync(__dirname + "/../" + f, "utf8"), el = { classList: { add() { }, remove() { } } };
const c = { console, structuredClone, navigator: {}, Audio: class { }, fetch: () => new Promise(() => { }), localStorage: { getItem() { return null; }, setItem() { } }, document: { addEventListener() { }, querySelector: () => el, querySelectorAll: () => [] }, addEventListener() { }, setInterval() { }, setTimeout() { return 1; }, clearTimeout() { } };
vm.createContext(c);
vm.runInContext(["devocionais.js", "cartoes.js", "aprofundar.js", "series.js", "mais.js", "base.js", "oracoes.js", "voz.js"].map(R).join("\n") + `;BIBLIA = ${R("data/biblia.json")}; console.log(JSON.stringify(textosDaVoz().map(t => [nomeVoz(t), t])))`, c);
