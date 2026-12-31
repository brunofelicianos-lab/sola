// Fundos animados dos cartões, desenhados na hora (sem vídeo, sem internet).
const CENARIOS = (() => {
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const grad = (g, w, h, cores) => { const l = g.createLinearGradient(0, 0, 0, h); cores.forEach(([p, c]) => l.addColorStop(p, c)); g.fillStyle = l; g.fillRect(0, 0, w, h); };
  const brilho = (g, x, y, r, cor) => { const l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, cor); l.addColorStop(1, "transparent"); g.fillStyle = l; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const serra = (g, w, h, y, amp, f, cor) => { g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 6; x += 6) { const u = x / w; g.lineTo(x, y + amp * (Math.sin(u * 5.1 + f) * .5 + Math.sin(u * 11.3 + f * 2.1) * .28 + Math.sin(u * 27 + f * 3.7) * .08)); } g.lineTo(w, h); g.fillStyle = cor; g.fill(); };
  const estrelas = (g, w, h, t, s, n) => { const r = rnd(s); for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h * .75, a = .35 + .65 * Math.abs(Math.sin(t * (.3 + r() * .9) + r() * 9)); g.fillStyle = `rgba(255,250,235,${a * (.3 + r() * .7)})`; const d = .5 + r() * 1.5; g.beginPath(); g.arc(x, y, d, 0, 7); g.fill(); } };
  return {
    noite(g, w, h, t, s) {
      grad(g, w, h, [[0, "#060b1f"], [.55, "#14264d"], [.85, "#3a4f78"], [1, "#0a1020"]]);
      g.save(); g.translate(w * .5, h * 1.1); g.rotate(-t * .004); g.translate(-w * .5, -h * 1.1); estrelas(g, w * 1.2, h * 1.2, t, s, 190); g.restore();
      const k = (t + s) % 9; if (k < .7) { const x = w * (.2 + k * .8), y = h * (.12 + k * .16); const l = g.createLinearGradient(x - 90, y - 38, x, y); l.addColorStop(0, "transparent"); l.addColorStop(1, "rgba(255,255,255,.9)"); g.strokeStyle = l; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - 90, y - 38); g.lineTo(x, y); g.stroke(); }
      serra(g, w, h, h * .84, h * .06, s, "#0c1630"); serra(g, w, h, h * .91, h * .05, s + 2, "#050a18");
    },
    mar(g, w, h, t, s) {
      const y0 = h * .56; grad(g, w, h, [[0, "#12263f"], [.35, "#7d4b57"], [.56, "#f0a566"], [.57, "#40364a"], [1, "#081320"]]);
      brilho(g, w * .5, y0, h * .34, "rgba(255,205,130,.55)");
      g.fillStyle = "#ffe5b0"; g.beginPath(); g.arc(w * .5, y0, w * .1, Math.PI, 0); g.fill();
      for (let i = 0; i < 46; i++) { const p = i / 46, y = y0 + (h - y0) * p * p + 2, lx = w * (.09 + p * .5) * (.5 + .5 * Math.abs(Math.sin(i * 7.3 + t * .9))); g.fillStyle = `rgba(255,${190 - p * 60 | 0},${120 - p * 30 | 0},${.5 * (1 - p)})`; g.fillRect(w * .5 - lx / 2 + Math.sin(t * .7 + i) * 9 * p, y, lx, 1 + p * 4); }
      for (let k = 0; k < 4; k++) { const y = h * (.72 + k * .08); g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 8; x += 8) g.lineTo(x, y + Math.sin(x / w * (6 - k) + t * (.5 + k * .13) + k * 2) * h * .009 * (1 + k * .5)); g.lineTo(w, h); g.fillStyle = `rgba(6,16,30,${.24 + k * .08})`; g.fill(); }
    },
    montes(g, w, h, t, s) {
      grad(g, w, h, [[0, "#1b3f55"], [.45, "#6d9a9b"], [.65, "#e8c9a0"], [1, "#26443f"]]);
      brilho(g, w * .7, h * .5, h * .4, "rgba(255,232,190,.6)");
      [["#7f9d99", .56, .1], ["#55807c", .64, .09], ["#33605d", .73, .08], ["#1c413f", .82, .07], ["#0c2624", .91, .06]].forEach(([c, y, a], i) => {
        serra(g, w, h, h * y, h * a, s + i * 1.9, c);
        const m = g.createLinearGradient(0, h * y, 0, h * (y + .16)); m.addColorStop(0, "transparent"); m.addColorStop(.6, `rgba(240,228,205,${.13 + .05 * Math.sin(t * .4 + i)})`); m.addColorStop(1, "transparent"); g.fillStyle = m; g.fillRect(0, h * y, w, h * .16);
      });
      g.strokeStyle = "rgba(20,40,42,.7)"; g.lineWidth = 1.4; for (let i = 0; i < 5; i++) { const x = ((t * 9 + i * 23 + s) % (w + 80)) - 40, y = h * .3 + i * 9 + Math.sin(t + i) * 5, a = 4 + Math.sin(t * 5 + i) * 2.5; g.beginPath(); g.moveTo(x - 7, y - a); g.quadraticCurveTo(x - 2, y - 2, x, y); g.quadraticCurveTo(x + 2, y - 2, x + 7, y - a); g.stroke(); }
    },
    luz(g, w, h, t, s) {
      grad(g, w, h, [[0, "#3d5147"], [.5, "#15241f"], [1, "#060d0b"]]);
      g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 7; i++) { const a = -.55 + i * .17 + Math.sin(t * .13 + i * 1.7) * .05, o = .05 + .05 * Math.sin(t * .35 + i * 2.3 + s); const x = w * .72; g.save(); g.translate(x, -h * .08); g.rotate(a + .25); const l = g.createLinearGradient(0, 0, 0, h * 1.15); l.addColorStop(0, `rgba(255,236,180,${o + .1})`); l.addColorStop(1, "transparent"); g.fillStyle = l; g.beginPath(); g.moveTo(-6, 0); g.lineTo(6, 0); g.lineTo(w * .13, h * 1.2); g.lineTo(-w * .13, h * 1.2); g.fill(); g.restore(); }
      const r = rnd(s); for (let i = 0; i < 60; i++) { const x = (r() * w + Math.sin(t * .2 + i) * 18 + w) % w, y = (r() * h + t * (3 + r() * 6)) % h; g.fillStyle = `rgba(255,240,200,${.12 + .4 * r() * Math.abs(Math.sin(t * .5 + i))})`; g.beginPath(); g.arc(x, y, .6 + r() * 1.6, 0, 7); g.fill(); } g.restore();
    },
    brasa(g, w, h, t, s) {
      grad(g, w, h, [[0, "#0d0709"], [.6, "#2a0f0d"], [1, "#7a2412"]]);
      brilho(g, w * .5, h * 1.05, h * (.5 + .02 * Math.sin(t * 3)), "rgba(255,120,40,.55)");
      g.save(); g.globalCompositeOperation = "lighter"; const r = rnd(s); for (let i = 0; i < 90; i++) { const v = 14 + r() * 40, p = ((r() * h + t * v) % h) / h, x = r() * w + Math.sin(t * (.4 + r()) + i) * 22 * p, d = .6 + r() * 1.9; g.fillStyle = `rgba(255,${130 + r() * 90 | 0},60,${(1 - p) * .9})`; g.beginPath(); g.arc(x, h - p * h, d, 0, 7); g.fill(); } g.restore();
    },
    trigo(g, w, h, t, s) {
      grad(g, w, h, [[0, "#3b4a63"], [.4, "#c98a5a"], [.62, "#f4c878"], [1, "#4a2c12"]]);
      brilho(g, w * .3, h * .55, h * .4, "rgba(255,235,170,.6)"); serra(g, w, h, h * .66, h * .03, s, "#8d5f2c");
      const r = rnd(s); for (let c = 0; c < 3; c++) { const cor = ["#a8742f", "#7c4f1d", "#3a220c"][c], n = 60 - c * 10; g.strokeStyle = g.fillStyle = cor; for (let i = 0; i < n; i++) { const x = (i + r()) / n * w * 1.1 - w * .05, a = h * (.2 + c * .05 + r() * .07), b = h * (1 + c * .02), v = Math.sin(t * .9 + x / w * 4 + c) * w * .03 + w * .015; g.lineWidth = 1 + c * .7; g.beginPath(); g.moveTo(x, b); g.quadraticCurveTo(x, b - a * .6, x + v, b - a); g.stroke(); g.save(); g.translate(x + v, b - a); g.rotate(v / w * 7); g.beginPath(); g.ellipse(0, -7 - c * 2, 2 + c, 9 + c * 3, 0, 0, 7); g.fill(); g.restore(); } }
    },
    deserto(g, w, h, t, s) {
      grad(g, w, h, [[0, "#26305a"], [.4, "#8c5673"], [.6, "#eea070"], [1, "#5d2b22"]]);
      estrelas(g, w, h * .4, t, s, 40); g.fillStyle = "#fff0d2"; g.beginPath(); g.arc(w * .72, h * .2, w * .055, 0, 7); g.fill(); brilho(g, w * .72, h * .2, w * .32, "rgba(255,230,200,.35)");
      [["#c97a56", .62], ["#a2553f", .71], ["#73352c", .81], ["#3d1a1a", .91]].forEach(([c, y], i) => { g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 6; x += 6) { const u = x / w; g.lineTo(x, h * y + h * .05 * Math.sin(u * (3 + i) + s + i * 2)); } g.lineTo(w, h); g.fillStyle = c; g.fill(); });
      const r = rnd(s); for (let i = 0; i < 50; i++) { const x = (r() * w + t * (20 + r() * 40)) % w; g.fillStyle = `rgba(255,220,180,${r() * .35})`; g.fillRect(x, h * (.6 + r() * .4) + Math.sin(t + i) * 4, 2 + r() * 5, 1); }
    }
  };
})();
