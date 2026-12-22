// node test.js [nivell] — un robot que només decideix cada 8 tics (0,13 s; PAS=10 = el mateix en mode turbo) busca una solució per a cada nivell.
const { NIVELLS } = require('./nucli.js');
let ll = 3; const rnd = () => { ll = (ll * 1103515245 + 12345) & 0x7fffffff; return ll / 0x7fffffff; };
const PAS = +process.env.PAS || 8, TOPALL = 700, MAX = 45 * 60 / PAS;
const clona = s => { const c = { ...s }; for (const k in c) if (Array.isArray(c[k])) c[k] = c[k].slice(); return c; };
const clau = (s, d) => d + Object.values(s).flat().map(v => typeof v === 'number' ? (Math.abs(v) < 12 ? v.toFixed(1) : Math.abs(v) < 45 ? v.toFixed(0) : Math.round(v / 4)) : v).join();
function resol(n) {
  let capa = [{ s: n.ini(), d: false, cami: null }];
  for (let i = 0; i < MAX && capa.length; i++) {
    const seg = new Map();
    for (const e of capa) for (const d of [false, true]) {
      const s = clona(e.s); let r;
      for (let t = 0; t < PAS && !r; t++) r = n.pas(s, { dins: d, clic: d && !e.d && t === 0 });
      const cami = { d, ant: e.cami };
      if (r === 'guanya') { const v = []; for (let c = cami; c; c = c.ant) v.unshift(c.d); return v; }
      if (r === 'mort') continue;
      const k = clau(s, d); if (!seg.has(k)) seg.set(k, { s, d, cami });
    }
    capa = [...seg.values()];
    if (capa.length > TOPALL) { for (let j = 0; j < TOPALL; j++) { const q = j + Math.floor(rnd() * (capa.length - j)); [capa[j], capa[q]] = [capa[q], capa[j]]; } capa.length = TOPALL; }
  }
  return null;
}
function juga(n, premut) { const s = n.ini(); let a = false; for (let t = 0; t < 45 * 60; t++) { const d = premut(t); const r = n.pas(s, { dins: d, clic: d && !a }); a = d; if (r) return [r, t]; } return ['temps', 0]; }
let mal = 0;
NIVELLS.forEach((n, i) => {
  if (process.argv[2] && +process.argv[2] !== i + 1) return;
  const e = [], sol = resol(n), res = juga(n, () => false)[0], sempre = juga(n, () => true)[0];
  if (!sol) e.push('sense solució');
  if (n.id !== 'quiet' && res === 'guanya') e.push('es passa sense tocar res');
  if (n.id !== 'mante' && sempre === 'guanya') e.push('es passa mantenint premut');
  let atzar = 0; for (let j = 0; j < 300; j++) { let d = false; if (juga(n, () => (rnd() < 0.05 && (d = !d), d))[0] === 'guanya') atzar++; }
  if (atzar > 15 && !['salta', 'mante'].includes(n.id)) e.push('es passa massa a l’atzar');
  const [r, t] = sol ? juga(n, t => sol[Math.floor(t / PAS)] || false) : ['-', 0];
  if (sol && r !== 'guanya') e.push('la solució no es repeteix');
  console.log(`${e.length ? 'ERROR' : 'ok   '} ${i + 1}. ${n.id}: ${(t / 60).toFixed(0)} s, a l'atzar ${(atzar / 3).toFixed(0)}% ${e.join('; ')}`);
  mal += e.length;
});
process.exit(mal ? 1 : 0);
