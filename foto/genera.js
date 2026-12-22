// node foto/genera.js — torna a crear nivells.js (només si vols nivells nous).
const N = require('./nucli.js'), fs = require('fs');
// [tipus, quantes coses, tocs, ample, alt, la cosa nova, quants nivells]
const PLA = [
  [['pilota', 'gerro'], 3, 1, 5, 4, 'pilota', 1], [['pilota', 'gerro', 'caixa'], 4, 1, 6, 5, 'gerro', 2], [['gat', 'pilota', 'gerro'], 4, 2, 6, 5, 'gat', 3], [['gos', 'gat', 'pastis'], 5, 2, 6, 5, 'gos', 3],
  [['globus', 'caixa', 'gat', 'pastis'], 5, 2, 6, 5, 'globus', 3], [['petard', 'gat', 'gerro', 'pilota'], 5, 2, 6, 5, 'petard', 3], [['ventilador', 'pilota', 'pastis', 'gat'], 6, 2, 6, 5, 'ventilador', 3],
  [['banyera', 'gat', 'caixa', 'pilota', 'globus'], 6, 3, 6, 5, 'banyera', 3], [['coixi', 'gat', 'gerro', 'gos', 'globus'], 6, 3, 6, 6, 'coixi', 3], [['pilota', 'gat', 'petard', 'pastis', 'gos'], 7, 3, 7, 6, null, 3],
  [['ventilador', 'gat', 'petard', 'gerro', 'globus', 'banyera'], 7, 3, 7, 6, null, 3], [['pilota', 'gat', 'gos', 'petard', 'coixi', 'pastis', 'globus'], 8, 3, 7, 6, null, 3], [['pilota', 'gat', 'gos', 'petard', 'gerro', 'globus', 'banyera'], 7, 4, 7, 6, null, 3],
];
const surt = [];
PLA.forEach(([t, n, tocs, w, h, nou, quants], i) => {
  const l = [];
  for (let k = 0; l.length < quants && k < 60; k++) {
    const e = N.genera(9001 + i * 977 + k * 31, t, n, tocs, tocs > 3 ? 10 : 25, w, h, nou); if (!e) continue;
    const s = N.foto(e), ini = N.obre(e);
    if (nou === 'ventilador' && !e.s.some(id => e.o[id][0] === 'ventilador')) continue;
    if (nou === 'banyera' && !s.o.some(q => q.st === 2)) continue; if (nou === 'globus' && !s.o.some((q, j) => ini.o[j].g && !q.g)) continue;
    if (nou === 'coixi') { const z = N.obre(e); let b = false; for (const id of e.s) { N.activa(z, z.o[id], 0, 'toc'); do b = b || z.ev.some(v => v[0] === 'coixi'); while (N.tic(z)); } if (!b) continue; }
    if (e.info[1] > 3) continue; l.push(e);
  }
  l.sort((a, b) => b.info[1] / b.info[2] - a.info[1] / a.info[2]).forEach(({ info, ...e }) => { surt.push(nou && !surt.some(z => z.nou === nou) ? { ...e, nou } : e); });
  console.log(t.join(' '), tocs, 'tocs:', l.map(e => e.info.join('/')).join('  '));
});
fs.writeFileSync(__dirname + '/nivells.js', '// Creat amb genera.js. s = una solució.\nconst NIVELLS = [\n' + surt.map(e => '  ' + JSON.stringify(e)).join(',\n') + '\n];\nif (typeof module !== \'undefined\') module.exports = NIVELLS;\n');
console.log(surt.length, 'nivells');
