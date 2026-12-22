// La foto final: una habitació quadriculada on tot el que rep un cop reacciona com si l'haguessis tocat. Sense pantalla.
// Escena: { w, h, l: lleixes ["x,y" = hi ha un prestatge sota aquesta casella], o: coses [tipus, x, y, direcció, penjada d'un globus] }.
// Estat (st): 0 sencer · 1 trencat o esclafat (pla, no fa nosa) · 2 mullat · 3 ja no hi és
const FIXOS = { ventilador: 1, banyera: 1, coixi: 1 }, FRAGILS = { gerro: 1, pastis: 1 };
const FA = {
  pilota: 'La pilota roda fins que topa amb alguna cosa.', gerro: 'El gerro rellisca una casella. Si cau, es trenca.', pastis: 'El pastís rellisca una casella. Si cau, s’esclafa.',
  caixa: 'La caixa rellisca una casella i no es trenca mai.', gat: 'El gat salta endavant i cap amunt.', gos: 'El gos corre fins que topa. Aleshores borda i espanta els gats.',
  petard: 'El petard explota i ho empeny tot al seu voltant. També si cau.', ventilador: 'El ventilador empeny la primera cosa que té al davant.',
  banyera: 'El que cau a la banyera s’hi queda. Menys el gat, és clar.', coixi: 'El coixí fa rebotar el que hi cau.', globus: 'Toca el globus i el que hi penja caurà.',
};
const obre = e => ({ w: e.w, h: e.h, l: new Set(e.l), o: e.o.map(([k, x, y, d, g], id) => ({ id, k, x, y, d: d || 1, g: !!g, st: 0, v: 0, f: 0 })), ev: [], cops: 0 });
const copia = s => ({ w: s.w, h: s.h, l: s.l, o: s.o.map(q => ({ ...q })), ev: [], cops: s.cops });
const viu = q => q.st !== 3 && q.st !== 1;
const solid = (s, x, y, menys) => s.o.find(q => q !== menys && q.x === x && q.y === y && viu(q) && q.k !== 'banyera') || s.o.find(q => q !== menys && q.x === x && q.y === y && q.k === 'banyera');
const esPot = q => viu(q) && q.k !== 'banyera' && q.k !== 'coixi' && !(q.st === 2 && q.k !== 'gat');
const trenca = (s, q) => { q.st = 1; q.v = 0; q.g = false; s.ev.push(['trenca', q.id]); };

// Una cosa rep un toc o un cop. dir: cap on l'empenyen (0 = cap on mira). com: 'toc' | 'cop' | 'pes' | 'bum'
function activa(s, q, dir, com) {
  if (!esPot(q) || s.cops > 400) return; s.cops++;
  if (dir) q.d = dir;
  if (q.g) { q.g = false; s.ev.push(['globus', q.id]); return; }
  if (FRAGILS[q.k] && (com === 'pes' || com === 'bum')) return trenca(s, q);
  if (q.k === 'pilota' || q.k === 'gos') { q.v = q.d * 9; s.ev.push([q.k, q.id]); }
  else if (q.k === 'gat') salta(s, q);
  else if (q.k === 'ventilador') { s.ev.push(['vent', q.id]); if (com !== 'toc') return; for (let i = 1; i < 5; i++) { const z = solid(s, q.x + q.d * i, q.y); if (z) { activa(s, z, q.d, 'cop'); break; } } }
  else if (q.k === 'petard') { q.st = 3; q.v = 0; s.ev.push(['bum', q.id]); for (const z of s.o.slice()) if (z !== q && Math.abs(z.x - q.x) < 2 && Math.abs(z.y - q.y) < 2 && !FIXOS[z.k]) activa(s, z, Math.sign(z.x - q.x), 'bum'); }
  else { q.v = q.d; s.ev.push(['rellisca', q.id]); }
}
function salta(s, q) {
  s.ev.push(['gat', q.id]); q.v = 0; const nx = q.x + q.d, ny = q.y - 1;
  if (nx < 0 || nx >= s.w) { q.d = -q.d; return; }
  if (ny < 0 || s.l.has(q.x + ',' + ny) || solid(s, q.x, ny)) { q.v = q.d; return; }           // sostre baix: fa un pas
  const z = solid(s, nx, ny); if (z) { activa(s, z, q.d, 'cop'); return; }
  q.x = nx; q.y = ny; q.f = 0; q.salt = true;
}
// Un tic. Retorna true si encara es mou alguna cosa.
function tic(s) {
  let mou = false; s.ev = [];
  for (const q of s.o.slice().sort((a, b) => b.y - a.y || a.id - b.id)) {
    if (q.st === 3 || FIXOS[q.k]) continue;
    if (q.salt) { q.salt = false; mou = true; continue; }
    if (q.g) { if (q.v) { const n = q.x + Math.sign(q.v); if (n >= 0 && n < s.w && !solid(s, n, q.y)) q.x = n; q.v = 0; mou = true; } continue; }
    const enBanyera = q.st === 2 && s.o.some(z => z.k === 'banyera' && z.x === q.x && z.y === q.y);
    if (enBanyera && q.k !== 'gat') { q.v = 0; continue; }
    const sota = q.y < s.h - 1 ? solid(s, q.x, q.y + 1, q) : null, aguanta = q.y === s.h - 1 || s.l.has(q.x + ',' + q.y) || (sota && sota.k !== 'banyera');
    if (!aguanta) {
      q.y++; q.f++; mou = true;
      if (sota && q.st !== 1) { q.st = 2; q.f = 0; q.v = 0; s.ev.push(['xof', q.id]); if (q.k === 'gat') salta(s, q); }
      continue;
    }
    if (q.f) {
      q.f = 0; mou = true; if (q.st === 1) continue;
      if (sota && sota.k === 'coixi' && !s.l.has(q.x + ',' + q.y)) { s.ev.push(['coixi', sota.id]); const n = q.x + q.d; if (n >= 0 && n < s.w && q.y > 0 && !solid(s, n, q.y - 1) && !s.l.has(q.x + ',' + (q.y - 1))) { q.x = n; q.y--; q.salt = true; } else q.d = -q.d; continue; }
      if (q.k === 'petard') { activa(s, q, 0, 'cop'); continue; }
      if (sota && !s.l.has(q.x + ',' + q.y)) activa(s, sota, 0, 'pes');
      if (FRAGILS[q.k]) { trenca(s, q); continue; }
      s.ev.push(['pum', q.id]);
    }
    if (q.v && q.st !== 1) {
      const d = Math.sign(q.v), n = q.x + d, z = n >= 0 && n < s.w ? solid(s, n, q.y) : null; mou = true;
      if (n < 0 || n >= s.w || z) {
        q.v = 0; if (!z) q.d = -d; s.ev.push(['topa', q.id]); if (z) activa(s, z, d, 'cop');
        if (q.k === 'gos') { s.ev.push(['borda', q.id]); for (const c of s.o) if (c.k === 'gat' && c !== z && c.y === q.y && Math.abs(c.x - q.x) < 3) activa(s, c, Math.sign(c.x - q.x), 'cop'); }
      } else { q.x = n; q.v -= d; if (q.k !== 'pilota' && q.k !== 'gos' && !q.v) s.ev.push(['quiet', q.id]); }
    }
  }
  return mou;
}
const MAX = 90;
function toca(s, id) { activa(s, s.o[id], 0, 'toc'); let n = 0; while (tic(s) && n++ < MAX); return n < MAX; }   // tot de cop (per calcular)
// Dues coses iguals es poden intercanviar: a la foto no es distingeixen.
const marca = q => q.st === 3 ? '' : [q.k, q.x, q.y, q.st, +q.g].join(',');
const clau = s => s.o.map(marca).filter(Boolean).sort().join(';');
function compara(s, foto) { const f = foto.o.map(marca).filter(Boolean), t = f.length; const be = new Set(); for (const q of s.o) { const m = marca(q), k = m ? f.indexOf(m) : -1; if (k >= 0) { f.splice(k, 1); be.add(q.id); } } const sobren = s.o.filter(q => q.st !== 3 && !be.has(q.id)); return { be, total: Math.max(t, t + sobren.length - f.length), encerts: be.size, clavada: !f.length && !sobren.length, falten: f }; }

// ---------- Generador ----------
function atzar(l) { l |= 0; return () => { l = (l + 0x6D2B79F5) | 0; let t = Math.imul(l ^ l >>> 15, 1 | l); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function escena(r, tipus, n, w, h) {
  const ent = (a, b) => a + Math.floor(r() * (b - a + 1)), l = new Set(), o = [], pla = new Set();
  for (let y = h - 2 - ent(0, 1); y > 0; y -= ent(1, 2)) for (let x = ent(0, 2); x < w;) { const a = ent(2, 4); for (let k = 0; k < a && x < w; k++, x++) l.add(x + ',' + y); x += ent(1, 3); }
  const llocs = []; for (let y = 1; y < h; y++) for (let x = 0; x < w; x++) if (y === h - 1 || l.has(x + ',' + y)) llocs.push([x, y]);
  const pren = k => { for (let t = 0; t < 30; t++) { let [x, y] = llocs[ent(0, llocs.length - 1)]; const g = !FIXOS[k] && k !== 'pilota' && tipus.includes('globus') && r() < .22 && y > 1 && !l.has(x + ',' + (y - 1)); if (g) y--; if ((k === 'banyera' || k === 'coixi') && r() < .7) y = h - 1; if (pla.has(x + ',' + y) || (g && pla.has(x + ',' + (y - 1)))) continue; pla.add(x + ',' + y); if (g) pla.add(x + ',' + (y - 1)); o.push(g ? [k, x, y, r() < .5 ? 1 : -1, 1] : [k, x, y, r() < .5 ? 1 : -1]); return; } };
  const bossa = tipus.filter(k => k !== 'globus'); for (let k = 0; k < n; k++) pren(k < bossa.length ? bossa[k] : bossa[ent(0, bossa.length - 1)]);
  return { w, h, l: [...l], o };
}
// Prova totes les seqüències de tocs i tria la foto més divertida que tingui poques solucions.
function tria(e, tocs, nou) {
  const s0 = obre(e), fi = new Map(); let mal = false, total = 0; const curts = new Set([clau(s0)]);
  (function baixa(s, seq) {
    for (const q of s.o) { if (!esPot(q) || mal) continue; const z = copia(s); if (!toca(z, q.id)) { mal = true; return; } const c = clau(z), sq = [...seq, q.id]; if (sq.length < tocs) { curts.add(c); baixa(z, sq); } else { total++; const v = fi.get(c); if (v) v.n++; else fi.set(c, { n: 1, seq: sq, s: z }); } }
  })(s0, []);
  if (mal || !total) return null; let m = null;
  for (const [c, v] of fi) {
    if (curts.has(c)) continue; const b = v.s.o.filter((q, i) => marca(q) !== marca(s0.o[i])), ks = new Set(b.map(q => q.k)), drama = v.s.o.filter(q => q.st).length;
    const cadena = v.s.cops - tocs; if (nou && nou !== 'globus' && !ks.has(nou) && !FIXOS[nou]) continue;
    const nota = Math.min(cadena, 6) * 2 + b.length * 1.5 + ks.size + drama * 1.5 - Math.max(0, v.n - 1) * 1.2 - new Set(v.seq).size * -1; if (!m || nota > m.nota) m = { nota, seq: v.seq, n: v.n, total, cadena, canvis: b.length };
  }
  return m;
}
function genera(llavor, tipus, n, tocs, intents, w = 7, h = 6, nou) {
  const r = atzar(llavor); let m = null;
  for (let k = 0; k < intents; k++) { const e = escena(r, tipus, n, w, h); if (e.o.length < n) continue; const t = tria(e, tocs, nou); if (t && t.canvis >= Math.min(3, tocs + 1) && (!m || t.nota > m.nota)) m = { ...t, e }; }
  return m && { ...m.e, s: m.seq, info: [m.nota, m.n, m.total, m.cadena, m.canvis] };
}
const foto = (e, fins = e.s.length) => { const s = obre(e); for (const id of e.s.slice(0, fins)) toca(s, id); return s; };
const TOTS = ['pilota', 'gat', 'gerro', 'gos', 'petard', 'pastis', 'caixa', 'ventilador', 'banyera', 'coixi', 'globus'];
const diaAvui = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
// Foto del dia: igual per a tothom. Cada dia, una barreja diferent de coses.
function delDia(dia) { const r = atzar(dia * 7919 + 5), b = TOTS.slice(); for (let k = b.length; --k > 0;) { const j = Math.floor(r() * (k + 1)); [b[k], b[j]] = [b[j], b[k]]; } const t = b.slice(0, 6); if (!t.includes('gat')) t[0] = 'gat'; return genera(dia * 104729 + 11, t, 7, 3, 40); }
if (typeof module !== 'undefined') module.exports = { FA, FIXOS, obre, copia, activa, tic, toca, clau, compara, genera, foto, tria, esPot, delDia, diaAvui, TOTS, MAX, marca };
