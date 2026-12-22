// Regles d'El talp (versió de dits), sense pantalla. 60 tics per segon.
const DURADA = 35 * 60;          // el que triga el camió a creuar
const AVIS = 84;                 // tics per aixecar i tornar a posar el dit quan el teu pilar parpelleja
const MULTA = 40;                // dany si no l'aixeques
const RETARD = [30, 80];         // el pont ho nota una mica tard: costa saber de qui ha estat
const RESIST = { 3: 190, 4: 200, 5: 210, 6: 220, 7: 220, 8: 222 };   // tics de dit aixecat que aguanta
function crea(n, rnd = Math.random) {
  const s = { n, talp: Math.floor(rnd() * n), t: 0, dany: 0, resist: RESIST[n], cua: [], avisos: Array(n).fill(0), alcat: Array(n).fill(false), tornat: Array(n).fill(false), prox: 150, ultim: -1, registre: Array.from({ length: n }, () => []), fi: null };
  return s;
}
// dits[i] = el jugador i té el dit posat. Retorna 'cruix' quan el pont rep dany, 'avis' quan demana un relleu, 'cau' o 'passa'.
function pas(s, dits, rnd = Math.random) {
  if (s.fi) return s.fi;
  s.t++; let ev = null;
  for (let i = 0; i < s.n; i++) {
    if (s.avisos[i] > 0) {
      if (!dits[i]) s.alcat[i] = true;
      s.avisos[i]--;
      if (!s.avisos[i] && !s.alcat[i]) { fereix(s, i, MULTA, rnd); }
    } else if (!dits[i]) fereix(s, i, 1, rnd);
  }
  while (s.cua.length && s.cua[0][0] <= s.t) { s.dany += s.cua.shift()[1]; ev = 'cruix'; }
  if (s.t >= s.prox && s.t < DURADA - AVIS - 60) {
    const k = s.n > 4 && rnd() < .5 ? 2 : 1;
    for (let q = 0; q < k; q++) { let i; do i = Math.floor(rnd() * s.n); while (s.avisos[i] || i === s.ultim); s.avisos[i] = AVIS; s.alcat[i] = false; s.ultim = i; }
    s.prox = s.t + 130 + Math.floor(rnd() * 90); ev = ev || 'avis';
  }
  if (s.dany >= s.resist) s.fi = 'cau'; else if (s.t >= DURADA) s.fi = 'passa';
  return s.fi || ev;
}
function fereix(s, i, q, rnd) {
  // Els tics seguits d'un mateix dit comparteixen retard, i la cua es manté ordenada.
  const r = s.registre[i], u = r[r.length - 1];
  if (u && u[1] === s.t - 1) { u[1] = s.t; } else r.push([s.t, s.t, RETARD[0] + Math.floor(rnd() * (RETARD[1] - RETARD[0]))]);
  const quan = s.t + r[r.length - 1][2]; let j = s.cua.length; while (j && s.cua[j - 1][0] > quan) j--; s.cua.splice(j, 0, [quan, q]);
}
const segons = (s, i) => s.registre[i].reduce((a, [x, y]) => a + y - x + 1, 0) / 60;
if (typeof module !== 'undefined') module.exports = { DURADA, AVIS, crea, pas, segons };
