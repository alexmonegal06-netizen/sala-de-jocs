// Atrapa'm: física, circuit del dia, robots i codi dels reptes. Sense pantalla; 60 tics per segon.
// Tot ha de donar exactament el mateix a tots els aparells: només sumes, restes, productes i comparacions (res de Math.sin).
// Si canvia la física o el generador, puja VERSIO: els enllaços antics ja no quadrarien.
const M = typeof MONS === 'undefined' ? require('./mons.js') : MONS;
const VERSIO = 2, W = 26, H = 34, CORRE = 6, ACC = .15, GRAV = .62, SALT = 11.5, SALT2 = 10, MOLLA = 16.5, TOPALL = 10800;

// ---------- Circuit ----------
function atzar(llavor) { let l = llavor | 0; return () => { l = (l + 0x6D2B79F5) | 0; let t = Math.imul(l ^ l >>> 15, 1 | l); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// Cada dia té una cosa especial: trossos que surten més i, a vegades, una regla que canvia. Surten tots abans de repetir-se.
const TEMES = [
  { nom: 'Festa de molles', text: 'Molles per tot arreu: aterra-hi i vola.', mes: ['tendal', 'tendal', 'tendal'] },
  { nom: 'Invasió de coloms', text: 'Pugen i baixen sense parar. Calcula bé el salt.', mes: ['coloms', 'coloms', 'coloms'] },
  { nom: 'Gravetat de lluna', text: 'Avui peses menys: els salts són molt més llargs.', grav: .44, hora: 2 },
  { nom: 'Autopista', text: 'Ple de fletxes. Encadena-les i no frenis.', mes: ['volada', 'volada', 'drecera'] },
  { nom: 'Triple salt', text: 'Avui pots saltar tres cops abans d’aterrar.', salts: 3 },
  { nom: 'Bosc d’antenes', text: 'Moltes antenes i poc espai per aterrar.', mes: ['antenes', 'antenes', 'drecera'] },
  { nom: 'Vent de cua', text: 'El vent t’empeny: corres més de pressa.', corre: 7, hora: 0 },
  { nom: 'Ciutat trencada', text: 'Forats i més forats. No badis.', mes: ['salts', 'salts', 'graons'] },
];
const TEMES_NOUS = [
  { nom: 'Llit elàstic', text: 'Molles i gravetat de lluna: a veure fins on puges.', grav: .46, mes: ['tendal', 'tendal'], hora: 2 },
  { nom: 'Hora punta', text: 'Coloms i antenes, i tu corrent més que mai.', corre: 6.8, mes: ['coloms', 'antenes'], hora: 1 },
  { nom: 'Peus de plom', text: 'Avui peses més: els salts són curts i secs.', grav: .72, mes: ['graons'], hora: 3 },
];
// Les variants noves entren un dia concret i en un altre tram de curses lliures: així els reptes i les marques d'abans encara quadren.
const CANVI = 20811, LLIURES_NOVES = 900100, ambNous = dia => dia >= LLIURES_NOVES || dia >= CANVI && dia < 100000;
// Cada dia toca un món diferent; quan torna un món, porta una altra variant.
const ORDRE = ['selva', 'terrats', 'mar', 'espai', 'esqui'], monDe = dia => ORDRE[dia % ORDRE.length];
const DUR = [0, 1, 2, 1, 0, 2, 1], NIVELLS = ['Suau', 'Mogut', 'Salvatge'], durDe = dia => DUR[dia % 7];   // dos dies de cada set són complicats de veritat
// Repte del dia: dona una estrella i no toca la física. Torna { text, tipus, n }.
const ESDEV = { esqui: ['tomb', 'Fes N tombarelles netes'], mar: ['anella', 'Passa per N anelles'], selva: ['anella', 'Passa per N anelles'], espai: ['impuls', 'Trepitja N turbos'], terrats: ['impuls', 'Trepitja N turbos'] };
function repteDelDia(c) {
  const k = c.dia % 3; if (k === 1) { const n = (c.mon === 'esqui' ? 4 : 2) + c.dur; return { tipus: 'cops', n, text: `Arriba amb ${n} ensopegad${n > 1 ? 'es' : 'a'} com a màxim` }; } if (k === 2) return { tipus: 'gat', n: 1, text: 'Guanya el Gat' };
  const [tipus, t] = ESDEV[c.mon], hi = tipus === 'tomb' ? 6 : (tipus === 'anella' ? c.anelles : c.impulsos).length, n = Math.max(1, Math.min(8, Math.floor(hi * .5))); return { tipus, n, text: n === 1 ? t.replace('N', '1').replace('tombarelles netes', 'tombarella neta').replace('anelles', 'anella').replace('turbos', 'turbo') : t.replace('N', n) };
}
const temesDe = (m, nous = true) => { const [a, b] = m === 'terrats' ? [TEMES, TEMES_NOUS] : [M[m].temes, M[m].nous]; return nous ? [...a, ...b] : a; };
const temaDe = dia => { const l = temesDe(monDe(dia), ambNous(dia)); return l[Math.floor(dia / ORDRE.length) % l.length]; };
// terrats [x, ample, dalt] · passeres [x, ample, dalt] (només s'hi cau de dalt) · punxes [x, ample, base] · impulsos [x, y] · molles [x, y] · coloms [x, dalt, baix, període, fase]
function circuit(dia) {
  const r = atzar(Math.imul(dia, 7919) + VERSIO), ent = (a, b) => a + Math.floor(r() * (b - a + 1));
  const tema = temaDe(dia), mon = monDe(dia);
  if (mon !== 'terrats') {
    const c = { dia, tema, mon, dur: durDe(dia), fi: 0 }; let bossa = [];
    const tria = T => { if (!bossa.length) { bossa = [...Object.keys(T), ...(tema.mes || [])]; for (let k = bossa.length; --k > 0;) { const j = ent(0, k); [bossa[k], bossa[j]] = [bossa[j], bossa[k]]; } } return bossa.pop(); };
    M[mon].genera(c, ent, r, tria); return c;
  }
  const dur = durDe(dia), c = { dia, tema, mon, dur, grav: tema.grav || GRAV, corre: tema.corre || CORRE, nsalts: tema.salts || 2, terrats: [], passeres: [], punxes: [], impulsos: [], molles: [], coloms: [], fi: 0 };
  let x = 0, y = 0;
  const terrat = (ample, ny = y) => { y = Math.max(-360, Math.min(160, ny)); c.terrats.push([x, ample, y]); const x0 = x; x += ample; return x0; };
  const puja = (a, b) => { const d = ent(a, b); return y - d < -340 ? y + d : y + d > 150 ? y - d : r() < .5 ? y - d : y + d; };
  const TROSSOS = {
    salts() { for (let k = ent(3, 4); k--;) { x += ent(100, 175 + dur * 20); terrat(ent(170, 320), puja(0, 70)); } },
    antenes(f) { x += ent(90, 130); const n = ent(2, 3), x0 = terrat(260 + n * 300, puja(0, 40)); for (let k = 0; k < n; k++) c.punxes.push([x0 + 260 + k * 300 + ent(-30, 30), 30 * ent(1, f > .4 ? 4 : 2), y]); },
    graons() { for (let k = ent(2, 3); k--;) terrat(ent(150, 240), y < -240 ? y + 90 : y - ent(55, 100)); x += ent(90, 140); terrat(ent(240, 320), y + ent(60, 150)); },
    drecera(f) { x += ent(90, 130); const n = ent(3, 4), a = 230, x0 = terrat(300 + n * a, y + ent(0, 60)); for (let k = 0; k < n; k++) { c.passeres.push([x0 + 200 + k * a, 120, y - 135 - (k % 2) * 25]); if (k) c.punxes.push([x0 + 215 + k * a, f > .5 ? 90 : 60, y]); } c.impulsos.push([x0 + 235 + (n - 1) * a, y - 135 - ((n - 1) % 2) * 25]); },
    volada() { x += ent(80, 120); const x0 = terrat(ent(330, 420), puja(0, 50)); c.impulsos.push([x - 190, y]); x += ent(310, 365); terrat(ent(260, 340), y + ent(-20, 60)); return x0; },
    tendal() { x += ent(80, 120); terrat(ent(280, 360), y < -120 ? y + 120 : y); c.molles.push([x - 80, y]); terrat(ent(300, 420), y - ent(170, 195)); c.impulsos.push([x - 200, y]); x += ent(120, 200); terrat(ent(260, 340), y + ent(90, 160)); },
    coloms(f) { x += ent(90, 130); const n = f > .5 ? 3 : 2, x0 = terrat(240 + n * 280, puja(0, 40)); for (let k = 0; k < n; k++) c.coloms.push([x0 + 260 + k * 280, y - ent(120, 150), y - 22, ent(100, 160), ent(0, 99)]); },
  };
  const noms = [...Object.keys(TROSSOS), ...(tema.mes || [])]; let bossa = [];
  terrat(620, 0);
  while (x < 10200) {
    if (!bossa.length) { bossa = noms.slice(); for (let k = bossa.length; --k > 0;) { const j = ent(0, k); [bossa[k], bossa[j]] = [bossa[j], bossa[k]]; } }
    TROSSOS[bossa.pop()](Math.min(1, x / 10200 * .7 + dur * .2));
  }
  x += 110; terrat(900, y + (y < 100 ? 30 : -30)); c.fi = x - 520; c.yFi = y;
  return c;
}
const colomY = (o, t) => { const [, dalt, baix, per, fase] = o, q = (t + fase) % per, m = per / 2, u = q < m ? q / m : 2 - q / m; return dalt + (baix - dalt) * u; };

// ---------- Física ----------
// x, y = cantonada de dalt a l'esquerra. quiet = tics atordit; inv = tics sense rebre més cops.
const neix = c => { const s = neix0(); if (c.mon !== 'terrats') M[c.mon].neix(s); return s; };
const neix0 = () => ({ x: 60, y: -H, v: 0, vy: 0, terra: true, salts: 0, ti: 0, quiet: 0, inv: 0, t: 0, prem: false, net: 0, paret: false, impuls: -1, fi: false });
// Retorna 'salt' | 'salt2' | 'cop' | 'cau' | 'molla' | 'impuls' | 'fi' | null.
function pas(c, s, prem) {
  if (s.fi) return null;
  s.t++; const abansP = s.prem, clic = prem && !abansP; s.prem = prem; if (s.inv) s.inv--;
  if (s.quiet) { s.quiet--; return null; }
  if (c.mon !== 'terrats') return M[c.mon].pas(c, s, prem, abansP);
  let ev = null;
  if (clic) s.net = 6;                              // un toc una mica abans d'aterrar també compta
  if (s.net) {
    if (s.terra || s.paret || s.air < 6) { s.vy = -SALT; s.terra = s.paret = false; s.air = 99; s.salts = 1; s.net = 0; ev = 'salt'; }
    else if (clic && s.salts < c.nsalts) { s.vy = -SALT2; s.salts++; s.net = 0; ev = 'salt2'; }
    else s.net--;
  }
  if (!prem && s.vy < -4 && !s.vola) s.vy = -4;      // deixar anar aviat fa un salt més baix
  if (s.v < c.corre) s.v = Math.min(c.corre, s.v + ACC); else if (s.v > c.corre) s.v = Math.max(c.corre, s.v - (s.terra ? .035 : .008));
  // Horitzontal: una paret t'atura, però des d'allà pots tornar a saltar.
  const dreta = s.x + W; s.x += s.v; s.paret = false;
  while (s.ti < c.terrats.length - 1 && c.terrats[s.ti][0] + c.terrats[s.ti][1] <= s.x) s.ti++;
  for (let k = s.ti; k <= s.ti + 1 && k < c.terrats.length; k++) {
    const [tx, , ty] = c.terrats[k];
    if (dreta <= tx && s.x + W > tx && s.y + H > ty) {
      if (s.y + H - ty <= 16) { s.y = ty - H; s.vy = 0; s.terra = true; }
      else { s.x = tx - W; s.v = 0; s.paret = true; if (s.salts > 1) s.salts = 1; }
    }
  }
  // Vertical
  const peus = s.y + H; s.vy = Math.min(s.vy + c.grav, 14); if (s.paret && s.vy > 3) s.vy = 3; s.y += s.vy;
  const abans = s.terra; s.terra = false; if (s.vy >= 0) s.vola = false;
  if (s.vy >= 0) {
    const cauA = ([tx, a, ty]) => { if (s.x + W > tx && s.x < tx + a && peus <= ty + .01 && s.y + H >= ty) { s.y = ty - H; s.vy = 0; s.terra = true; s.salts = 0; s.air = 0; } };
    for (let k = s.ti; k <= s.ti + 1 && k < c.terrats.length; k++) cauA(c.terrats[k]);
    for (const p of c.passeres) { if (p[0] >= s.x + W) break; if (p[0] + p[1] > s.x) cauA(p); }
  }
  if (!s.terra) { s.air = (s.air || 0) + 1; if (s.air > 6 && !s.salts) s.salts = 1; }
  const toca = (x, y, w, h) => s.x + W > x && s.x < x + w && s.y + H > y && s.y < y + h;
  for (let k = s.impuls + 1; k < c.impulsos.length && c.impulsos[k][0] < s.x + W; k++) if ( toca(c.impulsos[k][0], c.impulsos[k][1] - 14, 70, 14)) { s.impuls = k; s.v = Math.min(12, Math.max(s.v, c.corre) + 4.5); ev = 'impuls'; }
  for (const [mx, my] of c.molles) if (mx < s.x + W && s.vy >= 0 && toca(mx, my - 12, 60, 12)) { s.vy = -MOLLA; s.vola = true; s.terra = false; s.salts = 1; s.air = 99; ev = 'molla'; }
  let mal = false;
  if (!s.inv) {
    for (const [x, a, y] of c.punxes) { if (x > s.x + W) break; if (toca(x + 5, y - 24, a - 10, 24)) mal = true; }
    for (const o of c.coloms) { if (o[0] > s.x + W) break; if (o[0] + 30 > s.x && toca(o[0] + 4, colomY(o, s.t) - 11, 26, 20)) mal = true; }
  }
  if (mal) { s.v = 0; s.vy = 0; s.quiet = 26; s.inv = 100; ev = 'cop'; }
  if (s.y > 700) {                                    // al carrer: tornes a l'últim terrat
    let k = s.ti; while (k > 0 && c.terrats[k][0] > s.x) k--;
    const [tx, a, ty] = c.terrats[k]; s.x = Math.max(tx + 6, tx + a - 200); s.y = ty - H; s.v = 0; s.vy = 0; s.terra = true; s.salts = 0; s.air = 0; s.quiet = 32; s.inv = 100; s.ti = k; ev = 'cau';
  }
  if (s.x >= c.fi && s.terra) { s.fi = true; ev = 'fi'; }
  return ev;
}

// ---------- Gravacions: tics entre cada prem i cada deixa ----------
const repro = g => { let i = 0, falta = g.length ? g[0] : Infinity, p = false; return () => { while (falta === 0) { p = !p; i++; falta = i < g.length ? g[i] : Infinity; } falta--; return p; }; };
// Torna a córrer una gravació i en dona els tics, o null si no arriba al final.
function cronometra(c, g) { const s = neix(c), b = repro(g); while (!s.fi && s.t < TOPALL) pas(c, s, b()); return s.fi ? s.t : null; }
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const xifra = g => g.map(n => { let t = ''; do { t += ABC[(n & 31) | (n > 31 ? 32 : 0)]; n >>= 5; } while (n); return t; }).join('');
function desxifra(t) { const g = []; let n = 0, d = 0; for (const q of t) { const v = ABC.indexOf(q); if (v < 0 || d > 10) return null; n |= (v & 31) << d; if (v & 32) d += 5; else { g.push(n); n = d = 0; } } return d ? null : g; }
const netejaNom = t => String(t).replace(/[\u0000-\u001f\u007f<>&"'`\u200b-\u200f\u202a-\u202e]/g, '').trim().slice(0, 12);
// Repte = versió.dia.nom.gravació. acabat en «x» perquè cap xat no es mengi l'últim signe de l'enllaç.
function creaRepte(dia, nom, g) { const b = new TextEncoder().encode(netejaNom(nom)); return [VERSIO, dia, [...b].map(q => q.toString(16).padStart(2, '0')).join(''), xifra(g)].join('.') + 'x'; }
function llegeixRepte(t) {
  const m = /^(\d+)\.(\d{1,6})\.([0-9a-f]{0,96})\.([\w-]{0,3000})x$/.exec(t); if (!m) return null;
  if (+m[1] !== VERSIO) return { antic: true };
  const g = desxifra(m[4]); if (!g) return null;
  let nom = ''; try { nom = netejaNom(new TextDecoder().decode(new Uint8Array((m[3].match(/../g) || []).map(q => parseInt(q, 16))))); } catch (e) {}
  const tics = cronometra(circuit(+m[2]), g); return tics ? { dia: +m[2], nom: nom || 'Algú', g, tics } : null;
}

// ---------- Robots: miren una mica endavant i s'equivoquen més o menys; els noms es donen de lent a ràpid ----------
const ROBOTS = ['Tortuga', 'Gat', 'Falcó'], ESTILS = [[.55, 26], [.2, 40], [0, 50]];
const robots = c => ESTILS.map((_, k) => robot(c, k)).sort((a, b) => b.tics - a.tics).map((q, k) => ({ ...q, nom: ROBOTS[k], robot: k }));
function robot(c, k) {
  const mon = M[c.mon], error = ESTILS[k][0], mira = mon ? mon.mira[k] : ESTILS[k][1], r = atzar(c.dia * 31 + k), s = neix(c), g = [], PLANS = mon ? mon.plans : [[], [0, 5], [0, 18], [0, 18, 24, 40], [8, 26], [0, 5, 18, 34]];
  const prem = (p, i) => { let n = 0; for (const q of p) if (q <= i) n++; return n % 2 === 1; };
  let ult = 0, abans = false;
  while (!s.fi && s.t < TOPALL) {
    let millor = null, tria = PLANS[0];
    for (const p of PLANS) { const z = { ...s }; let pena = 0; for (let i = 0; i < mira && !z.fi; i++) { const e = pas(c, z, prem(p, i)); if (e === 'cop' || e === 'cau') pena += 260; } const nota = z.x + z.v * 12 - pena + (mon ? mon.nota ? mon.nota(z) : 0 : -(z.y > 220 ? 200 : 0) - (z.paret ? z.y * .5 : 0)) - p.length * 2; if (millor === null || nota > millor) { millor = nota; tria = p; } }
    if (r() < error * .5) tria = PLANS[Math.floor(r() * PLANS.length)];
    for (let i = 0; i < 8 && !s.fi; i++) { const q = prem(tria, i); if (q !== abans) { g.push(s.t - ult); ult = s.t; abans = q; } pas(c, s, q); }
    if (!mon && tria.length > 1 && !s.fi) for (let i = 8; i < tria[tria.length - 1] + 1 && !s.fi && !s.terra; i++) { const q = prem(tria, i); if (q !== abans) { g.push(s.t - ult); ult = s.t; abans = q; } pas(c, s, q); }
  }
  return { g, tics: s.fi ? s.t : TOPALL };
}
const diaAvui = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
if (typeof module !== 'undefined') module.exports = { VERSIO, LLIURES_NOVES, temesDe, repteDelDia, NIVELLS, durDe, monDe, ORDRE, TEMES, temaDe, circuit, neix, pas, repro, cronometra, xifra, desxifra, creaRepte, llegeixRepte, robots, ROBOTS, TOPALL, diaAvui };
