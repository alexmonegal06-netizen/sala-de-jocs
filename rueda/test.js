const R = require('./nucli.js'), P = require('./paraules.js'), assert = require('assert');
const T = R.totes(P);
for (const l of ['ca', 'es']) { const v = {}; T.forEach(p => { assert(p[l] && p[l].trim() === p[l], p.id); const k = p[l].toLowerCase(); (v[k] ??= []).push(p.id); }); for (const k in v) if (v[k].length > 1) console.log('repetida', l, k, v[k].join(',')); }
assert.equal(new Set(T.map(p => p.id)).size, T.length);
for (const d of [1, 2, 3]) {
  assert.equal(R.LLETRES[d].length, 12); assert.equal(new Set(R.LLETRES[d]).size, 12);
  const s = new Set(), n = T.filter(p => p.dif === d).length, vistes = new Set();
  for (let k = 0; k < Math.floor(n / 10); k++) { const t = R.treu(P, d, 10, s); assert.equal(new Set(t.map(p => p.id)).size, 10); t.forEach(p => { assert(!vistes.has(p.id), 'repetida abans d’hora'); assert.equal(p.dif, d); vistes.add(p.id); }); }
  for (let k = 0; k < 200; k++) { const t = R.treu(P, d, 10, s); assert.equal(new Set(t.map(p => p.id)).size, 10); const u = R.treu(P, d, 1, s, t); assert(u.length === 1 && !t.includes(u[0])); }
  console.log('dificultat', d, n, 'paraules');
}
for (let k = 0; k < 3000; k++) {
  const t = R.torn(R.treu(P, 2, 10, new Set())), copia = () => JSON.stringify([t.estat, t.cua]), h = [];
  for (let q = 0; q < 25; q++) { if (Math.random() < .25 && h.length) { t.desfes(); assert.equal(copia(), h.pop()); } else { const a = copia(); if (t.fes(['be', 'be', 'pas', 'trampa'][Math.random() * 4 | 0])) h.push(a); } }
  assert.equal(new Set(t.cua).size, t.cua.length); t.estat.forEach((e, i) => assert.equal(t.cua.includes(i), e === '' || e === 'pas'));
}
assert.deepEqual(R.ordena([{ punts: 3, sobra: 0 }, { punts: 5, sobra: 1 }, { punts: 5, sobra: 9 }]).map(e => e.i), [2, 1, 0]);
console.log('tot ok');
