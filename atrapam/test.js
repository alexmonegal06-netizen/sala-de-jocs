// node test.js [dies] [des de] — cada circuit es pot acabar, els robots van de lent a ràpid i un repte torna igual.
const N = require('./nucli.js'), A = N.diaAvui(), DIES = +process.argv[2] || 60; let mal = 0; const T = [[], [], []], sense = [], PER = {};
for (let d = A + (+process.argv[3] || 0), Z = d + DIES; d < Z; d++) {
  const c = N.circuit(d), b = N.robots(c), t = b.map(x => x.tics < N.TOPALL && x.tics / 60);
  const quiet = N.cronometra(c, []);                 // qui no toca res no ha d'arribar
  const mala = [];
  if (t.some(x => !x)) mala.push('un robot no arriba'); if (!(t[0] >= t[1] && t[1] >= t[2] && t[0] > t[2] + .3)) mala.push('ordre dels robots'); if (quiet && quiet < b[0].tics) mala.push('es passa sense tocar res ' + quiet / 60);
  b.forEach((x, k) => ((PER[N.monDe(d) + N.durDe(d)] = PER[N.monDe(d) + N.durDe(d)] || [[], [], []])[k].push(x.tics / 60)));
  b.forEach((x, k) => { if (!x.tics) return; T[k].push(t[k]); if (N.cronometra(c, x.g) !== x.tics) mala.push('la gravació no quadra ' + k); });
  if (b[2].tics) { const codi = N.creaRepte(d, 'Núria 🏃', b[2].g), z = N.llegeixRepte(codi); sense.push(codi.length); if (!z || z.tics !== b[2].tics || z.nom !== 'Núria 🏃') mala.push('repte'); }
  if (mala.length) { mal++; console.log('ERROR dia', d, N.monDe(d), mala.join(', '), t.map(x => x && x.toFixed(1)).join(' ')); }
}
const R = a => a.length ? `${Math.min(...a).toFixed(1)}–${Math.max(...a).toFixed(1)} s (mitjana ${(a.reduce((x, y) => x + y) / a.length).toFixed(1)})` : '-';
for (const m of Object.keys(PER).sort()) console.log(m.padEnd(8), PER[m].map(R).join('  '));
console.log('codi del repte: fins a', Math.max(...sense), 'lletres');
for (const q of ['', '2.2', '2.20000.zz.AAx', '9.20000..AAx', '2.20000..__x', '2.20000..x', '<b>']) { const z = N.llegeixRepte(q); if (z && !z.antic) { mal++; console.log('accepta un codi dolent:', q); } }
console.log(mal ? mal + ' errors' : 'tot ok'); process.exit(mal ? 1 : 0);
