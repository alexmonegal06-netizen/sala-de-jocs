// Regles de Rueda la letra, sense pantalla: es poden provar amb node.
const Rueda = (() => {
  const N = 10, TEMPS = 105, CANVIS = 2;
  // Com més difícil, més s'usa la lletra prohibida. ★ = cap lletra prohibida aquest torn.
  const LLETRES = { 1: 'FGHJQVXZBK★D', 2: 'PMDCBGUVFTL★', 3: 'AEIOSRTNLCU★' };
  const barreja = (a, r = Math.random) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Cada paraula es coneix pel nom en català: així el que ja ha sortit es recorda encara que se n'afegeixin.
  const totes = banc => banc.flatMap(c => c.p.map(([dif, ca, es]) => ({ id: ca, dif, ca, es, cat: { ca: c.ca, es: c.es } })));
  // n paraules que no hagin sortit, amb 2 per categoria com a molt. `sortides` s'actualitza; si el pot s'acaba, torna a començar.
  function treu(banc, dif, n, sortides, fora = [], r = Math.random) {
    const del = totes(banc).filter(p => p.dif === dif), tria = [];
    const passa = pot => { for (const max of [2, 99]) for (const p of pot) if (tria.length < n && !tria.includes(p) && !fora.some(f => f.id === p.id) && [...tria, ...fora].filter(q => q.cat.ca === p.cat.ca).length < max) tria.push(p); };
    passa(barreja(del.filter(p => !sortides.has(p.id)), r));
    if (tria.length < n) { del.forEach(p => sortides.delete(p.id)); [...tria, ...fora].forEach(p => sortides.add(p.id)); passa(barreja(del.slice(), r)); }
    tria.forEach(p => sortides.add(p.id));
    return tria;
  }
  // Un torn: les encertades i les trampes surten de la cua; les passades van al final i tornen.
  function torn(paraules) {
    const estat = paraules.map(() => ''), cua = paraules.map((_, i) => i), fet = [];
    return {
      paraules, estat, cua,
      get ara() { return cua.length ? cua[0] : -1; },
      get punts() { return estat.filter(e => e === 'be').length; },
      fes(que) {
        if (!cua.length) return false;
        const i = cua.shift(); fet.push([i, que, estat[i]]);
        estat[i] = que; if (que === 'pas') cua.push(i);
        return true;
      },
      desfes() {
        const u = fet.pop(); if (!u) return false;
        const [i, que, abans] = u; if (que === 'pas') cua.pop();
        cua.unshift(i); estat[i] = abans; return true;
      },
      corregeix(i) { estat[i] = estat[i] === 'be' ? 'trampa' : 'be'; },
    };
  }
  // Classificació: mana qui n'encerta més; si empaten, a qui li ha sobrat més temps.
  const ordena = equips => equips.map((e, i) => ({ ...e, i })).sort((a, b) => b.punts - a.punts || b.sobra - a.sobra);
  return { N, TEMPS, CANVIS, LLETRES, barreja, totes, treu, torn, ordena };
})();
if (typeof module !== 'undefined') module.exports = Rueda;
