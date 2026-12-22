// node misteri/test.js [dies] [des de quin dia, comptant des d'avui]
const M = require('./nucli.js'), { GENT, LLOCS } = require('./gent.js'), BONS = require('./bons.js');
const dies = +process.argv[2] || 10, de = +process.argv[3] || 0, comptes = [[], [], []]; let errors = 0;
for (let k = 0; k < dies; k++) {
  const dia = M.diaAvui() + de + k, dif = M.difDia(dia), t0 = Date.now(), cas = M.delDia(dia, BONS, GENT, LLOCS.length), ms = Date.now() - t0;
  if (!cas) { console.log('ERROR sense cas', dia); errors++; continue; }
  const bo = JSON.stringify(M.possibles(cas, cas.pistes)) === JSON.stringify([[cas.culpable, cas.hora]]);
  // Tot el que no és la mentida ha de ser cert.
  const cert = cas.pistes.every(p => p.id === cas.mentida || (p.tipus === 'era' ? cas.on[p.hora].every((s, i) => (s === p.sala) === (i === p.qui || p.amb.includes(i))) : p.tipus === 'vist' ? cas.on[p.hora][p.a] === p.sala : p.tipus === 'sala' ? cas.on[p.hora].filter(s => s === p.sala).length === p.n : p.encaixa.includes(cas.culpable)));
  if (!bo || !cert || !M.resolt(cas, cas.pistes.filter(p => cas.prova.includes(p.id)))) { console.log('ERROR', dia, bo, cert); errors++; }
  // Un jugador que registra la sala del crim i després pregunta, per hores, sense pensar gaire.
  const r = M.atzar(dia + 7); let fets = 0; const V = 40;
  for (let v = 0; v < V; v++) {
    const l = [cas.pistes.find(p => p.tipus === 'rastre')], hores = M.barreja(r, cas.hores), rest = [];
    for (const h of hores) { rest.push(...M.barreja(r, cas.pistes.filter(p => p.tipus === 'era' && p.hora === h))); }
    rest.push(...M.barreja(r, cas.pistes.filter(p => !l.includes(p) && !rest.includes(p))));
    while (l.length < M.PASSOS && !M.resolt(cas, l)) l.push(rest.shift());
    if (M.resolt(cas, l)) fets++;
  }
  comptes[dif].push([cas.prova.length, fets / V, ms]);
}
comptes.forEach((l, d) => { if (!l.length) return; const mit = k => l.reduce((s, x) => s + x[k], 0) / l.length; console.log(['fàcil', 'normal', 'difícil'][d], l.length, 'casos | pistes mínimes', mit(0).toFixed(1), '| resolt sense pensar', Math.round(mit(1) * 100) + '%', '| ms', Math.round(mit(2)), 'màx', Math.max(...l.map(x => x[2]))); });
console.log(errors ? errors + ' ERRORS' : 'tot ok'); process.exit(errors ? 1 : 0);
