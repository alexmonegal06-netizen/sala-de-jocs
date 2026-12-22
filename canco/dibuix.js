// Dibuixos de l'escala: finestres, veïns i persianes.
const Dibuix = (() => {
  const PELL = ['#f7c9a3', '#e0a070', '#a8683f', '#6d4029', '#ffdcc2'], CABELL = ['#2b1512', '#7a3b1d', '#d98a2b', '#c9c4bd', '#b3362b', '#3b2f5c'], ROBA = ['#ffc52e', '#2f7fd0', '#fff3dc', '#ef8b3a', '#1f8a78', '#8a5bd0'];
  // Un veí amb auriculars o sense, de cintura en amunt. Centrat a x=0, colze a y=0.
  function vei(v, clau = '') {
    const p = PELL[v % 5], c = CABELL[Math.floor(v / 5) % 6], r = ROBA[Math.floor(v / 30) % 6], est = Math.floor(v / 180) % 6, extra = Math.floor(v / 1080) % 4, n = '#2b1512';
    const darrere = [`<path d="M-44-96q-6-56 44-56t44 56l6 58h-100z" fill="${c}"/>`, '', `<circle cx="-40" cy="-138" r="19" fill="${c}"/><circle cx="40" cy="-138" r="19" fill="${c}"/>`, `<circle cy="-112" r="56" fill="${c}"/>`, '', `<circle cx="0" cy="-160" r="19" fill="${c}"/>`][est];
    const davant = ['<path d="M-40-104q4-36 40-36t40 36q-24-4-34-20-14 18-46 20z"/>', '<path d="M-41-106q-2-42 41-42t41 42q-16-20-41-20t-41 20z"/>', '<path d="M-41-104q0-42 41-42t41 42q-30-6-41-26-11 20-41 26z"/>', '<path d="M-40-110q6-30 40-30t40 30q-20-10-40-10t-40 10z"/>', '<path d="M-41-86q-6-10 0-24 6 6 5 24zM41-86q6-10 0-24-6 6-5 24z"/>', '<path d="M-41-106q0-42 41-42t41 42q-40-26-82 0z"/>'][est];
    const ext = [`<g fill="none" stroke="${n}" stroke-width="4"><circle cx="-16" cy="-94" r="12"/><circle cx="16" cy="-94" r="12"/><path d="M-4-94h8"/></g>`, `<path d="M-24-72q12-9 24-2 12-7 24 2-12 9-24 3-12 6-24-3z" fill="${c}"/>`, `<path d="M-45-92q0-56 45-56t45 56" fill="none" stroke="${n}" stroke-width="7"/><rect x="-53" y="-104" width="16" height="30" rx="7" fill="${r}" stroke="${n}" stroke-width="4"/><rect x="37" y="-104" width="16" height="30" rx="7" fill="${r}" stroke="${n}" stroke-width="4"/>`, ''][extra];
    return `<g class="vei ${clau}">${darrere}<path d="M-62 40q-4-70 40-76h44q44 6 40 76z" fill="${r}"/><path d="M-13-58h26v26q-13 12-26 0z" fill="${p}"/><g class="cap"><ellipse cy="-96" rx="41" ry="44" fill="${p}"/><g fill="${c}">${davant}</g><circle class="ull" cx="-16" cy="-94" r="4.5" fill="${n}"/><circle class="ull" cx="16" cy="-94" r="4.5" fill="${n}"/><path d="M-13-74q13 13 26 0" fill="none" stroke="${n}" stroke-width="4" stroke-linecap="round"/>${ext}</g></g>`;
  }
  const persiana = (x, w, h, cl) => `<g class="${cl}"><rect x="${x}" y="0" width="${w}" height="${h}" fill="#7fd1ae" stroke="#2b1512" stroke-width="5"/>${[...Array(Math.floor((h - 24) / 15))].map((_, i) => `<path d="M${x + 13} ${18 + i * 15}h${w - 26}" stroke="#4fa584" stroke-width="7"/>`).join('')}</g>`;
  const maons = (w, h, r) => { let s = ''; for (let y = 0, f = 0; y < h; y += 30, f++) for (let x = (f % 2) * 40; x < w - 80; x += 80) if (r() < .13) s += `<rect x="${x + 2}" y="${y + 2}" width="76" height="26" rx="2"/>`; return `<g fill="#0002">${s}</g>`; };
  // La finestra gran del joc. Les persianes i els testos es mouen des de la pàgina.
  const testos = [...Array(7)].map((_, i) => `<g class="test" transform="translate(${66 + i * 44.6} 344)"><g class="mata"><path d="M0-22v-26" stroke="#1f6b4d" stroke-width="5"/>${i % 2 ? `<circle cy="-54" r="12" fill="#ffc52e"/><circle cy="-54" r="5" fill="#7a3b1d"/>` : `<path d="M0-26q-20-8-17-32 16 6 17 32zM0-26q20-8 17-32-16 6-17 32z" fill="#2f9468"/>`}</g><path d="M-15-24h30l-4 26h-22z" fill="#fff0d2" stroke="#2b1512" stroke-width="4"/></g>`).join('');
  const escena = v => `<svg viewBox="0 0 400 372" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><clipPath id="dins"><rect x="40" y="18" width="320" height="308"/></clipPath><rect class="paret" x="40" y="18" width="320" height="308" fill="#ffd77a"/><path class="paret" d="M40 18h320v118H40z" fill="#ffe7ac"/><path d="M200 18v26" stroke="#2b1512" stroke-width="4"/><path d="M172 66q0-24 28-24t28 24z" fill="#ef8b3a" stroke="#2b1512" stroke-width="4"/>
    <g clip-path="url(#dins)"><g id="balla" transform="translate(200 318)"><g transform="scale(1.24)">${vei(v)}</g></g></g>
    <rect x="40" y="18" width="320" height="308" fill="none" stroke="#2b1512" stroke-width="6"/>
    <g transform="translate(40 18)">${persiana(0, 160, 308, 'pe')}${persiana(160, 160, 308, 'pd')}</g>
    <rect x="22" y="324" width="356" height="26" rx="4" fill="#fbe6c8" stroke="#2b1512" stroke-width="5"/><path d="M26 4h348v16H26z" fill="#fbe6c8" stroke="#2b1512" stroke-width="5"/>${testos}</svg>`;
  // La façana sencera: `l` diu com és cada finestra (1 encesa, 0 fosca, -1 encara no, 2 on som).
  function facana(l, veins, cols = 5) {
    const files = Math.ceil(l.length / cols), W = cols * 100 + 40, H = files * 130 + 118;
    let s = `<rect y="34" width="${W}" height="${H - 34}" fill="#c4323a"/><g transform="translate(0 40)">${maons(W, H - 60, seq(7))}</g><path d="M-8 18h${W + 16}v22H-8z" fill="#fbe6c8" stroke="#2b1512" stroke-width="5"/>`;
    l.forEach((e, i) => {
      const x = 20 + (i % cols) * 100 + 14, y = 62 + Math.floor(i / cols) * 130, ences = e === 1 || e === 2;
      s += `<g transform="translate(${x} ${y})"><clipPath id="f${i}"><rect width="72" height="88"/></clipPath><rect width="72" height="88" fill="${e === 1 ? '#ffd77a' : e === 0 ? '#3a1420' : '#ffd77a'}"/>${e === -1 ? persiana(0, 36, 88, '') + persiana(36, 36, 88, '') : `<g clip-path="url(#f${i})" ${e === 0 ? 'opacity=".28"' : ''}><g class="f" style="animation-delay:${-(i * 37 % 90) / 100}s"><g transform="translate(36 88) scale(.48)">${vei(veins[i], ences ? '' : 'dorm')}</g></g></g>`}
        <rect width="72" height="88" fill="none" stroke="#2b1512" stroke-width="5"/>${e !== -1 ? `<g transform="translate(-15 0)">${persiana(0, 14, 88, '')}</g><g transform="translate(73 0)">${persiana(0, 14, 88, '')}</g>` : ''}<rect x="-8" y="88" width="88" height="10" fill="#fbe6c8" stroke="#2b1512" stroke-width="4"/></g>`;
    });
    const px = W / 2;
    s += `<g transform="translate(${px} ${H})"><path d="M-34 0v-46q0-30 34-30t34 30v46z" fill="#2b6b58" stroke="#2b1512" stroke-width="5"/><path d="M0-76V0" stroke="#2b1512" stroke-width="4"/><circle cx="-8" cy="-32" r="4" fill="#ffc52e"/><circle cx="8" cy="-32" r="4" fill="#ffc52e"/></g>`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${s}</svg>`;
  }
  function seq(a) { return () => (a = (a * 16807) % 2147483647) / 2147483647; }
  return { vei, escena, facana };
})();
if (typeof module !== 'undefined') module.exports = Dibuix;
