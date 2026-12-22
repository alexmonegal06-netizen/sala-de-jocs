// Tu poses les normes: cursa per a dos on qui perd afegeix una norma que ja no se'n va. Sense pantalla; 60 tics per segon.
const NORMES = {
  crema: ['El terra crema', 'Si hi estàs gaire estona seguida, fas un bot i et frenes.'],
  lluna: ['Gravetat de lluna', 'Tothom salta el doble i baixa a poc a poc.'],
  reves: ['El botó va al revés', 'Saltes quan el deixes anar, no quan el prems.'],
  platan: ['Pells de plàtan', 'Cada salt en deixa una a terra. L’altre hi relliscarà.'],
  canvi: ['Canvi de lloc', 'Cada cinc segons, us intercanvieu la posició.'],
  gegants: ['Som gegants', 'Tothom és molt més gros. Els forats, no.'],
  fosca: ['Han tallat la llum', 'Només veus el que tens a prop.'],
  capgirat: ['El món cap per avall', 'La pantalla es gira. La cursa és la mateixa.'],
  infinits: ['Salts infinits', 'Pots saltar a l’aire tantes vegades com vulguis.'],
  meteorits: ['Pluja de pianos', 'Cauen pianos. Mira l’ombra.'],
  gel: ['Tot és gel', 'Es corre molt més, però costa agafar velocitat.'],
  semafor: ['Semàfor', 'Si saltes en vermell, et quedes clavat.'],
  trepitja: ['Val trepitjar', 'Si caus a sobre de l’altre, l’aixafes.'],
  darrer: ['Guanya l’últim', 'Qui arriba primer, perd.'],
  turbo: ['Turbo per a qui va darrere', 'Qui va perdent corre més.'],
  sostre: ['Punxes al sostre', 'No saltis massa amunt.'],
  creuat: ['Botons canviats', 'El teu botó fa saltar l’altre.'],
  paracaigudes: ['Paracaigudes', 'Mantén premut a l’aire i planaràs.'],
};
const W = 26, H = 34, SOSTRE = -205, TOPALL = 60 * 35, CICLE = 330, VERMELL = 240, ANUL = 300;   // semàfor: verd fins a 205, groc fins a 240, vermell fins a 330
function atzar(l) { l |= 0; return () => { l = (l + 0x6D2B79F5) | 0; let t = Math.imul(l ^ l >>> 15, 1 | l); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function pista(llavor, ronda = 0) {
  const r = atzar(llavor), ent = (a, b) => a + Math.floor(r() * (b - a + 1)), c = { forats: [], punxes: [], caixes: [], fi: 4700 + ronda * 120 }; let x = 620, ult = '';
  while (x < c.fi - 350) { let k; do k = ['forat', 'punxa', 'caixa', 'escala'][ent(0, 3)]; while (k === ult && r() < .7); ult = k;
    if (k === 'forat') { const w = ent(90, 150); c.forats.push([x, w]); x += w; } else if (k === 'punxa') { const w = 15 * ent(2, 4); c.punxes.push([x, w, 0]); x += w; }
    else if (k === 'caixa') { const w = ent(60, 200); c.caixes.push([x, w, 44]); x += w; } else { c.caixes.push([x, 130, 44], [x + 130, 150, 88]); if (r() < .6) { c.forats.push([x + 280, 110]); x += 110; } x += 280; }
    x += ent(230, 380); }
  return c;
}
const jug = k => ({ k, x: 60, y: 0, v: 0, vy: 0, terra: true, salts: 0, quiet: 0, inv: 0, net: 0, prem: false, foc: 0, fi: false, aire: 0 });   // y = peus; cap amunt és negatiu
const ronda = (c, normes, llavor) => ({ c, n: new Set(normes), j: [jug(0), jug(1)], t: 0, pells: [], pianos: [], r: atzar(llavor || 1), guanya: -1, ev: [] });
const gran = R => R.n.has('gegants') ? 1.7 : 1;
const semafor = R => { const q = R.t % CICLE; return !R.n.has('semafor') ? '' : q < 205 ? 'verd' : q < VERMELL ? 'groc' : 'vermell'; };
// Alçada del terra sota un tros [a, b]: 0, la d'una caixa (negativa), o null si és tot forat
function terra(c, a, b, peus) { let y = null; for (const [x, w, h] of c.caixes) { if (x >= b) break; if (x + w > a && -h >= peus - 1 && (y === null || -h < y)) y = -h; } if (y !== null) return y; let m = (a + b) / 2; for (const [x, w] of c.forats) { if (x > m) break; if (m < x + w) return null; } return 0; }
const clava = (R, p, n, e) => { if (p.inv || p.fi) return; p.quiet = n; p.inv = n + 60; p.v = 0; p.vy = Math.max(0, p.vy); R.ev.push([e, p.k]); };
function pas(R, a, b) {
  if (R.guanya >= 0) return; R.t++; R.ev = []; const n = R.n, boto = n.has('creuat') ? [b, a] : [a, b], E = gran(R), w = W * E, h = H * E, vermell = semafor(R) === 'vermell';
  if (n.has('canvi') && R.t % ANUL === 0) { const [p, q] = R.j; for (const k of ['x', 'y', 'v', 'vy', 'terra', 'salts', 'quiet', 'aire']) [p[k], q[k]] = [q[k], p[k]]; R.ev.push(['canvi', 0]); }
  for (const p of R.j) {
    const q = R.j[1 - p.k], prem = n.has('reves') ? !boto[p.k] : !!boto[p.k], clic = prem && !p.prem && R.t > 1; p.prem = prem; if (p.inv) p.inv--; if (p.quiet) { p.quiet--; if (p.terra) continue; }
    const G = n.has('lluna') ? .31 : .62;
    if (clic && !p.quiet) { if (vermell) { clava(R, p, 45, 'multa'); continue; } p.net = 6; }
    if (p.net) {
      if (p.terra || p.aire < 6) { p.vy = -11.5; if (p.terra && n.has('platan')) R.pells.push({ x: p.x + w / 2, y: p.y, k: p.k }); p.terra = false; p.aire = 99; p.salts = 1; p.net = 0; R.ev.push(['salt', p.k]); }
      else if (clic && (p.salts < 2 || n.has('infinits'))) { p.vy = -10; p.salts = 2; p.net = 0; R.ev.push(['salt', p.k]); } else p.net--;
    }
    if (!prem && p.vy < -4 && !p.bot) p.vy = -4; if (p.vy >= 0) p.bot = false;
    let max = n.has('gel') ? 8.6 : 6; if (n.has('turbo') && p.x < q.x - 30) max *= 1.22; const ac = n.has('gel') ? .07 : .15;
    if (p.quiet) p.v = Math.max(0, p.v - .3); else if (p.v < max) p.v = Math.min(max, p.v + ac); else p.v = Math.max(max, p.v - .05);
    const dreta = p.x + w; p.x += p.v; for (const [x, , alt] of R.c.caixes) { if (x > p.x + w) break; if (dreta <= x && p.x + w > x && p.y > -alt + 1) { if (p.y + alt < 14) p.y = -alt; else { p.x = x - w; p.v = 0; if (p.salts > 1) p.salts = 1; } } }
    const abans = p.y; p.vy = Math.min(14, p.vy + G); if (n.has('paracaigudes') && prem && p.vy > 1.6) p.vy = 1.6; p.y += p.vy;
    const t = terra(R.c, p.x, p.x + w, abans); const eraTerra = p.terra; p.terra = false;
    if (p.vy >= 0 && t !== null && abans <= t + .01 && p.y >= t) { p.y = t; p.vy = 0; p.terra = true; p.salts = 0; p.aire = 0; } else { p.aire++; if (p.aire > 6 && !p.salts) p.salts = 1; }
    if (n.has('crema')) { p.foc = p.terra ? p.foc + 1 : 0; if (p.foc > 48) { p.foc = 0; p.vy = -8; p.bot = true; p.terra = false; p.salts = 1; p.aire = 99; p.v *= .45; R.ev.push(['crema', p.k]); } }
    if (n.has('sostre') && p.y - h < SOSTRE) { p.y = SOSTRE + h; p.vy = 2; clava(R, p, 30, 'cop'); }
    if (p.y > 420) { let k = 0; while (k < R.c.forats.length - 1 && R.c.forats[k + 1][0] <= p.x + w / 2) k++; const f = R.c.forats[k]; p.x = f[0] + f[1] + 12; p.y = 0; p.v = p.vy = 0; p.terra = true; p.salts = 0; p.aire = 0; p.quiet = 42; p.inv = 100; R.ev.push(['cau', p.k]); }
    if (!p.inv) for (const [x, a2] of R.c.punxes) { if (x > p.x + w) break; if (p.x < x + a2 - 5 && p.x + w > x + 5 && p.y > -23) clava(R, p, 28, 'cop'); }
    if (n.has('platan')) for (const z of R.pells) if (z.k !== p.k && p.terra && !p.inv && Math.abs(z.x - p.x - w / 2) < w / 2 + 6 && Math.abs(z.y - p.y) < 6) { const v = p.v; clava(R, p, 26, 'patina'); p.v = v * .8; R.pells.splice(R.pells.indexOf(z), 1); break; }
    if (n.has('trepitja') && p.vy > 1 && !p.terra && !q.inv && p.x < q.x + w && p.x + w > q.x && p.y > q.y - h && p.y < q.y - h * .4) { clava(R, q, 40, 'xafa'); p.vy = -10; p.bot = true; p.salts = 1; }
    if (p.x >= R.c.fi && !p.fi) p.fi = true;
  }
  if (n.has('meteorits')) {
    if (R.t > 100 && R.t % 75 === 0) { const p = R.j[Math.floor(R.r() * 2)]; R.pianos.push({ x: p.x + 330 + R.r() * 160, t: 70 }); }
    for (const z of R.pianos) { z.t--; if (z.t <= 8 && z.t > -14) for (const p of R.j) if (p.x < z.x + 34 && p.x + w > z.x - 34 && p.y > -56) clava(R, p, 40, 'cop'); if (z.t === 8) R.ev.push(['piano', 0]); } R.pianos = R.pianos.filter(z => z.t > -40);
  }
  const [p, q] = R.j, inv = n.has('darrer'); if (p.fi || q.fi || R.t >= TOPALL) { const primer = p.fi && q.fi ? (p.x === q.x ? (R.r() < .5 ? 0 : 1) : p.x > q.x ? 0 : 1) : p.fi ? 0 : q.fi ? 1 : p.x >= q.x ? 0 : 1; R.guanya = inv ? 1 - primer : primer; R.ev.push(['fi', R.guanya]); }
}
// ---------- Robot ----------
const clona = R => ({ ...R, j: R.j.map(p => ({ ...p })), pells: R.pells.slice(), pianos: R.pianos.map(z => ({ ...z })), r: () => .5, ev: [] });
const PLANS = [[0, 0, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0, 0], [1, 1, 1, 0, 0, 0, 0], [0, 1, 1, 0, 0, 0, 0], [1, 1, 1, 0, 1, 1, 0], [1, 1, 1, 1, 1, 1, 1], [0, 0, 1, 1, 0, 0, 0]], TROS = 7;
function robot(k, error = .2, r = Math.random) {
  let pla = PLANS[0], i = 0, tic = 0;
  return (R, altre) => {
    if (tic % TROS === 0) {
      let m = -Infinity; const signe = R.n.has('darrer') ? -1 : 1, creuat = R.n.has('creuat');
      for (const p of PLANS) { const z = clona(R); for (let n = 0; n < TROS * p.length && z.guanya < 0; n++) { const b = p[Math.floor(n / TROS)]; pas(z, k ? altre : b, k ? b : altre); } const val = q => q.x + q.v * 14 - (q.quiet * 6) - (q.y > 40 ? 260 : 0); const nota = signe * ((creuat ? .35 : 1) * val(z.j[k]) - (creuat ? 1 : .35) * val(z.j[1 - k])) - p.filter(Boolean).length; if (nota > m) { m = nota; pla = p; } }
      if (r() < error) pla = PLANS[Math.floor(r() * PLANS.length)]; i = 0;
    }
    tic++; return !!pla[0];
  };
}
const CLAUS = Object.keys(NORMES);
// Tres normes per triar entre les que encara no hi són.
const ofereix = (tenim, r = Math.random) => { const l = CLAUS.filter(k => !tenim.includes(k)); for (let k = l.length; --k > 0;) { const j = Math.floor(r() * (k + 1)); [l[k], l[j]] = [l[j], l[k]]; } return l.slice(0, 3); };
if (typeof module !== 'undefined') module.exports = { NORMES, CLAUS, pista, ronda, pas, robot, ofereix, atzar, semafor, TOPALL, gran };
