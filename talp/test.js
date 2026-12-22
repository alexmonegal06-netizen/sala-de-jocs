// node test.js — simula persones (reflexos i despistades) per veure si el pont cau quan toca.
const N = require('./nucli.js');
let l = 9; const rnd = () => { l = (l + 0x6D2B79F5) | 0; let t = Math.imul(l ^ l >>> 15, 1 | l); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// aixecades = quants cops s'atreveix el talp a aixecar el dit; llarg = tics per cop.
function partida(n, aixecades, llarg) {
  const s = N.crea(n, rnd), pla = Array.from({ length: aixecades }, () => 100 + rnd() * (N.DURADA - 260)), dit = Array(n).fill(0).map(() => ({ de: -1, a: -1, vist: false }));
  while (!s.fi) {
    const dits = dit.map((d, i) => {
      if (s.avisos[i] && !d.vist) { d.vist = true; const r = 20 + rnd() * 25 + (rnd() < .06 ? 50 : 0); d.de = s.t + r; d.a = d.de + 14 + rnd() * 22 + (i === s.talp && aixecades ? 25 : 0); }
      if (!s.avisos[i]) d.vist = false;
      if (s.t >= d.de && s.t < d.a) return false;
      if (i === s.talp && pla.some(p => s.t >= p && s.t < p + llarg)) return false;
      return true;
    });
    N.pas(s, dits, rnd);
  }
  return s;
}
const M = 1500; let mal = 0;
console.log('jug | cau sense que el talp faci res | talp tímid (4 × 0,4 s) | normal (7 × 0,5 s) | atrevit (9 × 0,7 s)');
for (let n = 3; n <= 8; n++) {
  const p = [[0, 0], [4, 24], [7, 30], [9, 42]].map(([a, q]) => { let c = 0; for (let i = 0; i < M; i++) c += partida(n, a, q).fi === 'cau'; return 100 * c / M; });
  const ok = p[0] < 6 && p[1] < 45 && p[2] > 35 && p[2] < 90 && p[3] > 85; if (!ok) mal++;
  console.log(` ${n} ${ok ? 'ok   ' : 'ERROR'}`, p.map(x => x.toFixed(0) + '%').join(' | '));
}
process.exit(mal ? 1 : 0);
