# Referências cruzadas de openbible.info (CC BY), as 8 mais votadas por versículo. Uso: python3 -I gerar-cruzadas.py cross_references.txt biblia.json saida.json
import sys, json
B = json.load(open(sys.argv[2])); N = "Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split()
I = {n: i for i, n in enumerate(N)}; fora = set(); D = {}
def le(s):
    l, c, v = s.split("."); 
    if l not in I: fora.add(l); return None
    b, c, v = I[l], int(c), int(v)
    return (b, c, v) if c <= len(B[b]) and v <= len(B[b][c - 1]) and B[b][c - 1][v - 1] else None
perdidas = 0
for L in open(sys.argv[1]).read().split("\n")[1:]:
    p = L.split("\t")
    if len(p) < 3: continue
    a = le(p[0]); t = p[1].split("-"); x = le(t[0]); y = le(t[1]) if len(t) > 1 else x
    if not a or not x or not y: perdidas += 1; continue
    if int(p[2]) < 1: continue
    if y[:2] != x[:2]: y = x   # trecho que passa de capítulo: fica o começo
    D.setdefault(a, []).append((int(p[2]), ".".join(map(str, x)) + (f"-{y[2]}" if y != x else "")))
S = {}
for a, l in D.items():
    vis, o = set(), []
    for _, r in sorted(l, key=lambda z: -z[0]):
        k = r.split("-")[0]
        if k not in vis: vis.add(k); o.append(r)
    S[".".join(map(str, a))] = " ".join(o[:8])
json.dump(S, open(sys.argv[3], "w"), separators=(",", ":")); print(len(S), "versículos,", perdidas, "descartadas, fora:", fora)
print({k: S[k] for k in ("44.8.28", "42.3.16", "18.23.1")})
