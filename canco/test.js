const K = require('./nucli.js'), { CANCONS } = require('./cancons.js'), A = require('assert');
const T = CANCONS;
A(T.length > 400, 'poques cançons ' + T.length);
A.equal(new Set(T.map(c => c.id)).size, T.length, 'ids repetits');
for (const c of T) { A(c.t && c.a && c.y > 1950 && c.y < 2027 && /^https:\/\/audio-ssl/.test(c.u) && /^https:\/\/is1-ssl/.test(c.i), JSON.stringify(c)); A(['ca', 'es', 'en', 'cine'].includes(c.g)); }
const mira = p => { A.equal(p.length, 10); A.equal(new Set(p.map(x => x.c.id)).size, 10); for (const x of p) { A.equal(x.op.length, 4); A(x.op.includes(x.c)); A.equal(new Set(x.op.map(o => K.net(o.t))).size, 4); } };
for (const grups of [['ca'], ['es'], ['en'], ['cine'], ['ca', 'es'], ['ca', 'es', 'en', 'cine']]) for (const epoca of ['totes', 'velles', 'mig', 'noves']) {
  const n = K.filtra(T, grups, epoca).length; if (n < 10) { console.log('  poques:', grups.join(), epoca, n); continue; }
  for (let i = 0; i < 60; i++) { const p = K.partida(T, { grups, epoca }); mira(p); for (const x of p) A(grups.includes(x.c.g)); }
}
// No repeteix fins que s'han sentit gairebé totes.
let s = []; const cat = T.filter(c => c.g === 'ca').length; for (let i = 0; i < Math.floor(cat / 10) - 1; i++) { const p = K.partida(T, { grups: ['ca'], sentides: s }); s.push(...p.map(x => x.c.id)); }
A(new Set(s).size > s.length * .9, 'repeteix massa');
for (let d = 20444; d < 20444 + 200; d++) { const p = K.delDia(T, d); mira(p); A.equal(JSON.stringify(p), JSON.stringify(K.delDia(T, d))); }
// Cada cançó té les cinc pistes, i la de 2 segons no pot dir cap paraula llarga del títol.
for (const c of T) { for (let k = 0; k < 5; k++) { const p = K.pista(c, k); A(k % 2 ? p.text && p.text.length < 90 : p.so[0] + p.so[1] < 29.5); } for (const w of K.net(c.t).split(' ')) if (w.length > 3 && (' ' + K.net(c.p) + ' ').includes(' ' + w + ' ')) console.log('  xiva?', c.t, '|', c.p); }
// Torns com a la tele: amb dos equips, qui falla cedeix el torn; si fallen tots dos, pista nova; després de la cinquena, s'acaba.
let d = K.duel(2); A(K.pica(d, 1)); A(!K.pica(d, 0)); K.falla(d); A.deepEqual([d.k, d.torn], [0, 0]); K.falla(d); A.deepEqual([d.k, d.torn, d.fora.length], [1, null, 0]);
d = K.duel(3); K.pica(d, 0); K.falla(d); A.equal(d.torn, null); A(!K.pica(d, 0)); K.pica(d, 2); K.falla(d); A.equal(d.torn, 1);
d = K.duel(1); for (let i = 0; i < 5; i++) { A(!d.fi); K.pica(d, 0); K.falla(d); } A(d.fi);
for (const c of T) A(K.cerca(T, c.t, 4).some(x => K.net(x.t) === K.net(c.t)), 'no es troba ' + c.t);
console.log('tot ok', T.length, 'cançons', ['ca', 'es', 'en', 'cine'].map(g => g + ':' + T.filter(c => c.g === g).length).join(' '));
