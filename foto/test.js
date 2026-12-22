// node foto/test.js [dies] [des de] — cada nivell i cada foto del dia es poden clavar i no es resolen sense tocar res.
const N = require('./nucli.js'), L = require('./nivells.js'), dies = +process.argv[2] || 30, a = N.diaAvui() + (+process.argv[3] || 0); let mal = 0, cops = 0;
const mira = (e, nom) => { if (!e) { mal++; console.log('ERROR', nom, 'sense escena'); return; } const f = N.foto(e), s = N.obre(e); let ok = !N.compara(s, f).clavada; for (const id of e.s) { ok = ok && N.esPot(s.o[id]); ok = N.toca(s, id) && ok; } const t = N.tria(e, e.s.length); if (!ok || !N.compara(s, f).clavada || !t) { mal++; console.log('ERROR', nom); } cops += s.cops; };
if (!+process.argv[3]) L.forEach((e, i) => mira(e, 'nivell ' + (i + 1)));
for (let d = a; d < a + dies; d++) mira(N.delDia(d), 'dia ' + d);
console.log(L.length, 'nivells,', dies, 'dies:', mal ? mal + ' errors' : 'tot ok'); process.exit(mal ? 1 : 0);
