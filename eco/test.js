// node test.js — comprova que cada nivell es pot passar i que no es pot passar sense ecos.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const codi = html.match(/<script id="nucli">([\s\S]*?)<\/script>/)[1];
const { NIVELLS, crea, pas, desaEco, xoca, T, W } =
  new Function(codi + ';return {NIVELLS,crea,pas,desaEco,xoca,T,W}')();

// Solucions: una llista d'ordres per partida; entre partida i partida es crea un eco.
// n = camina fins a la columna n · 'w30' espera · 'R20'/'L20'/'J20' salta (dreta/esquerra/recte) 20 tics
// 'h115' espera fins que un eco t'hagi pujat 115 px
const SOL = [
  [[3], [13, 'w5', 18]],
  [[9.6], [8, 'R60', 'R60', 18]],
  [[2], [7, 11], [7, 13, 18]],
  [[5.1], ['w60', 7.5, 'L60', 'L60', 2], [13, 18]],
  [[2, 'w90', 5], [10, 'w20', 13, 'w100', 18]],
  [[6.7, 'R29'], ['w80', 6.7, 'R60', 9.7, 'R60', 18]],
  [[12, 'J29'], ['w120', 10, 'R60', 'J29'], ['w250', 10, 'R60', 'J60', 'R60', 17]],
  [[2], [5, 8.6, 'R29'], ['w120', 5, 8.6, 'R60', 11.5, 'R29'], ['w300', 5, 8.6, 'R60', 11.5, 'R60', 'R60', 18]],
  [[4, 'J27'], ['w70', 13, 18]],
  [[2], [9, 'w90', 12], [13, 'w20', 15.5, 'w100', 18]],
  [[6, 'J30'], ['w60', 3.7, 'R60', 6.3, 'R25'], ['w200', 12, 18]],
  [[5.1, 'w120', 11.9], ['w60', 7.5, 'L60', 'L60', 2], ['w230', 10, 'R60', 'R60', 18]],
  [[4.6, 'R29'], ['w80', 4.6, 'R60', 7.6, 'R41'], ['w200', 4.6, 'R60', 7.6, 'R60', 11.7, 'R60', 18]],
  [[10.9, 'w150', 'J60'], ['w90', 8.3, 'R60', 'h115', 'R60', 18]],
  [[9.9, 'w150', 'J60', 3], ['w60', 7.3, 'R60', 'h115', 'R60', 'w150', 18]],
  [[2], [7.7, 'R31'], ['w120', 7.7, 'R60', 11, 'R29'], ['w300', 7.7, 'R60', 11, 'R60', 'R60', 18]],
  [[6.5, 'r48'], ['w100', 6.5, 'r60', 'R60', 18]],
  [[1], [15.9, 'w200', 18]],
  [[2, 7], [12, 'w120', 18]],
  [[5, 'r31'], ['w40', 13, 'w80', 18]],
  [[3, 'r46'], ['w100', 3, 'r60', 7.8, 'R30'], ['w250', 3, 'r60', 7.8, 'R60', 'R60', 18]],
  [[3, 6.7, 'R29'], ['w55', 6.7, 'R60', 9.7, 'R60', 18]],
  [[8.5, 'r48'], ['w120', 8.5, 'r60', 'J29'], ['w250', 8.5, 'r60', 'J60', 'R60', 17]],
  [[2], ['w40', 7, 'r46'], ['w150', 7, 'r60', 11.6, 'R60', 18]],
];

function juga(s, ordres) {
  const ev = [];
  const tic = k => { const e = pas(s, k); if (e) ev.push(e); return e === 'mort' || e === 'guanya'; };
  for (const o of ordres) {
    if (typeof o === 'number') {
      const meta = o * T + (T - W) / 2;
      for (let i = 0; i < 400 && Math.abs(s.p.x - meta) > 2; i++)
        if (tic({ r: s.p.x < meta, l: s.p.x > meta })) return ev;
    } else {
      const m = +o.slice(1), c = o[0];
      if (c === 'h') { for (let i = 0; i < 400 && s.inici.y - s.p.y < m; i++) if (tic({})) return ev; continue; }
      if (c === 'r' || c === 'l') {                    // es deixa portar pel trampolí, fins a aterrar
        let aire = false;
        for (let i = 0; i < m; i++) { if (tic({ r: c === 'r', l: c === 'l' })) return ev; if (!s.p.terra) aire = true; else if (aire) break; }
        continue;
      }
      if (c !== 'w') if (tic({})) return ev;          // deixa anar abans de tornar a saltar
      for (let i = 0; i < m; i++) {
        if (tic(c === 'w' ? {} : { j: true, r: c === 'R', l: c === 'L' })) return ev;
        if (c !== 'w' && i > 3 && s.p.terra) break;   // ha aterrat
      }
    }
  }
  return ev;
}

// Exploració exhaustiva (a passos de 4 tics) d'una partida sense cap eco.
function passableSenseEcos(nivell) {
  const s = crea(nivell), vist = new Set(), cua = [{ p: { ...s.p }, memo: 0 }];
  const acc = [{}, { l: 1 }, { r: 1 }, { j: 1 }, { l: 1, j: 1 }, { r: 1, j: 1 }];
  while (cua.length) {
    const est = cua.pop();
    for (const a of acc) {
      s.p = { ...est.p }; s.memo = est.memo; s.t = 0; s.rec = []; s.guanyat = false;
      let e;
      for (let i = 0; i < 4 && e !== 'mort' && e !== 'guanya'; i++) e = pas(s, a);
      if (e === 'guanya') return true;
      if (e === 'mort') continue;
      const p = s.p, c = [p.x / 4 | 0, p.y / 4 | 0, Math.round(p.vy), p.terra, p.saltAbans, p.coiot > 0, !!p.volant, s.memo >> 3].join();
      if (!vist.has(c)) { vist.add(c); cua.push({ p: { ...p }, memo: s.memo }); }
    }
  }
  return false;
}

let errors = 0;
NIVELLS.forEach((nv, i) => {
  if (process.argv[2] && !process.argv.slice(2).includes(String(i + 1))) return;
  const mal = [];
  if (nv.mapa.length !== 12 || nv.mapa.some(f => f.length !== 20)) mal.push('mida del mapa');
  const s = crea(nv);
  if (xoca(s, s.p.x, s.p.y)) mal.push('inici dins d’una paret');
  if (SOL[i].length - 1 > nv.max) mal.push('la solució gasta massa ecos');
  let ev;
  SOL[i].forEach((o, j) => {
    ev = juga(s, o);
    if (ev.includes('mort')) mal.push(`mor a la partida ${j + 1}`);
    if (j < SOL[i].length - 1) { if (!desaEco(s)) mal.push('no desa l’eco'); }
  });
  if (!s.guanyat) mal.push(`no arriba a la sortida (x=${(s.p.x / T).toFixed(1)}, y=${(s.p.y / T).toFixed(1)}; ecos ${JSON.stringify(s.ecos.map(e => e.at(-1).map(v => +(v / T).toFixed(1))))})`);
  if (passableSenseEcos(nv)) mal.push('es pot passar sense ecos');
  console.log(`${mal.length ? 'ERROR' : 'ok   '} ${i + 1}. ${nv.nom}${mal.length ? ': ' + mal.join('; ') : ` (${SOL[i].length - 1} ecos)`}`);
  errors += mal.length;
});
process.exit(errors ? 1 : 0);
