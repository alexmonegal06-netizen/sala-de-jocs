// Dibuix de l'habitació i les coses. Cada cosa es dibuixa dins d'una casella de 100 × 100, recolzada a baix.
const Dibuix = (() => {
  const PARETS = [['#f7d9b8', '#f2caa0', '#b9704a', '#8d4f33'], ['#bfe0d6', '#aed4c8', '#d59a5b', '#a8713a'], ['#f3c4c4', '#ecb2b4', '#8f6a56', '#6b4c3c'], ['#cfd8ee', '#bcc8e4', '#c98f5f', '#976540'], ['#f6e3a1', '#eed587', '#a65f4c', '#7c4437']];
  const ov = (g, x, y, a, b, c, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
  const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const po = (g, p, c) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  const li = (g, p, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const N = '#33261f';
  // q = cosa (mira a la dreta); t = temps en segons; m = es mou
  const COSES = {
    pilota(g, q, t, m) { g.translate(50, 68); if (m) g.rotate(t * 9); ov(g, 0, 0, 32, 32, '#e8483f'); g.save(); g.beginPath(); g.arc(0, 0, 32, 0, 7); g.clip(); ov(g, -34, 0, 24, 40, '#fff'); ov(g, 34, 0, 24, 40, '#2f7fc2'); g.restore(); ov(g, -9, -13, 7, 5, '#ffffff99', -.6); },
    gat(g, q, t, m) {
      const c = q.st === 2 ? '#8e8a93' : '#f0933a', f = q.st === 2 ? '#6f6b75' : '#d5752a';
      li(g, [[20, 82], [8, 66 + Math.sin(t * 3) * 4], [13, 46]], c, 9); ov(g, 45, 76, 30, 23, c); for (const x of [34, 44]) rr(g, x - 2, 55, 5, 17, 3, f); rr(g, 24, 84, 12, 16, 5, f); rr(g, 58, 82, 12, 18, 5, c);
      po(g, [[53, 40], [56, 17], [71, 32]], c); po(g, [[74, 32], [90, 18], [91, 42]], c); ov(g, 72, 48, 22, 19, c); ov(g, 66, 45, 3.5, 5.5, N); ov(g, 82, 45, 3.5, 5.5, N); ov(g, 75, 53, 3.5, 2.5, '#d9525e'); li(g, [[88, 52], [101, 49]], N, 1.6); li(g, [[88, 56], [100, 58]], N, 1.6);
      if (q.st === 2) for (const [x, y] of [[30, 60], [52, 100], [94, 34]]) ov(g, x, y + (t * 30 % 12), 3, 5, '#5bb8e0');
    },
    gos(g, q, t, m) { const p = m ? Math.sin(t * 28) * 7 : 0; li(g, [[16, 68], [5, 50 + Math.sin(t * 9) * 7]], '#7a5236', 8); for (const [x, s] of [[24, 1], [38, -1], [56, 1], [66, -1]]) rr(g, x - 5 + p * s, 80, 11, 20, 5, '#6a452c'); rr(g, 14, 56, 58, 32, 16, '#8f6240'); ov(g, 40, 66, 13, 10, '#f4e6d2'); ov(g, 74, 48, 19, 18, '#8f6240'); rr(g, 78, 48, 21, 15, 7, '#f4e6d2'); ov(g, 97, 50, 5, 4, N); ov(g, 78, 43, 3.6, 4.6, N); ov(g, 61, 50, 8, 17, '#5b3a24', .25); rr(g, 60, 64, 25, 6, 3, '#e8483f'); },
    gerro(g, q) {
      if (q.st === 1) { for (const [x, a] of [[18, .3], [40, -.4], [64, .5], [82, -.2]]) { g.save(); g.translate(x, 92); g.rotate(a); po(g, [[-11, 6], [-6, -11], [9, -6], [11, 7]], '#3d7ea6'); po(g, [[-7, -1], [8, 1], [8, 4], [-8, 3]], '#fff'); g.restore(); } li(g, [[28, 84], [54, 76], [74, 84]], '#4d9156', 4); ov(g, 54, 74, 8, 8, '#ef6f8b'); return; }
      li(g, [[50, 45], [38, 17]], '#4d9156', 4); li(g, [[50, 45], [62, 13]], '#4d9156', 4); ov(g, 37, 15, 10, 10, '#ef6f8b'); ov(g, 37, 15, 4, 4, '#ffd95a'); ov(g, 63, 12, 10, 10, '#fff'); ov(g, 63, 12, 4, 4, '#ffd95a'); po(g, [[37, 38], [63, 38], [59, 50], [74, 68], [62, 100], [38, 100], [26, 68], [41, 50]], '#3d7ea6'); po(g, [[28, 65], [72, 65], [71, 76], [29, 76]], '#fff');
    },
    pastis(g, q) {
      if (q.st === 1) { ov(g, 50, 93, 42, 8, '#8a4b2f'); ov(g, 44, 88, 27, 8, '#ffd3de'); ov(g, 70, 90, 13, 6, '#ffd3de'); ov(g, 32, 83, 7, 7, '#d32f3f'); return; }
      rr(g, 12, 93, 76, 7, 3, '#e9edf0'); rr(g, 20, 58, 60, 35, 5, '#8a4b2f'); rr(g, 20, 74, 60, 6, 0, '#fff0d8'); rr(g, 17, 50, 66, 15, 7, '#ffd3de'); for (const x of [26, 44, 62, 76]) ov(g, x, 65, 6, 8, '#ffd3de'); ov(g, 50, 43, 9, 9, '#d32f3f'); li(g, [[50, 35], [57, 25]], '#4d9156', 3);
    },
    caixa(g, q) { rr(g, 16, 34, 68, 66, 4, '#cf9a5e'); rr(g, 16, 34, 68, 13, 4, '#b67f45'); rr(g, 43, 34, 14, 66, 0, '#e6c48f'); li(g, [[24, 88], [24, 74], [19, 79]], '#8a5c2e', 3); li(g, [[24, 74], [29, 79]], '#8a5c2e', 3); },
    petard(g, q, t) { g.save(); g.translate(50, 100); g.rotate(-.16); rr(g, -14, -66, 28, 66, 6, q.st === 2 ? '#a4636a' : '#e8483f'); rr(g, -14, -50, 28, 9, 0, '#ffd95a'); rr(g, -14, -20, 28, 9, 0, '#ffd95a'); li(g, [[0, -66], [4, -78], [13, -82]], N, 4); if (q.st !== 2) { ov(g, 14, -83, 7 + Math.sin(t * 22) * 2, 7, '#ffb020'); ov(g, 14, -83, 3, 3, '#fff'); } g.restore(); },
    ventilador(g, q, t, m) { rr(g, 28, 92, 44, 8, 4, '#4c6a78'); rr(g, 45, 62, 10, 32, 3, '#4c6a78'); ov(g, 50, 42, 33, 33, '#4c6a78'); ov(g, 50, 42, 28, 28, '#e4f1f4'); g.save(); g.translate(50, 42); g.rotate(q.bufa ? t * 30 : t * .4); for (let k = 0; k < 3; k++) { g.rotate(2.0944); ov(g, 13, 0, 13, 7, '#38a3a5'); } g.restore(); ov(g, 50, 42, 6, 6, '#4c6a78'); if (q.bufa) for (let k = 0; k < 3; k++) { const x = 90 + ((t * 190 + k * 60) % 200); li(g, [[x, 26 + k * 16], [x + 34, 26 + k * 16]], '#ffffffcc', 5); } },
    coixi(g, q, t, m) { const e = q.bot ? 14 : 0; rr(g, 6, 56 + e, 88, 44 - e, 19, '#8a5fa8'); rr(g, 12, 60 + e, 76, 15, 9, '#a47bc0'); ov(g, 50, 80 + e / 2, 5, 4, '#5f3d79'); },
    banyera(g) { g.fillStyle = '#7fd0e8'; g.fillRect(12, 50, 76, 16); },
  };
  function banyeraDavant(g) { po(g, [[4, 50], [96, 50], [88, 90], [12, 90]], '#fdfdfd'); rr(g, 0, 45, 100, 11, 5, '#e3e8ea'); rr(g, 18, 88, 10, 12, 4, '#c99b46'); rr(g, 72, 88, 10, 12, 4, '#c99b46'); for (const [x, r] of [[24, 9], [38, 12], [60, 10], [76, 8]]) ov(g, x, 44, r, r * .8, '#ffffffe0'); }
  function globus(g, t, c) { const b = Math.sin(t * 2) * 2; li(g, [[50, 34], [50 + b, -18]], '#6b5648', 2.5); ov(g, 50 + b, -52, 29, 35, c); po(g, [[50 + b, -20], [44 + b, -11], [56 + b, -11]], c); ov(g, 40 + b, -66, 6, 10, '#ffffff88', .4); }
  // s: estat; C: mida de casella; pos(q) → [x, y, es mou]; o: { tema, t, fletxes, marques, focus }
  function sala(g, s, C, pos, o) {
    const P = PARETS[o.tema % PARETS.length], W = s.w * C, H = s.h * C; g.fillStyle = P[0]; g.fillRect(0, 0, W, H); g.fillStyle = P[1];
    if (o.tema % 3 === 0) for (let x = 0; x < W; x += C * .5) g.fillRect(x, 0, C * .25, H); else if (o.tema % 3 === 1) for (let y = 0; y * C * .5 < H; y++) for (let x = 0; x * C * .5 < W; x++) { g.beginPath(); g.arc((x + (y % 2) * .5 + .25) * C * .5, (y + .5) * C * .5, C * .055, 0, 7); g.fill(); } else for (let y = 0; y * C * .5 < H; y++) for (let x = 0; x * C * .5 < W; x++) if ((x + y) % 2) { g.beginPath(); const a = (x + .5) * C * .5, b = (y + .5) * C * .5, r = C * .13; g.moveTo(a, b - r); g.lineTo(a + r, b); g.lineTo(a, b + r); g.lineTo(a - r, b); g.fill(); }
    g.fillStyle = P[2]; g.fillRect(0, H, W, C * .34); g.fillStyle = P[3]; g.fillRect(0, H, W, C * .07);
    for (const l of s.l) { const [x, y] = l.split(',').map(Number); g.fillStyle = P[2]; g.fillRect(x * C - .5, (y + 1) * C, C + 1, C * .1); g.fillStyle = P[3]; g.fillRect(x * C - .5, (y + 1) * C + C * .075, C + 1, C * .035); if (!s.l.has(x - 1 + ',' + y) || !s.l.has(x + 1 + ',' + y)) g.fillRect((x + .44) * C, (y + 1) * C + C * .1, C * .1, C * .1); }
    const una = (q, f) => { const [x, y, m] = pos(q); g.save(); g.translate(x * C, y * C); g.scale(C / 100, C / 100); f(q, m); g.restore(); };
    const ordre = s.o.filter(q => q.st !== 3).sort((a, b) => (b.k === 'banyera') - (a.k === 'banyera') || (a.st === 1) - (b.st === 1));
    for (const q of ordre) una(q, (q, m) => {
      if (q.g) globus(g, o.t + q.id, ['#e8483f', '#2f7fc2', '#f2b632', '#4d9156'][q.id % 4]);
      if (o.focus === q.id) { g.strokeStyle = '#fff'; g.lineWidth = 7; g.setLineDash([14, 10]); g.beginPath(); g.roundRect(-2, 0, 104, 102, 18); g.stroke(); g.setLineDash([]); }
      g.save(); if (q.st === 2 && q.k !== 'gat' && s.o.some(z => z.k === 'banyera' && z.x === q.x && z.y === q.y)) g.translate(0, -26); if (q.d < 0 && !['caixa', 'banyera', 'coixi'].includes(q.k)) { g.translate(100, 0); g.scale(-1, 1); } COSES[q.k](g, q, o.t + q.id * .7, m); g.restore();
      if (o.fletxes && !m && (q.k === 'pilota' || q.k === 'gerro' || q.k === 'pastis' || q.k === 'caixa') && q.st === 0) { const k = q.d > 0 ? 1 : -1, z = 50 + k * 50; po(g, [[z - k * 7, 62], [z + k * 8, 72], [z - k * 7, 82]], '#fff'); }
    });
    for (const q of s.o) if (q.k === 'banyera') una(q, () => banyeraDavant(g));
    if (o.marques) for (const [x, y, c, n] of o.marques) { g.strokeStyle = c; g.lineWidth = Math.max(2.5, C * .07); g.beginPath(); g.ellipse((x + .5) * C, (y + .55) * C, C * .52, C * .5, -.15, .3, 6.7); g.stroke(); if (n) { ov(g, (x + .88) * C, (y + .12) * C, C * .2, C * .2, c); g.fillStyle = '#fff'; g.font = `800 ${C * .28}px Rubik,system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, (x + .88) * C, (y + .13) * C); g.textBaseline = 'alphabetic'; } }
  }
  return { sala };
})();
