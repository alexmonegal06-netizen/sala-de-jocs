// Grups en línia: una base de dades Firebase Realtime Database, només amb fetch.
// Mentre BASE sigui buida, el joc funciona igual però sense grups (només reptes per enllaç).
const Xarxa = (() => {
  let BASE = '';
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) BASE = new URLSearchParams(location.search).get('xarxa') || BASE;   // per a proves
  const crida = async (cami, metode = 'GET', cos) => {
    const talla = new AbortController(), rellotge = setTimeout(() => talla.abort(), 8000);
    try {
      const r = await fetch(`${BASE}/g/${cami}.json`, { method: metode, body: cos === undefined ? undefined : JSON.stringify(cos), signal: talla.signal, cache: 'no-store' });
      if (!r.ok) throw new Error('xarxa ' + r.status); return await r.json();
    } finally { clearTimeout(rellotge); }
  };
  const codi = n => [...crypto.getRandomValues(new Uint8Array(n))].map(v => 'abcdefghijkmnpqrstuvwxyz23456789'[v & 31]).join('');
  return {
    get activa() { return !!BASE; }, codi,
    creaGrup: (id, nom) => crida(id + '/n', 'PUT', nom),
    nomGrup: id => crida(id + '/n'),
    llegeix: (id, dia) => crida(`${id}/d/${dia}`),
    escriu: (id, dia, jo, cursa) => crida(`${id}/d/${dia}/${jo}`, 'PUT', cursa),
  };
})();
