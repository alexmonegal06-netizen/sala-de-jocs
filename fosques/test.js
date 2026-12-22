const H = require('./histories.js'), assert = require('assert'), ids = new Set();
for (const h of H) {
  assert(!ids.has(h.id)); ids.add(h.id);
  const nova = h.f.filter(f => f[3]).map(f => f[3]), totes = new Set([...h.p, ...nova]), te = new Set(h.p), parella = new Set();
  assert.equal(totes.size, h.p.length + nova.length, h.id + ': paraula repetida');
  for (const [a, b, txt] of [...h.f, ...h.n]) { assert(totes.has(a) && totes.has(b) && a !== b, `${h.id}: ${a} + ${b}`); const k = [a, b].sort().join('|'); assert(!parella.has(k), h.id + ': parella repetida ' + k); parella.add(k); assert(txt); }
  let queda = h.f.slice(), passos = 0;
  while (queda.length) { const i = queda.findIndex(f => te.has(f[0]) && te.has(f[1])); assert(i >= 0, h.id + ': no es pot acabar'); const [f] = queda.splice(i, 1); if (f[3]) te.add(f[3]); passos++; }
  for (const w of nova) assert(h.f.some(f => f[0] === w || f[1] === w), `${h.id}: «${w}» no serveix de res`);
  const forats = h.fi.match(/\{[^}]+\}/g); assert.equal(forats.length, 3); forats.forEach(g => assert.equal(new Set(g.slice(1, -1).split('|')).size, 3));
  console.log(h.id, '·', h.f.length, 'fets ·', totes.size, 'paraules ·', totes.size * (totes.size - 1) / 2, 'parelles');
}
const F = require('./nucli.js'), D = require('./dibuix.js');
for (const h of H) {
  assert.equal(D.E[h.id].l.length, h.f.length, h.id + ': falten llums'); assert(!/undefined|NaN/.test(D.gravat(h.id, 'tot')));
  // Amb només les pistes s'ha de poder arribar al final
  const p = F.partida(h); let v = 0; while (!p.tot && v++ < 20) { const a = p.pista(); assert(a, h.id); const b = p.paraules.find(b => b !== a && h.f.some((f, i) => !p.g.f.includes(i) && F.clau(f[0], f[1]) === F.clau(a, b))); assert(p.pregunta(a, b).si); }
  assert(p.tot); const n = p.g.n; assert(p.pregunta(h.f[0][0], h.f[0][1]).repetida); assert.equal(p.g.n, n);
  const bo = F.forats(h).map(o => o[0]); assert.equal(p.prova(bo), 3); assert.equal(p.g.n, n); assert.equal(p.prova([bo[0], 'x', bo[2]]), 2); assert.equal(p.g.n, n + 3);
}
console.log('tot ok');
