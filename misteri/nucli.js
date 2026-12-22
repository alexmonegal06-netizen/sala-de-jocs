// El misteri del dia: crea casos i comprova que tinguin una única solució.
// Regles: 4 sospitosos, 4 hores, 6 sales. Tothom diu la veritat, menys el culpable quan diu on era a l'hora del crim.
// A l'hora del crim, el culpable era sol amb la víctima. Després, ningú més no va entrar a la sala del crim.
(function (arrel) {
  const N = 4, H = 4, S = 6, PASSOS = 10, TOTAL = S ** N;
  function atzar(l) { let a = (l * 2654435761) >>> 0; const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f(); return f; }
  const enter = (r, n) => Math.floor(r() * n), barreja = (r, l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = enter(r, i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };

  // Totes les maneres de repartir 4 persones en 6 sales, com a màscares de bits.
  const LLOCS = [...Array(TOTAL).keys()].map(k => { const a = []; for (let i = 0; i < N; i++) { a.push(k % S); k = Math.floor(k / S); } return a; });
  const memo = new Map();
  function mascara(clau, prova) { let m = memo.get(clau); if (m === undefined) { let t = '0b'; for (let k = TOTAL - 1; k >= 0; k--) t += prova(LLOCS[k]) ? 1 : 0; memo.set(clau, m = BigInt(t)); } return m; }
  const TOT = (1n << BigInt(TOTAL)) - 1n;
  function diu(p) { // què implica una pista, si és certa
    if (p.tipus === 'era') return mascara(`e${p.qui},${p.sala},${p.amb}`, a => a.every((s, i) => (s === p.sala) === (i === p.qui || p.amb.includes(i))));
    if (p.tipus === 'vist') return mascara(`v${p.a},${p.sala}`, a => a[p.a] === p.sala);
    if (p.tipus === 'sala') return mascara(`s${p.sala},${p.n}`, a => a.filter(s => s === p.sala).length === p.n);
    return TOT;
  }
  const crim = (c, sala) => mascara(`c${c},${sala}`, a => a.every((s, i) => (s === sala) === (i === c))), buida = sala => mascara(`b${sala}`, a => !a.includes(sala));

  // Quins parells (culpable, hora) encara són possibles amb aquestes pistes.
  function possibles(cas, pistes) {
    const surt = [];
    for (let c = 0; c < N; c++) for (const h of cas.hores) {
      let val = true; const m = [TOT, TOT, TOT, TOT];
      m[h] = crim(c, cas.sala); for (let t = h + 1; t < H; t++) m[t] = buida(cas.sala);
      for (const p of pistes) {
        if (p.tipus === 'rastre') { if (!p.encaixa.includes(c)) { val = false; break; } continue; }
        if (p.tipus === 'era' && p.qui === c && p.hora === h) { if (p.sala === cas.sala) { val = false; break; } continue; }
        if (!(m[p.hora] &= diu(p))) { val = false; break; }
      }
      if (val) surt.push([c, h]);
    }
    return surt;
  }
  const resolt = (cas, pistes) => pistes.some(p => p.id === cas.mentida) && possibles(cas, pistes).length === 1;

  const TRETS = ['cabell', 'barret', 'ulleres', 'bufanda'];
  // dif: 0 fàcil (se sap l'hora), 1 normal (dues hores possibles), 2 difícil (tres hores)
  function crea(llavor, dif, gent, llocs) {
    const r = atzar(llavor * 3 + dif);
    {
      const cas = { llavor, dif, lloc: enter(r, llocs), qui: barreja(r, [...gent.keys()]).slice(0, N), sala: enter(r, S), victima: enter(r, 4) };
      const c = cas.culpable = enter(r, N), h = cas.hora = 1 + enter(r, H - 1);
      cas.hores = dif === 0 ? [h] : dif === 1 ? (h === 1 || (h < H - 1 && r() < .5) ? [h, h + 1] : [h - 1, h]) : [1, 2, 3];
      const lliures = [...Array(S).keys()].filter(s => s !== cas.sala);
      cas.on = [...Array(H)].map((_, t) => [...Array(N)].map((_, i) => t === h && i === c ? cas.sala : t < h && r() < .12 ? cas.sala : lliures[enter(r, r() < .55 ? 3 : 5)]));
      const era = (i, t) => ({ tipus: 'era', id: `e${i}${t}`, qui: i, hora: t, sala: cas.on[t][i], amb: [...Array(N).keys()].filter(j => j !== i && cas.on[t][j] === cas.on[t][i]) });
      cas.pistes = []; for (let i = 0; i < N; i++) for (let t = 0; t < H; t++) cas.pistes.push(era(i, t));
      // La mentida: una altra sala, dient que hi era sol o amb algú.
      const m = cas.pistes[c * H + h], altres = [...Array(N).keys()].filter(j => j !== c); cas.mentida = m.id;
      m.sala = lliures[enter(r, 5)]; const alla = altres.filter(j => cas.on[h][j] === m.sala); m.amb = r() < .5 ? [] : alla.length ? alla : [altres[enter(r, 3)]];
      for (let i = 0; i < N; i++) { // cadascú va veure passar algú per la finestra
        const op = []; for (let j = 0; j < N; j++) for (let t = 0; t < H; t++) if (j !== i && cas.on[t][j] !== cas.on[t][i] && cas.on[t][j] !== cas.sala && !(i === c && t === h) && !(j === c && t === h)) op.push([j, t]);
        if (!op.length) return null; const [j, t] = op[enter(r, op.length)]; cas.pistes.push({ tipus: 'vist', id: `v${i}`, qui: i, a: j, hora: t, sala: cas.on[t][j] });
      }
      for (let s = 0; s < S; s++) {
        if (s !== cas.sala) { const t = r() < .5 ? h : enter(r, H); cas.pistes.push({ tipus: 'sala', id: `s${s}`, sala: s, hora: t, n: cas.on[t].filter(x => x === s).length, frase: enter(r, 3) }); continue; }
        const g = cas.qui.map(k => gent[k]), op = TRETS.map(tret => ({ tret, encaixa: [...Array(N).keys()].filter(i => g[i][tret] && g[i][tret] === g[c][tret]) })).filter(o => o.encaixa.length === 2 || o.encaixa.length === 3);
        if (op.length) { const o = op[enter(r, op.length)]; cas.pistes.push({ tipus: 'rastre', id: `s${s}`, sala: s, valor: g[c][o.tret], ...o }); }
      }
      if (cas.pistes.length !== 26 || possibles(cas, cas.pistes).length !== 1) return null;
      let prova = null; // el mínim de pistes que ho demostra
      for (let k = 0; k < 14; k++) { let l = barreja(r, cas.pistes); for (const p of l.slice()) { const sense = l.filter(x => x !== p); if (resolt(cas, sense)) l = sense; } if (!prova || l.length < prova.length) prova = l; }
      const [min, max] = [[3, 4], [4, 5], [5, 6]][dif]; if (prova.length < min || prova.length > max) return null;
      cas.prova = prova.map(p => p.id); return cas;
    }
  }
  const diaAvui = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  // Crea el cas d'una llavor, o null si no surt prou bo. Les llavors bones ja estan triades a bons.js.
  // Dilluns i dimarts, fàcil; de dimecres a divendres, normal; el cap de setmana, difícil.
  const difDia = dia => [1, 1, 2, 2, 0, 0, 1][dia % 7];
  // Les 200 primeres llavors de cada dificultat són per als casos del dia i la resta, per jugar lliure.
  const DIARIS = 200, delDia = (dia, bons, gent, llocs) => crea(bons[difDia(dia)][dia % DIARIS], difDia(dia), gent, llocs);
  const API = { DIARIS, delDia, N, H, S, PASSOS, atzar, barreja, possibles, resolt, crea, diaAvui, difDia };
  if (typeof module !== 'undefined') module.exports = API; else arrel.Misteri = API;
})(this);
