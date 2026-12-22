// Dibuix dels mons d'Atrapa'm (els terrats són a index.html). fons(): coordenades de pantalla. mon(): coordenades del circuit.
const DIB = (() => {
  const T = '#2b1a2e', cau = n => { n = Math.imul(n | 0, 2654435761); n = Math.imul(n ^ n >>> 15, 2246822519); return ((n ^ n >>> 13) >>> 0) / 4294967296; };
  const rec = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const bola = (g, x, y, r, c, vora) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); if (vora) { g.strokeStyle = T; g.lineWidth = vora; g.stroke(); } };
  const poli = (g, p, c, vora) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); if (vora) { g.strokeStyle = T; g.lineWidth = vora; g.lineJoin = 'round'; g.stroke(); } };
  const serra = (g, v, par, base, amp, alt, c, cim) => { const o = v.x * par, i0 = Math.floor(o / amp) - 1; for (let i = i0; i < i0 + v.w / amp + 3; i++) { const h = alt * (.55 + cau(i + amp) * .6), x = i * amp - o; poli(g, [[x - amp * .35, v.h], [x - amp * .35, base], [x + amp * .5, base - h], [x + amp * 1.35, base], [x + amp * 1.35, v.h]], c); if (cim) poli(g, [[x + amp * .5, base - h], [x + amp * .5 - amp * .2, base - h * .765], [x + amp * .5, base - h * .82], [x + amp * .5 + amp * .2, base - h * .765]], cim); } };
  const anella = (g, x, y, t) => { const r = 30 + Math.sin(t * .12) * 2; g.strokeStyle = T; g.lineWidth = 11; g.beginPath(); g.ellipse(x, y, r * .5, r, 0, 0, 7); g.stroke(); g.strokeStyle = '#ffd23f'; g.lineWidth = 6; g.stroke(); };
  const pi = (g, x, y, h) => { rec(g, x - 4, y - 10, 8, 14, '#6b4632'); for (let k = 0; k < 3; k++) { const b = y - 8 - k * h * .26, w = h * (.32 - k * .07); poli(g, [[x - w, b], [x, b - h * .42], [x + w, b]], '#2f6b5b'); poli(g, [[x - w * .45, b - h * .23], [x, b - h * .42], [x + w * .45, b - h * .23]], '#fff'); } };

  // Barrets: x, y = centre de dalt del cap. El dia de Nadal i voltants, sempre el de Pare Noel.
  const BARRETS = [
    ['Barret de copa', (g, x, y) => { rec(g, x - 16, y - 3, 32, 6, T); rec(g, x - 10, y - 21, 20, 20, T); rec(g, x - 10, y - 9, 20, 5, '#d9263d'); }],
    ['Corona', (g, x, y) => poli(g, [[x - 13, y + 2], [x - 15, y - 14], [x - 6, y - 6], [x, y - 18], [x + 6, y - 6], [x + 15, y - 14], [x + 13, y + 2]], '#ffd23f', 3)],
    ['Gorra amb hèlix', (g, x, y, t) => { g.fillStyle = '#2f6fed'; g.strokeStyle = T; g.lineWidth = 3; g.beginPath(); g.arc(x, y + 2, 13, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); rec(g, x - 1.5, y - 18, 3, 8, T); const w = Math.abs(Math.cos(t * .5)) * 15 + 2; rec(g, x - w, y - 20, w * 2, 5, '#ff5a4f'); }],
    ['Barret de festa', (g, x, y) => { poli(g, [[x - 11, y + 2], [x + 1, y - 25], [x + 12, y + 2]], '#3bceac', 3); bola(g, x + 1, y - 25, 5, '#ffd23f', 2); bola(g, x - 1, y - 6, 3, '#fff'); bola(g, x + 4, y - 12, 2.5, '#fff'); }],
    ['Barret de vaquer', (g, x, y) => { poli(g, [[x - 11, y], [x - 9, y - 15], [x, y - 11], [x + 9, y - 15], [x + 11, y]], '#a8683a', 3); poli(g, [[x - 23, y - 5], [x - 12, y], [x + 12, y], [x + 23, y - 5], [x + 14, y + 5], [x - 14, y + 5]], '#a8683a', 3); }],
    ['Cresta punk', (g, x, y) => { for (let k = 0; k < 5; k++) poli(g, [[x - 13 + k * 5, y + 2], [x - 12 + k * 5, y - 15 - (k === 2 ? 5 : 0)], [x - 6 + k * 5, y + 2]], '#8fd14f', 2); }],
    ['Barret de cuiner', (g, x, y) => { bola(g, x - 9, y - 14, 8, '#fff', 3); bola(g, x + 9, y - 14, 8, '#fff', 3); bola(g, x, y - 18, 9, '#fff', 3); rec(g, x - 12, y - 14, 24, 13, '#fff'); g.strokeStyle = T; g.lineWidth = 3; g.strokeRect(x - 12, y - 5, 24, 7); rec(g, x - 11, y - 4, 22, 5, '#fff'); }],
  ];
  const NOEL = ['Barret de Pare Noel', (g, x, y) => { poli(g, [[x - 12, y], [x - 2, y - 21], [x - 19, y - 14], [x - 23, y - 8], [x - 15, y - 7]], '#d9263d', 3); poli(g, [[x - 12, y], [x - 2, y - 21], [x + 12, y]], '#d9263d', 3); bola(g, x - 22, y - 7, 5, '#fff', 2); g.fillStyle = '#fff'; g.strokeStyle = T; g.lineWidth = 2.5; g.beginPath(); g.roundRect(x - 15, y - 3, 30, 8, 4); g.fill(); g.stroke(); }];
  const barret = dia => { const q = new Date(dia * 864e5), m = q.getUTCMonth(), z = q.getUTCDate(); return (m === 11 && z >= 18) || (m === 0 && z <= 6) ? NOEL : BARRETS[dia % BARRETS.length]; };

  return {
    barret,
    esqui: {
      bandera: 1, y: s => s.y + 40, alt: .5,
      fons(g, v) { rec(g, 0, 0, v.w, v.h, '#a9d8ee'); bola(g, v.w * .2, v.h * .17, 32, '#fff3c4'); serra(g, v, .06, v.b * .62, 320, 230, '#7fb4d6', '#fff'); serra(g, v, .16, v.b * .8, 220, 130, '#5f97bf', '#e8f5fb'); },
      mon(g, c, v, t) {
        const a = v.x - 40, b = v.x + v.w + 40; let k = c.trams.findIndex(q => q[0] + q[1] > a); if (k < 0) k = c.trams.length - 1;
        for (let x = Math.floor(a / 170) * 170; x < b; x += 170) if (cau(x) < .55 && x > 0 && !c.forats.some(f => x > f[0] - 40 && x < f[0] + f[1] + 40)) { const q = MONS.terreny(c, x + cau(x + 1) * 90, k); pi(g, x + cau(x + 1) * 90, q.y + 6, 90 + cau(x + 2) * 70); }
        const troc = (x0, x1) => { if (x1 < a || x0 > b) return; x0 = Math.max(x0, a); x1 = Math.min(x1, b); const linia = (d) => { let m = Math.max(0, k - 1); g.lineTo(x0, MONS.terreny(c, x0 + .01, m).y + d); for (let x = x0; x < x1; x += 12) { const seg = c.trams[terra2(c, x)], fi = seg[0] + seg[1]; g.lineTo(x, MONS.terreny(c, x, m).y + d); if (fi < x + 12 && fi < x1) { g.lineTo(fi, seg[3] + d); g.lineTo(fi, MONS.terreny(c, fi + .01, m).y + d); } } g.lineTo(x1, MONS.terreny(c, x1 - .01, m).y + d); };
          for (const [d, col] of [[0, '#fff'], [16, '#dcebf5'], [90, '#bcd7e8']]) { g.fillStyle = col; g.beginPath(); g.moveTo(x0, v.y + v.h + 40); linia(d); g.lineTo(x1, v.y + v.h + 40); g.fill(); } };
        const terra2 = (c, x) => MONS.terreny(c, x, 0).k;
        let x0 = -900; for (const [x, w] of c.forats) { troc(x0, x); if (x < b && x + w > a) { const y = MONS.terreny(c, x - .01, 0).y; rec(g, x, y + 60, w, v.h * 1.5, '#1f4a70'); rec(g, x, y + 60, w, 14, '#2f6b96'); } x0 = x + w; } troc(x0, c.fi + 3000);
        for (const [x, w] of c.pedres) if (x < b && x + w > a) { const y = MONS.terreny(c, x + w / 2, 0).y; poli(g, [[x - 2, y + 8], [x + w * .15, y - 20], [x + w * .5, y - 29], [x + w * .88, y - 18], [x + w + 2, y + 8]], '#6d7787', 3); poli(g, [[x + w * .15, y - 20], [x + w * .5, y - 29], [x + w * .88, y - 18], [x + w * .5, y - 19]], '#fff'); }
      },
    },
    mar: {
      y: s => s.y, alt: .5,
      fons(g, v) { const q = g.createLinearGradient(0, 0, 0, v.h); q.addColorStop(0, '#2fb4b8'); q.addColorStop(1, '#0c4a6b'); g.fillStyle = q; g.fillRect(0, 0, v.w, v.h); g.globalAlpha = .1; for (let k = 0; k < 5; k++) { const x = ((k * 260 - v.x * .1) % (v.w + 300) + v.w + 300) % (v.w + 300) - 150; poli(g, [[x, 0], [x + 70, 0], [x - 90, v.h], [x - 220, v.h]], '#fff'); } g.globalAlpha = 1; },
      mon(g, c, v, t) {
        const P = 140, i0 = Math.max(0, Math.floor(v.x / P) - 1), i1 = Math.min(c.fons.length - 1, Math.ceil((v.x + v.w) / P) + 1);
        for (let x = Math.floor(v.x / 90) * 90; x < v.x + v.w + 90; x += 90) { const y = v.y + v.h - ((t * 1.1 + cau(x) * 900) % (v.h + 60)); g.strokeStyle = '#ffffff55'; g.lineWidth = 2; g.beginPath(); g.arc(x + cau(x + 5) * 60, y, 3 + cau(x + 7) * 6, 0, 7); g.stroke(); }
        const roca = (a, s, col, d) => { const p = [[i0 * P - (i0 ? 0 : 900), s > 0 ? v.y + v.h + 50 : v.y - 50]]; if (!i0) p.push([-900, a[0] + d * s]); for (let k = i0; k <= i1; k++) p.push([k * P, a[k] + d * s]); if (i1 === a.length - 1) p.push([i1 * P + 2000, a[i1] + d * s]); p.push([p[p.length - 1][0], p[0][1]]); poli(g, p, col); };
        roca(c.sostre, -1, '#17607a', 0); roca(c.sostre, -1, '#0f4660', 22); roca(c.fons, 1, '#e2b872', 0); roca(c.fons, 1, '#b98849', 22);
        for (let k = i0; k <= i1; k++) for (let j = 0; j < 2; j++) { const x = k * P + 30 + j * 60, y = MONS.lin(c.fons, x) + 4, r = cau(k * 2 + j); if (r < .3) { g.strokeStyle = '#1d8a63'; g.lineWidth = 7; g.lineCap = 'round'; for (let a = -1; a < 2; a++) { g.beginPath(); g.moveTo(x + a * 10, y); g.quadraticCurveTo(x + a * 10 + Math.sin(t * .04 + a) * 14, y - 20, x + a * 12 + Math.sin(t * .04 + a + 1) * 9, y - 38 - r * 40); g.stroke(); } } else if (r > .75) { g.strokeStyle = '#ff6f61'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 28); g.moveTo(x, y - 10); g.lineTo(x - 14, y - 24); g.moveTo(x, y - 14); g.lineTo(x + 13, y - 30); g.stroke(); } }
        for (const [x, y] of c.anelles) if (x > v.x - 50 && x < v.x + v.w + 50) anella(g, x, y, t);
        for (const [x, d, b, p, f] of c.mines) if (x > v.x - 50 && x < v.x + v.w + 50) { const y = MONS.ona(d, b, p, f, t); g.strokeStyle = T; g.lineWidth = 5; for (let k = 0; k < 4; k++) { const a = k * .785, q = Math.cos(a) * 25, z = Math.sin(a) * 25; g.beginPath(); g.moveTo(x - q, y - z); g.lineTo(x + q, y + z); g.stroke(); } bola(g, x, y, 17, '#3a3f52', 3); bola(g, x - 5, y - 5, 5, '#ff5a4f'); }
      },
    },
    espai: {
      y: () => -MONS.ALT / 2 - 17, alt: .5,
      fons(g, v) { rec(g, 0, 0, v.w, v.h, '#0d1326'); for (let k = 0; k < 90; k++) { const z = .03 + cau(k) * .09, x = ((cau(k + 200) * v.w * 1.3 - v.x * z) % (v.w + 20) + v.w + 20) % (v.w + 20), y = cau(k + 400) * v.h, q = 1 + cau(k + 600) * 2.5; rec(g, x, y, q, q, k % 5 ? '#dfe8ff' : '#ffd98a'); } const x = v.w * .72 - v.x * .01, y = v.h * .24; bola(g, x, y, 62, '#e2725b'); bola(g, x - 16, y - 14, 13, '#c75a48'); bola(g, x + 22, y + 16, 9, '#c75a48'); g.strokeStyle = '#ffcf8a'; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, 100, 20, -.3, .35, 2.85); g.stroke(); },
      mon(g, c, v, t) {
        const A = -MONS.ALT, a = v.x - 60, b = v.x + v.w + 60;
        for (const s of [1, -1]) {
          const y = s > 0 ? 0 : A, planxa = (x0, x1) => { x0 = Math.max(x0, a); x1 = Math.min(x1, b); if (x1 <= x0) return; const q = (d, h, col) => rec(g, x0, s > 0 ? y + d : y - d - h, x1 - x0, h, col); q(0, 46, '#8c98b3'); q(0, 9, '#f2f5fb'); q(46, 10, '#4c5772'); for (let x = Math.ceil(x0 / 60) * 60; x < x1 - 20; x += 60) rec(g, x, s > 0 ? y + 20 : y - 32, 22, 12, x % 240 ? '#66728f' : '#ffb347'); };
          let x0 = -900; for (const [x, w, k, buit] of c.perills) if (k === s && buit) { planxa(x0, x); if (x < b && x + w > a) for (const z of [x - 8, x + w]) for (let j = 0; j < 4; j++) rec(g, z, s > 0 ? y + j * 11 : y - 11 - j * 11, 8, 11, j % 2 ? T : '#ffd23f'); x0 = x + w; } planxa(x0, c.fi + 3000);
          for (const [x, w, k, buit] of c.perills) if (k === s && !buit && x < b && x + w > a) for (let j = 0; j < w / 15; j++) poli(g, [[x + j * 15, y], [x + j * 15 + 7.5, y - s * 27], [x + j * 15 + 15, y]], '#ff5a4f');
        }
        for (const [x, s] of c.impulsos) if (x < b && x > a - 80) { const y = s > 0 ? 0 : A; rec(g, x, s > 0 ? y - 5 : y - 1, 70, 6, '#4fe0c0'); for (let k = 0; k < 3; k++) { const q = x + 6 + k * 21 + (t % 20) * .5; poli(g, [[q, y - s * 30], [q + 13, y - s * 20], [q, y - s * 10]], '#4fe0c0', 2); } }
        for (const [x, d, e, p, f] of c.mets) if (x < b && x > a) { const y = MONS.ona(d, e, p, f, t); g.save(); g.translate(x + 14, y); g.rotate(t * .05); poli(g, [[-16, -4], [-7, -15], [8, -14], [17, -2], [11, 13], [-6, 15]], '#a5795a', 3); bola(g, -3, -3, 4, '#7c5740'); bola(g, 6, 5, 3, '#7c5740'); g.restore(); }
      },
    },
    selva: {
      y: s => s.y * .45 - 30, alt: .5,
      fons(g, v) { rec(g, 0, 0, v.w, v.h, '#cfe8a9'); bola(g, v.w * .22, v.h * .3, 46, '#fff6c9'); for (const [par, amp, w, col] of [[.1, 130, 26, '#a5cf86'], [.28, 210, 44, '#75ae6b']]) { const o = v.x * par, i0 = Math.floor(o / amp) - 1; for (let i = i0; i < i0 + v.w / amp + 3; i++) { const x = i * amp - o + cau(i + amp) * 50; rec(g, x, 0, w, v.h, col); bola(g, x + w / 2, v.h * (.06 + cau(i + 9) * .1), amp * .62, col); } } },
      mon(g, c, v, t) {
        const a = v.x - 80, b = v.x + v.w + 80, A = MONS.AIGUA + 30;
        for (const [x, y] of c.ganxos) if (x > a && x < b) { rec(g, x - 95, y - 26, 190, 16, '#6b4632'); for (let k = 0; k < 5; k++) bola(g, x - 84 + k * 42, y - 34 - (k % 2) * 12, 27, k % 2 ? '#2f7d4f' : '#3c9660'); g.strokeStyle = '#3f6b34'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y - 14); g.quadraticCurveTo(x + Math.sin(t * .04 + x) * 8, y + 25, x + Math.sin(t * .04 + x) * 5, y + 48); g.stroke(); bola(g, x, y, 9, '#ffd23f', 3); }
        const moll = (x0, x1, y) => { if (x1 < a || x0 > b) return; rec(g, x0, y, x1 - x0, 1200, '#8a5a3b'); rec(g, x0 - 5, y, x1 - x0 + 10, 16, '#3c9660'); for (let x = x0; x < x1; x += 34) poli(g, [[x, y + 15], [x + 17, y + 28], [x + 34, y + 15]], '#3c9660'); }; moll(-900, c.vora, 0); moll(c.moll, c.fi + 3000, c.yFi);
        for (const [x, y] of c.anelles) if (x > a && x < b) anella(g, x, y, t);
        for (const [x, d, e, p, f] of c.vespes) if (x > a && x < b) { const y = MONS.ona(d, e, p, f, t); g.fillStyle = '#ffffffcc'; g.beginPath(); g.ellipse(x - 1, y - 13, 6, 12 + Math.sin(t) * 3, .5, 0, 7); g.ellipse(x + 8, y - 12, 5, 10 + Math.sin(t) * 3, .9, 0, 7); g.fill(); g.fillStyle = '#ffc21a'; g.beginPath(); g.ellipse(x, y, 17, 11, 0, 0, 7); g.fill(); rec(g, x - 3, y - 11, 5, 22, T); rec(g, x + 6, y - 9, 5, 18, T); g.strokeStyle = T; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 17, 11, 0, 0, 7); g.stroke(); rec(g, x - 12, y - 5, 4, 5, T); }
        const fi = c.moll; for (const [x0, x1] of [[c.vora, fi]]) { const l = Math.max(x0, a), r = Math.min(x1, b); if (r > l) { rec(g, l, A, r - l, 1200, '#2f8f9d'); g.strokeStyle = '#d6f3f1'; g.lineWidth = 4; g.beginPath(); for (let x = l; x < r; x += 14) g.lineTo(x, A + Math.sin(x * .03 + t * .06) * 4); g.stroke(); } }
      },
    },
  };
})();
