// Regles d'A les fosques, sense pantalla: es poden provar amb node.
const Fosques = (() => {
  const ERRADA = 3, PISTA = 2;
  const clau = (a, b) => [a, b].sort().join('|');
  // Una partida: `g` és el que es desa {f: fets, q: parelles preguntades, n: preguntes gastades}.
  function partida(h, g = { f: [], q: [], n: 0 }) {
    const paraules = () => [...h.p, ...g.f.map(i => h.f[i][3]).filter(Boolean)];
    return {
      h, g, get paraules() { return paraules(); }, get tot() { return g.f.length === h.f.length; },
      jaSap: (a, b) => g.q.includes(clau(a, b)),
      // Té res a veure a amb b? {si, text, fet, nova, repetida}
      pregunta(a, b) {
        const k = clau(a, b), repetida = g.q.includes(k), i = h.f.findIndex(f => clau(f[0], f[1]) === k), no = h.n.find(f => clau(f[0], f[1]) === k);
        if (!repetida) { g.q.push(k); g.n++; if (i >= 0) g.f.push(i); }
        return i >= 0 ? { si: true, text: h.f[i][2], fet: i, nova: repetida ? null : h.f[i][3] || null, repetida } : { si: false, text: no ? no[2] : '', fet: -1, nova: null, repetida };
      },
      // Una paraula que encara té coses per dir amb les que ja hi ha a la vista.
      pista() {
        const te = paraules(), f = h.f.find((f, i) => !g.f.includes(i) && te.includes(f[0]) && te.includes(f[1]));
        if (!f) return null; g.n += PISTA; return f[0];
      },
      prova(tria) { const be = forats(h).filter((o, i) => tria[i] === o[0]).length; if (be < 3) g.n += ERRADA; return be; },
    };
  }
  const forats = h => h.fi.match(/\{[^}]+\}/g).map(x => x.slice(1, -1).split('|'));
  const trossos = h => h.fi.split(/\{[^}]+\}/);
  const espelmes = (h, n) => n <= h.f.length + 4 ? 3 : n <= h.f.length + 10 ? 2 : 1;
  const frase = (a, b) => `${/^(els|les) /.test(a) ? 'Tenen' : 'Té'} res a veure ${a} amb ${b}?`;
  return { partida, forats, trossos, espelmes, frase, clau, ERRADA, PISTA };
})();
if (typeof module !== 'undefined') module.exports = Fosques;
