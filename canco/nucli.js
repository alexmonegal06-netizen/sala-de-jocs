// Endevina la cançó: les regles, sense res de pantalla ni de so.
const Canco = (() => {
  // Com La Pista de Pasapalabra: cinc pistes que valen 5, 4, 3, 2 i 1 segons. A la 5, la 3 i la 1 sona un tros de cançó.
  const N = 10, VALORS = [5, 4, 3, 2, 1], TROSSOS = [[.2, 3], null, [11, 6], null, [16, 13]];
  const LLENGUA = { ca: ' en català', es: ' en castellà', en: ' en anglès', cine: '' };
  const atzar = llavor => () => { llavor = llavor + 0x6D2B79F5 | 0; let t = Math.imul(llavor ^ llavor >>> 15, 1 | llavor); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const barreja = (l, r = Math.random) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const net = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
  const paraules = t => { const n = net(t).split(' ').length; return n === 1 ? 'una sola paraula' : `${n} paraules`; };
  function pista(c, k) {
    if (TROSSOS[k]) return { so: TROSSOS[k] };
    if (k === 1) return { text: c.g === 'cine' ? `Es va estrenar l’any ${c.y}, i el títol té ${paraules(c.t)}` : `És del ${c.y},${LLENGUA[c.g]}, i el títol té ${paraules(c.t)}` };
    return { text: c.p, nota: c.g === 'cine' ? 'De què va' : 'El títol, amb altres paraules' };
  }
  // Els torns: es pica, i si falles el torn passa als altres. Quan ja han fallat tots, pista nova.
  const duel = n => ({ n, k: 0, fora: [], torn: null, fi: false });
  function seguent(d) { d.fora = []; d.torn = null; if (d.k >= 4) d.fi = true; else d.k++; return d; }
  function pica(d, i) { if (d.fi || d.torn != null || d.fora.includes(i)) return false; d.torn = i; return true; }
  function falla(d) {
    d.fora.push(d.torn); d.torn = null; const q = [...Array(d.n).keys()].filter(i => !d.fora.includes(i));
    if (!q.length) seguent(d); else if (q.length === 1) d.torn = q[0];
    return d;
  }
  const EPOQUES = { totes: [0, 9999], velles: [0, 1999], mig: [2000, 2014], noves: [2015, 9999] };
  const filtra = (tot, grups, epoca = 'totes') => { const [a, b] = EPOQUES[epoca]; return tot.filter(c => grups.includes(c.g) && c.y >= a && c.y <= b); };

  // Reparteix els grups per igual, no repeteix artista i deixa per al final les que ja has sentit fa poc.
  function tria(tot, { grups, epoca = 'totes', sentides = [], n = N, r = Math.random }) {
    const vistes = new Map(sentides.map((id, i) => [id, i])), cua = {};
    for (const g of grups) cua[g] = barreja(filtra(tot, [g], epoca), r).sort((a, b) => (vistes.has(a.id) ? vistes.get(a.id) + 1 : 0) - (vistes.has(b.id) ? vistes.get(b.id) + 1 : 0));
    const surt = [], art = new Set(), ordre = barreja(grups, r);
    for (const estricte of [true, false]) for (let volta = true; surt.length < n && volta;) {
      volta = false;
      for (const g of ordre) {
        if (surt.length >= n) break;
        const i = cua[g].findIndex(c => !estricte || !art.has(net(c.a)));
        if (i < 0) continue;
        const [c] = cua[g].splice(i, 1); surt.push(c); art.add(net(c.a)); volta = true;
      }
    }
    return barreja(surt, r);
  }
  // Tres respostes falses que podrien colar: mateix grup i, si pot ser, mateixa època.
  function opcions(c, tot, r = Math.random) {
    const usats = new Set([net(c.t)]), arts = new Set([net(c.a)]), surt = [c];
    const l = barreja(tot.filter(x => x.g === c.g && x.id !== c.id), r).sort((a, b) => Math.floor(Math.abs(a.y - c.y) / 8) - Math.floor(Math.abs(b.y - c.y) / 8));
    for (const estricte of [true, false]) for (const x of l) {
      if (surt.length === 4) break;
      if (usats.has(net(x.t)) || (estricte && c.g !== 'cine' && arts.has(net(x.a)))) continue;
      surt.push(x); usats.add(net(x.t)); arts.add(net(x.a));
    }
    return barreja(surt, r);
  }
  const avui = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  function delDia(tot, dia) {
    const r = atzar(dia * 7919 + 13), l = [];
    for (const [g, n] of [['ca', 3], ['es', 3], ['en', 3], ['cine', 1]]) {
      // Baralla fixa que es va repartint dia a dia: les cançons no tornen fins que han sortit totes.
      const p = barreja(tot.filter(c => c.g === g), atzar(g.charCodeAt(0) * 31 + g.charCodeAt(1)));
      for (let i = 0; i < n; i++) l.push(p[(dia * n + i) % p.length]);
    }
    const c = barreja(l, r);
    return c.map(x => ({ c: x, op: opcions(x, tot, r), v: Math.floor(r() * 1e6) }));
  }
  function partida(tot, o) {
    const r = o.r || Math.random, pool = filtra(tot, o.grups, o.epoca);
    return tria(tot, { ...o, r }).map(x => ({ c: x, op: opcions(x, pool.length > 30 ? pool : tot, r), v: Math.floor(r() * 1e6) }));
  }
  function cerca(tot, text, n = 4) {
    const q = net(text); if (q.length < 2) return [];
    const nota = c => { const t = net(c.t), a = net(c.a); return t === q ? 0 : t.startsWith(q) ? 1 : (' ' + t).includes(' ' + q) ? 2 : (' ' + a).includes(' ' + q) ? 3 : t.includes(q) ? 4 : 9; };
    return tot.map(c => [nota(c), c]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].t.length - b[1].t.length).slice(0, n).map(x => x[1]);
  }
  const rang = p => p >= 42 ? 'Oïda de presidenta d’escala' : p >= 30 ? 'Els veïns et tenen respecte' : p >= 18 ? 'Ja t’hi vas fent, a l’escala' : p >= 7 ? 'T’han de pujar el volum' : 'Segur que dormies';
  return { N, VALORS, pista, duel, seguent, pica, falla, filtra, tria, opcions, delDia, partida, cerca, avui, atzar, barreja, net, rang };
})();
if (typeof module !== 'undefined') module.exports = Canco;
