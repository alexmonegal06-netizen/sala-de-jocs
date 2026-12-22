// Mode sense internet: sempre prova la xarxa primer (així els canvis arriben de seguida) i, si no n'hi ha, fa servir la còpia.
const COPIA = 'jocs-8', FITXERS = ['index.html', 'comu.js', 'manifest.webmanifest', 'icones/icona-192.png', 'icones/icona-512.png', 'eco/index.html', 'atrapam/index.html', 'atrapam/nucli.js', 'atrapam/mons.js', 'atrapam/dibuixos.js', 'atrapam/xarxa.js', 'boto/index.html', 'boto/nucli.js', 'talp/index.html', 'talp/nucli.js', 'foto/index.html', 'foto/nucli.js', 'foto/nivells.js', 'foto/dibuix.js', 'normes/index.html', 'normes/nucli.js', 'fosques/index.html', 'fosques/histories.js', 'fosques/dibuix.js', 'fosques/nucli.js', 'canco/index.html', 'canco/nucli.js', 'canco/so.js', 'canco/dibuix.js', 'canco/cancons.js', 'rueda/index.html', 'rueda/nucli.js', 'rueda/paraules.js', 'misteri/index.html', 'misteri/nucli.js', 'misteri/gent.js', 'misteri/bons.js', 'misteri/dibuix.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(COPIA).then(c => c.addAll(FITXERS))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(x => x.startsWith('jocs-') && x !== COPIA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);                   // només els fitxers de la web i les lletres: els temps dels grups, mai de la còpia
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(COPIA).then(m => m.put(e.request, c))); } return r; })
    .catch(async () => await caches.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await caches.match(new URL(e.request.url.endsWith('/') ? 'index.html' : '', e.request.url).href)) || Response.error()));
});
