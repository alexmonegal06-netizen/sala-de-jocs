// Lògica d'Un sol botó, sense pantalla. Mida del món: 360 × 640, 60 tics per segon.
// Cada nivell: ini() dona l'estat (objecte pla) i pas(s, k) l'avança un tic.
// k.dins = botó premut · k.clic = s'acaba de prémer. pas() retorna 'mort', 'guanya' o res.
const R = 12;                                        // radi de la bola
const xocaRect = (x, y, r, [a, b, w, h]) => { const dx = x - Math.max(a, Math.min(x, a + w)), dy = y - Math.max(b, Math.min(y, b + h)); return dx * dx + dy * dy < r * r; };
const aprop = (s, [x, y], d = 26) => Math.hypot(s.x - x, s.y - y) < d;
const gir = a => Math.atan2(Math.sin(a), Math.cos(a));

const NIVELLS = [
  { id: 'salta', diu: 'saltar', estel: [40, 200],
    terres: [[0, 600, 360], [180, 505, 180], [0, 415, 200], [160, 325, 200], [0, 235, 190]],
    ini: () => ({ x: 60, y: 588, vx: 2.2, vy: 0, terra: true }),
    pas(s, k) {
      if (k.clic && s.terra) { s.vy = -11; s.terra = false; }
      s.x += s.vx; if (s.x < R || s.x > 360 - R) { s.vx = -s.vx; s.x = Math.max(R, Math.min(360 - R, s.x)); }
      const y0 = s.y; s.vy += 0.5; s.y += s.vy; s.terra = false;
      if (s.vy > 0) for (const [x, y, w] of this.terres) if (s.x > x && s.x < x + w && y0 + R <= y + 0.01 && s.y + R >= y) { s.y = y - R; s.vy = 0; s.terra = true; }
      if (aprop(s, this.estel)) return 'guanya';
    } },

  { id: 'gravetat', diu: 'capgirar la gravetat', sostre: 210, terra: 450, fi: 1900,
    punxes: [[380, 0], [600, 1], [800, 0], [960, 1], [1130, 0], [1230, 0], [1400, 1], [1540, 0], [1680, 1]],   // [x, 1 = al sostre]
    ini: () => ({ x: 60, y: 438, vy: 0, g: 1 }),
    pas(s, k) {
      if (k.clic) s.g = -s.g;
      s.x += 3; s.vy += 0.6 * s.g; s.y += s.vy;
      if (s.y > this.terra - R) { s.y = this.terra - R; s.vy = 0; }
      if (s.y < this.sostre + R) { s.y = this.sostre + R; s.vy = 0; }
      for (const [x, dalt] of this.punxes) if (xocaRect(s.x, s.y, R - 3, [x, dalt ? this.sostre : this.terra - 38, 36, 38])) return 'mort';
      if (s.x > this.fi) return 'guanya';
    } },

  { id: 'gira', diu: 'girar a la dreta', estel: [300, 80],
    murs: [[0, 410, 235, 22], [125, 205, 235, 22]],
    ini: () => ({ x: 60, y: 590, d: 0 }),
    pas(s, k) {
      if (k.clic) s.d = (s.d + 1) % 4;
      s.x += [0, 2.4, 0, -2.4][s.d]; s.y += [-2.4, 0, 2.4, 0][s.d];
      if (s.x < R || s.x > 360 - R || s.y < R || s.y > 640 - R || this.murs.some(m => xocaRect(s.x, s.y, R, m))) return 'mort';
      if (aprop(s, this.estel)) return 'guanya';
    } },

  { id: 'color', diu: 'canviar de color', fi: 2150,
    barres: [[260, 1], [430, 1], [590, 0], [740, 1], [880, 0], [1020, 0], [1150, 1], [1280, 0], [1400, 1], [1520, 1], [1630, 0], [1740, 1], [1850, 0], [1960, 1]],   // [alçada, color]
    ini: () => ({ x: 180, h: 0, c: 0 }),
    pas(s, k) {
      if (k.clic) s.c = 1 - s.c;
      s.h += 2.9;
      if (this.barres.some(([h, c]) => c !== s.c && Math.abs(s.h - h) < R + 8)) return 'mort';
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'quiet', diu: 'fer-te perdre', durada: 660,
    ini: () => ({ x: 180, y: 520, t: 0 }),
    // L'estel baixa, dubta, torna enrere i al final arriba.
    estelY(t) { return t < 240 ? 60 + t * 1.3 : t < 420 ? 372 - (t - 240) * 1.2 : 156 + (t - 420) * 1.5; },
    pas(s, k) { s.t++; if (k.clic) return 'mort'; if (s.t > this.durada - 72) return 'guanya'; } },

  { id: 'globus', diu: 'pujar mentre el mantens', fi: 1900,
    portes: [[360, 330], [600, 230], [840, 400], [1080, 260], [1310, 430], [1540, 220], [1750, 340]],   // [x, centre del forat]
    mig: 72,
    ini() { return { x: 60, y: 320, vy: -2 * (this.sig || 1) }; },
    pas(s, k) {
      s.vy = Math.max(-5, Math.min(5, s.vy + (k.dins ? -0.3 : 0.3) * (this.sig || 1))); s.y += s.vy; s.x += 2.6;
      if (s.y < R || s.y > 640 - R) return 'mort';
      for (const [x, c] of this.portes) if (xocaRect(s.x, s.y, R, [x, 0, 34, c - this.mig]) || xocaRect(s.x, s.y, R, [x, c + this.mig, 34, 640])) return 'mort';
      if (s.x > this.fi) return 'guanya';
    } },

  { id: 'atura', diu: 'aturar el temps (menys el teu)', fi: 1150, ample: 96,
    barres: [[180, .03, 1.2], [330, .036, 2.6], [480, .042, 4], [620, .05, .8], [760, .045, 5.2], [890, .055, 2], [1020, .06, 3.6]],   // [alçada, velocitat, fase]
    centre(b, w) { return 180 + 115 * Math.sin(w * b[1] + b[2]); },
    ini: () => ({ x: 180, h: 0, w: 0 }),
    pas(s, k) {
      if (!k.dins) s.w++;
      s.h += 1.8;
      for (const b of this.barres) if (Math.abs(s.h - b[0]) < R + 8 && Math.abs(this.centre(b, s.w) - s.x) > this.ample / 2 - R + 2) return 'mort';
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'mida', diu: 'encongir-te mentre el mantens', fi: 1950,
    coses: [[260, 'f'], [430, 'v'], [580, 'f'], [690, 'f'], [840, 'v'], [980, 'f'], [1110, 'v'], [1210, 'v'], [1340, 'f'], [1460, 'v'], [1570, 'f'], [1680, 'v'], [1790, 'f']],   // f = forat estret, v = vidre
    ini: () => ({ x: 180, h: 0, r: 26 }),
    pas(s, k) {
      s.r += Math.max(-2, Math.min(2, (k.dins ? 9 : 26) - s.r)); s.h += 2.5;
      for (const [h, q] of this.coses) {
        if (q === 'f' && Math.abs(s.h - h) < 8 + s.r * 0.8 && s.r > 15) return 'mort';
        if (q === 'v' && s.h > h - 8 - s.r && s.h < h && s.r < 20) return 'mort';
      }
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'anells', diu: 'fer rodar l’anell, cada cop cap a una banda', cx: 180, cy: 290,
    // El forat i les punxes són angles respecte del punt més baix; només roda l'anell on ets.
    anells: [{ r: 52, v: .03, forat: -1.6, punxes: [1, 2.6] }, { r: 90, v: .026, forat: 2, punxes: [-1.1, -2.5] }, { r: 129, v: .022, forat: 2.3, punxes: [-.75] }, { r: 168, v: .02, forat: -1.9, punxes: [.8, 2.4] }],
    ini: () => ({ x: 180, y: 290 + 52 - R - 5, n: 0, rot: [0, 0, 0, 0], dir: -1, cau: false }),
    pas(s, k) {
      if (k.clic) s.dir = -s.dir;
      if (s.cau) {
        s.y += 5;
        if (s.n >= 4) return s.y > 600 ? 'guanya' : undefined;
        const y = this.cy + this.anells[s.n].r - R - 5; if (s.y >= y) { s.y = y; s.cau = false; }
        return;
      }
      const a = this.anells[s.n];
      if (k.dins) s.rot[s.n] += s.dir * a.v;
      if (a.punxes.some(p => Math.abs(gir(p + s.rot[s.n])) < 15 / a.r + .06)) return 'mort';
      if (Math.abs(gir(a.forat + s.rot[s.n])) < 10 / a.r) { s.n++; s.cau = true; }
    } },

  { id: 'salt', diu: 'teletransportar-te al fantasma', fi: 9,
    files: [[180, 70], [270, 55], [90, 50], [200, 45], [300, 42], [70, 40], [240, 38], [130, 36], [180, 60]],   // [centre segur, meitat]
    vel: n => 3 + n * 0.35,
    fant(s) { const a = 320, q = (s.w % (2 * a)); return 20 + (q < a ? q : 2 * a - q); },
    ini: () => ({ x: 180, n: 0, w: 0, lava: -220 }),
    pas(s, k) {
      s.w += this.vel(s.n); s.lava += 0.8;
      if (k.clic) { const x = this.fant(s), [c, m] = this.files[s.n]; s.x = x; s.n++; s.w = x > 180 ? 0 : 320; if (Math.abs(x - c) > m) return 'mort'; if (s.n >= this.fi) return 'guanya'; }
      if (s.lava > s.n * 80 - R) return 'mort';
    } },

  { id: 'ganxo', diu: 'llançar una corda mentre el mantens', fi: 2700,
    ancores: [[190, 170], [420, 150], [650, 190], [880, 150], [1120, 180], [1350, 140], [1580, 180], [1820, 150], [2060, 190], [2290, 150], [2520, 180]],
    ini: () => ({ x: 50, y: 190, vx: 3.4, vy: 0, a: -1, l: 0 }),
    pas(s, k) {
      if (!k.dins) s.a = -1;
      if (k.clic) {
        let m = 1e9; this.ancores.forEach(([x, y], i) => { const d = Math.hypot(x - s.x, y - s.y); if (x > s.x - 30 && d < m) { m = d; s.a = i; s.l = d; } });
        if (m > 330) s.a = -1;
      }
      s.vy += 0.22; s.x += s.vx; s.y += s.vy;
      if (s.a >= 0) {
        const [ax, ay] = this.ancores[s.a], dx = s.x - ax, dy = s.y - ay, d = Math.hypot(dx, dy);
        if (d > s.l) { const ux = dx / d, uy = dy / d, v = s.vx * ux + s.vy * uy; s.x = ax + ux * s.l; s.y = ay + uy * s.l; if (v > 0) { s.vx -= v * ux; s.vy -= v * uy; } }
      }
      if (s.y > 640 || s.y < -80 || s.x < -40) return 'mort';
      if (s.x > this.fi) return 'guanya';
    } },

  { id: 'tot', diu: 'canviar de color i encongir-te alhora', fi: 2250,
    // 0/1 = barrera de color · f = forat estret · V0/V1 = vidre de color (cal ser gros)
    coses: [[270, '1'], [450, 'f'], [620, '0'], [780, 'V1'], [950, 'f'], [1090, '0'], [1250, 'V0'], [1420, 'f'], [1560, 'V1'], [1730, 'f'], [1850, '1'], [2020, 'V0']],
    ini: () => ({ x: 180, h: 0, r: 26, c: 0 }),
    pas(s, k) {
      if (k.clic) s.c = 1 - s.c;
      s.r += Math.max(-2, Math.min(2, (k.dins ? 9 : 26) - s.r)); s.h += 2.5;
      for (const [h, q] of this.coses) {
        const prop = Math.abs(s.h - h) < 8 + s.r * 0.8;
        if (q === 'f') { if (prop && s.r > 15) return 'mort'; }
        else if (q[0] === 'V') { if (s.h > h - 8 - s.r && s.h < h && (s.r < 20 || s.c !== +q[1])) return 'mort'; }
        else if (prop && s.c !== +q) return 'mort';
      }
      if (s.h > this.fi) return 'guanya';
    } },
];
// ---------- Nivells 13 a 30 ----------
const tancada = (b, w) => (w + b[2]) % b[1] < b[1] * b[3];      // barres que s'obren i es tanquen: [alçada, període, fase, part tancada]
const CARRILS = [60, 180, 300];
NIVELLS.push(
  { id: 'meta', diu: 'moure l’estel, no a tu', cal: 7,
    ini: () => ({ x: 290, y: 330, a: 0, e: 330, n: 0, cd: 30 }),
    pas(s, k) {
      s.a += .036; s.x = 180 + 110 * Math.cos(s.a); s.y = 330 + 110 * Math.sin(s.a); s.e += k.dins ? -3 : 3; s.cd--;
      if (s.e < 25 || s.e > 615) return 'mort';
      if (s.cd <= 0 && Math.hypot(s.x - 180, s.y - s.e) < 30) { s.cd = 40; if (++s.n >= this.cal) return 'guanya'; }
    } },

  { id: 'carril', diu: 'canviar de carril', fi: 2300,
    blocs: [[260, '.x.'], [400, 'x..'], [540, 'x.x'], [680, '.xx'], [820, 'x.x'], [950, '.x.'], [1080, 'xx.'], [1210, '.xx'], [1340, 'x.x'], [1470, 'xx.'], [1590, 'x.x'], [1710, '.xx'], [1840, 'xx.'], [1960, '.xx'], [2090, 'x.x']],
    ini: () => ({ x: 180, h: 0, c: 1 }),
    pas(s, k) {
      if (k.clic) s.c = (s.c + 1) % 3;
      s.x += Math.max(-20, Math.min(20, CARRILS[s.c] - s.x)); s.h += 2.7;
      for (const [h, q] of this.blocs) if (Math.abs(s.h - h) < R + 12) for (let j = 0; j < 3; j++) if (q[j] === 'x' && Math.abs(s.x - CARRILS[j]) < 48 + R - 6) return 'mort';
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'frena', diu: 'frenar', fi: 1130,
    vies: [[170, 3, 230, 0], [280, -3.4, 260, 90], [390, 4, 270, 40], [510, -2.6, 200, 10], [620, 4.4, 290, 150], [730, -4, 250, 60], [850, 3.2, 215, 100], [960, -4.6, 280, 200]],   // [alçada, velocitat, separació, fase]
    cotxes([, v, e, f], w) { const o = (((w * v + f) % e) + e) % e, l = []; for (let x = o - e; x < 420; x += e) l.push(x); return l; },
    ini: () => ({ x: 180, h: 0, w: 0 }),
    pas(s, k) {
      s.w++; if (!k.dins) s.h += 3;
      for (const v of this.vies) if (Math.abs(s.h - v[0]) < 13 + R - 2 && this.cotxes(v, s.w).some(x => Math.abs(x - 180) < 28 + R - 2)) return 'mort';
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'doble', diu: 'partir-te en dos', fi: 2000,
    coses: [[260, 'c'], [410, 's'], [550, 'c'], [680, 'c'], [820, 's'], [950, 'c'], [1080, 's'], [1200, 's'], [1330, 'c'], [1450, 's'], [1570, 'c'], [1690, 's'], [1810, 'c']],   // c = bloc al centre, s = blocs als costats
    ini: () => ({ x: 180, h: 0, d: 0, c: 0 }),
    pas(s, k) {
      if (this.colors && k.clic) s.c = 1 - s.c;
      s.d += Math.max(-10, Math.min(10, (k.dins ? 110 : 0) - s.d)); s.h += 2.5;
      for (const [h, q] of this.coses) if (Math.abs(s.h - h) < R + 8) {
        if (q === 'c' && s.d < 60 + R) return 'mort';
        if (q === 's' && s.d > 50 - R) return 'mort';
        if ((q === '0' || q === '1') && +q !== s.c) return 'mort';
      }
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'mante', diu: 'aguantar-te: no l’havies de deixar anar', durada: 620,
    ini: () => ({ x: 180, y: 470, t: 0, f: 0 }),
    pas(s, k) { s.t++; s.f = k.dins ? 0 : s.f + 1; if (s.f > (s.t < 130 ? 110 : 18)) return 'mort'; if (s.t > this.durada) return 'guanya'; } },

  { id: 'timo', diu: 'anar a la dreta (i si no, a l’esquerra)', fi: 1950, mig: 49,
    portes: [[260, 120], [430, 230], [600, 270], [770, 130], [940, 90], [1110, 210], [1270, 280], [1430, 150], [1590, 250], [1740, 110]],
    ini: () => ({ x: 180, h: 0 }),
    pas(s, k) {
      s.x += k.dins ? 2.7 : -2.7; s.h += 2.5; if (s.x < R || s.x > 360 - R) return 'mort';
      for (const [h, c] of this.portes) if (Math.abs(s.h - h) < R + 6 && Math.abs(s.x - c) > this.mig - R + 3) return 'mort';
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'compta', diu: 'comptar', fi: 1830,
    portes: [[230, 1], [470, 3], [620, 0], [860, 2], [1170, 5], [1310, 1], [1580, 4], [1720, 0]],   // [alçada, clics exactes des de l'última]
    ini: () => ({ x: 180, h: 0, k: 0 }),
    pas(s, k) {
      if (k.clic) s.k++;
      const h0 = s.h; s.h += 2.2;
      for (const [h, q] of this.portes) if (h0 < h - 18 && s.h >= h - 18) { if (s.k !== q) return 'mort'; s.k = 0; }
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'terra', diu: 'fer desaparèixer el terra', pisos: 7,
    perill: [null, [190, 360], [0, 170], [120, 290], [0, 180], [170, 330], [0, 200]],
    y: j => 130 + j * 72,
    ini: () => ({ x: 60, y: 118, vx: 2.5, vy: 0, c: 0, w: 0 }),
    pas(s, k) {
      if (k.clic) s.c = 1 - s.c;
      s.w++; s.x += s.vx; if (s.x < R || s.x > 360 - R) { s.vx = -s.vx; s.x = Math.max(R, Math.min(360 - R, s.x)); }
      const y0 = s.y; s.vy = Math.min(s.vy + .5, 9); s.y += s.vy;
      for (let j = 0; j < this.pisos; j++) if (j % 2 === s.c && y0 + R <= this.y(j) + .01 && s.y + R >= this.y(j)) {
        s.y = this.y(j) - R; s.vy = 0; const p = this.perill[j]; if (p && s.x > p[0] - 4 && s.x < p[1] + 4) return 'mort';
      }
      if (s.y > 620) return 'guanya';
    } },

  { id: 'dispara', diu: 'disparar', blocs: [[80, 30, 0], [270, -30, 1], [170, -110, 3], [60, -190, 2], [300, -240, 5], [190, -320, 4], [100, -390, 1], [260, -450, 0], [170, -530, 2]],
    pos([x, y, f], w) { return [x + 45 * Math.sin(w * .03 + f), y + w * 1.1]; },
    ini: () => ({ x: 60, y: 580, vx: 3.8, bx: 0, by: -1, w: 0, viu: Array(9).fill(1) }),
    pas(s, k) {
      s.w++; s.x += s.vx; if (s.x < 20 || s.x > 340) s.vx = -s.vx;
      if (k.clic && s.by < 0) { s.bx = s.x; s.by = 560; }
      if (s.by >= 0) s.by -= 11;
      for (let j = 0; j < 9; j++) if (s.viu[j]) {
        const [x, y] = this.pos(this.blocs[j], s.w);
        if (y > 545) return 'mort';
        if (s.by >= 0 && Math.abs(s.bx - x) < 30 && Math.abs(s.by - y) < 20) { s.viu[j] = 0; s.by = -1; if (!s.viu.includes(1)) return 'guanya'; }
      }
    } },

  { id: 'bomba', diu: 'inflar-te', fi: 1900,
    coses: [[280, 'v'], [500, 'f'], [680, 'f'], [860, 'v'], [1010, 'v'], [1230, 'f'], [1400, 'v'], [1610, 'f'], [1770, 'v']],
    ini: () => ({ x: 180, h: 0, r: 20 }),
    pas(s, k) {
      if (k.clic) s.r += 8; s.r -= .17; s.h += 2.1;
      if (s.r < 5 || s.r > 42) return 'mort';
      for (const [h, q] of this.coses) {
        if (q === 'f' && Math.abs(s.h - h) < 8 + s.r * .8 && s.r > 16) return 'mort';
        if (q === 'v' && s.h > h - 8 - s.r && s.h < h && s.r < 24) return 'mort';
      }
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'corre', diu: 'empènyer-te: com més ràpid, més corres', fi: 1250,
    barres: [[230, 130, 0, .5], [420, 120, 50, .5], [600, 140, 90, .55], [780, 110, 20, .5], [950, 130, 70, .55], [1110, 120, 100, .55]],
    ini: () => ({ x: 180, h: 0, v: 0, w: 0, lava: -230 }),
    pas(s, k) {
      if (k.clic) s.v += 2.8;
      s.w++; s.h += s.v; s.v *= .93; s.lava += 1.3;
      if (s.lava > s.h - R) return 'mort';
      if (this.barres.some(b => Math.abs(s.h - b[0]) < R + 6 && tancada(b, s.w))) return 'mort';
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'orbita', diu: 'deixar anar l’òrbita',
    planetes: [[180, 0, 62, 1], [250, 230, 55], [100, 420, 60], [255, 610, 50], [110, 800, 55], [240, 1000, 48], [130, 1190, 50], [250, 1370, 44], [95, 1560, 46], [235, 1760, 42]],   // [x, alçada, radi]
    ini: () => ({ x: 242, h: 0, n: 0, a: 0, dir: 1, vol: 0, vx: 0, vh: 0 }),
    pas(s, k) {
      const p = this.planetes;
      if (!s.vol) {
        const [x, h, r] = p[s.n]; s.a = gir(s.a + s.dir * 4 / r); s.x = x + r * Math.cos(s.a); s.h = h + r * Math.sin(s.a);
        if (k.clic) { s.vol = 1; s.vx = -s.dir * Math.sin(s.a) * 5.5; s.vh = s.dir * Math.cos(s.a) * 5.5; }
        return;
      }
      s.vol++; s.x += s.vx; s.h += s.vh;
      for (let j = s.n + 1; j < p.length; j++) { const dx = s.x - p[j][0], dh = s.h - p[j][1]; if (Math.hypot(dx, dh) < p[j][2] + 8) { if (j === p.length - 1) return 'guanya'; s.n = j; s.a = Math.atan2(dh, dx); s.dir = dx * s.vh - dh * s.vx >= 0 ? 1 : -1; s.vol = 0; return; } }
      if (s.x < -20 || s.x > 380 || s.vol > 110) return 'mort';
    } },

  { id: 'mirall', diu: 'aparèixer a l’altra banda', fi: 1900, mig: 58,
    portes: [[250, 280], [400, 90], [540, 270], [690, 100], [830, 90], [980, 260], [1120, 290], [1270, 80], [1410, 250], [1550, 110], [1690, 280]],
    ini: () => ({ x: 90, h: 0, vx: .9 }),
    pas(s, k) {
      if (k.clic) s.x = 360 - s.x;
      s.x += s.vx; if (s.x < 50 || s.x > 310) { s.vx = -s.vx; s.x = Math.max(50, Math.min(310, s.x)); } s.h += 2.4;
      for (const [h, c] of this.portes) if (Math.abs(s.h - h) < R + 6 && Math.abs(s.x - c) > this.mig - R + 3) return 'mort';
      if (s.h > this.fi) return 'guanya';
    } },

  { id: 'rodo', diu: 'girar en rodó', estel: [70, 70], murs: [[0, 430, 215, 20], [145, 220, 215, 20]],
    ini: () => ({ x: 180, y: 560, a: -Math.PI / 2 }),
    pas(s, k) {
      s.a = gir(s.a + (k.dins ? .06 : -.06)); s.x += 2.9 * Math.cos(s.a); s.y += 2.9 * Math.sin(s.a);
      if (s.x < R || s.x > 360 - R || s.y < R || s.y > 640 - R || this.murs.some(m => xocaRect(s.x, s.y, R, m))) return 'mort';
      if (aprop(s, this.estel)) return 'guanya';
    } },

  { id: 'turbo', diu: 'accelerar', fi: 1130,
    barres: [[180, 120, 0, .75], [310, 110, 40, .75], [440, 130, 90, .78], [560, 100, 10, .74], [690, 120, 60, .78], [810, 110, 30, .76], [930, 125, 100, .78], [1040, 105, 50, .76]],
    ini: () => ({ x: 180, h: 0, w: 0 }),
    pas(s, k) {
      s.w++; s.h += k.dins ? 4.6 : .6;
      if (this.barres.some(b => Math.abs(s.h - b[0]) < R + 6 && tancada(b, s.w))) return 'mort';
      if (s.h > this.fi) return 'guanya';
    } },
);
const agafa = id => NIVELLS.find(n => n.id === id);
NIVELLS.push(
  { ...agafa('globus'), diu: 'baixar mentre el mantens', sig: -1, mig: 64, fi: 2000, portes: [[340, 300], [560, 420], [780, 230], [1000, 380], [1220, 200], [1440, 400], [1650, 280], [1850, 360]] },
  { id: 'tricolor', diu: 'passar al color següent, i n’hi ha tres', fi: 2250,
    barres: [[260, 1], [440, 0], [610, 2], [770, 2], [910, 1], [1060, 0], [1210, 1], [1360, 0], [1500, 1], [1640, 2], [1770, 1], [1910, 2], [2050, 0]],
    ini: () => ({ x: 180, h: 0, c: 0 }),
    pas(s, k) { if (k.clic) s.c = (s.c + 1) % 3; s.h += 2.5; if (this.barres.some(([h, c]) => c !== s.c && Math.abs(s.h - h) < R + 8)) return 'mort'; if (s.h > this.fi) return 'guanya'; } },
  { ...agafa('doble'), diu: 'partir-te en dos i canviar de color alhora', colors: true, fi: 2500,
    coses: [[270, 'c'], [430, '1'], [600, 's'], [760, '0'], [920, 'c'], [1060, 'c'], [1220, '0'], [1380, 's'], [1530, '1'], [1690, 'c'], [1840, '0'], [1990, 's'], [2140, 'c'], [2290, '1']] },
);
// Ordre de joc: dificultat creixent, amb algun de punxegut pel mig. Els números són els de l'ordre original (1 = el primer).
const ORDRE = [1, 4, 5, 2, 20, 8, 14, 15, 3, 7, 17, 13, 16, 10, 6, 9, 19, 18, 21, 24, 25, 27, 11, 23, 28, 22, 26, 29, 12, 30];
NIVELLS.splice(0, NIVELLS.length, ...ORDRE.map(k => NIVELLS[k - 1]));
if (typeof module !== 'undefined') module.exports = { NIVELLS };
