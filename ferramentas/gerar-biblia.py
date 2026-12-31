"""Converte o porbr2018_vpl.txt (Bíblia Livre, ebible.org) em data/biblia.json.
Uso: python3 gerar-biblia.py porbr2018_vpl.txt ../data/biblia.json"""
import json, re, sys
livros = []; atual = None
for l in open(sys.argv[1], encoding="utf-8-sig"):
    m = re.match(r"(\w+) (\d+):(\d+) ?(.*)", l)
    if not m: continue
    b, c, v, t = m[1], int(m[2]), int(m[3]), m[4]
    t = re.sub(r"\[\((?!disse)[^)]*\) ?\] ?: ?", "", t)        # letras hebraicas do Salmo 119
    t = t.replace(" ]", "]").replace("´", "'").replace("Jesus}", "Jesus").replace("galileu ,", "galileu,")
    t = t.replace("RP, TR, NA e SBL: temos ", "").replace("perseguem, perseguem”. Comparar com Lucas 6:27,28", "perseguem;")  # notas que vazaram
    t = re.sub(r"\s+([,.;:!?”’)])", r"\1", t)
    t = re.sub(r"(?<=[!?.,;:\w]) - ?(?=\w)", " – ", t) if re.search(r" - |[!?] -", t) else t
    t = re.sub(r"\s*-\s+|\s+-", "-", t).replace(" [-", "[-")
    t = re.sub(r",(?=[^\W\d])", ", ", t)
    t = re.sub(r"\s+", " ", t).strip()
    if b != atual: livros.append([]); atual = b
    caps = livros[-1]
    while len(caps) < c: caps.append([])
    if (b, c, v) == ("MAR", 5, 18):                              # na fonte, 18 e 19 vêm juntos
        i = t.index("Porém Jesus não"); caps[-1] += [t[:i].strip(), t[i:]]; continue
    assert len(caps[-1]) == v - 1, (b, c, v)
    caps[-1].append(t)
assert len(livros) == 66
json.dump(livros, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(sum(len(b) for b in livros), "capítulos,", sum(len(c) for b in livros for c in b), "versículos")
