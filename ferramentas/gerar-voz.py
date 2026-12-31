# Grava com Kokoro (voz Santa) o que o app lê em voz alta. Só faz o que falta, então pode parar e continuar.
# Uso: node ferramentas/textos-da-voz.js > textos.json && ~/.venvs/hyperframes/bin/python ferramentas/gerar-voz.py textos.json [parte] [partes] [limite]
import json, os, re, subprocess, sys
import numpy as np, onnxruntime as ort
from kokoro_onnx import Kokoro
VOZ, RITMO = "pm_santa", .92
AQUI = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "voz")
ORD = {"1": ("Primeira", "Primeiro"), "2": ("Segunda", "Segundo"), "3": ("Terceira", "Terceiro")}

def falado(t):   # só muda o jeito de ler; o texto do app fica igual
    t = t.replace("SENHOR", "Senhor").replace("Mc ", "Marcos ")
    t = re.sub(r"\b([123]) (Samuel|Reis|Crônicas)", lambda m: f"{ORD[m[1]][1]} {m[2]}", t)
    t = re.sub(r"\b([123]) (Coríntios|Tessalonicenses|Timóteo|Pedro|João)", lambda m: f"{ORD[m[1]][0]} {m[2]}", t)
    t = re.sub(r"([Ee]m )?\b(\d+)\.(\d+)", lambda m: ("no capítulo " if m[1] else "capítulo ") + f"{m[2]}, versículo {m[3]}" if m[1] or t[m.start() - 1] == "(" else f"{m[2]}, versículo {m[3]}", t)
    return re.sub(r"[“”‘’\"]", "", t)

def main():
    lista = json.load(open(sys.argv[1])); a = [int(x) for x in sys.argv[2:]] + [0, 1, 10**9][len(sys.argv) - 2:]
    falta = [x for x in lista if not os.path.exists(f"{AQUI}/{x[0]}.mp3")][a[0]::a[1]][:a[2]]
    h = os.path.expanduser("~/.cache/hyperframes/tts/"); o = ort.SessionOptions(); o.intra_op_num_threads = 2
    k = Kokoro.from_session(ort.InferenceSession(h + "models/kokoro-v1.0.onnx", o, providers=["CPUExecutionProvider"]), h + "voices/voices-v1.0.bin")
    for n, t in falta:
        som, r = k.create(falado(t), voice=VOZ, speed=RITMO, lang="pt-br")
        som = np.concatenate([som, np.zeros(int(r * .25), som.dtype)]); tmp = f"{AQUI}/{n}.tmp"
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "f32le", "-ar", str(r), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-17:TP=-1.5", "-ar", "24000", "-b:a", "48k", "-f", "mp3", tmp], input=som.astype("float32").tobytes(), check=True)
        os.replace(tmp, f"{AQUI}/{n}.mp3")
if __name__ == "__main__": main()
