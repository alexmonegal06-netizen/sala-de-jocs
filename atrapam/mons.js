// Els altres mons d'Atrapa'm. Cada món té: genera(c, ent, r) → omple el circuit; neix(s) → posa el corredor a lloc; pas(c, s, prem) → un tic.
// Mateixa norma que a nucli.js: només operacions que donen igual a tot arreu (+ − × ÷, comparacions i arrel quadrada).
const MONS = (() => {
  const W = 26, H = 34;
  const ona = (dalt, baix, per, fase, t) => { const q = (t + fase) % per, m = per / 2, u = q < m ? q / m : 2 - q / m; return dalt + (baix - dalt) * u; };
  const toca = (s, x, y, w, h) => s.x + W > x && s.x < x + w && s.y + H > y && s.y < y + h;
  const cop = s => { s.v = 0; s.vy = 0; s.quiet = 26; s.inv = 100; return 'cop'; };
  const accelera = (s, max, frena) => { if (s.v < max) s.v = Math.min(max, s.v + .15); else if (s.v > max) s.v = Math.max(max, s.v - frena); };

  // ---------- Esquí: mantén per ajupir-te, deixa anar per saltar, i a l'aire mantén per fer la tombarella ----------
  const VOLTA = 42, terra = { k: 0, y: 0, p: 0 };
  function terreny(c, x, k) {                          // trams [x, llarg, y0, y1], corba suau
    while (k < c.trams.length - 1 && c.trams[k][0] + c.trams[k][1] <= x) k++; while (k > 0 && c.trams[k][0] > x) k--;
    const [x0, l, a, b] = c.trams[k], u = Math.max(0, Math.min(1, (x - x0) / l)); terra.k = k; terra.y = a + (b - a) * u * u * (3 - 2 * u); terra.p = (b - a) / l * 6 * u * (1 - u); return terra;
  }
  const esqui = {
    zoom: .8, temes: [
      { nom: 'Bosc nevat', text: 'Pedres i troncs amagats a la neu.', mes: ['pedres', 'pedres'] },
      { nom: 'Glacera', text: 'Plena d’esquerdes: agafa embranzida abans de saltar.', mes: ['esquerda', 'esquerda'] },
      { nom: 'Dia de trampolins', text: 'Tombarella neta, turbo. Mal aterrada, neu a la cara.', mes: ['trampoli', 'trampoli'] }],
    nous: [
      { nom: 'Neu de lluna', text: 'Peses poc: hi ha temps per a dues o tres tombarelles.', grav: .36, mes: ['trampoli'], hora: 2 },
      { nom: 'Muntanya russa', text: 'Amunt i avall sense parar. Ajup-te a les baixades.', mes: ['ones', 'ones', 'ones'] },
      { nom: 'Tempesta de neu', text: 'El vent t’empeny i costa veure què ve.', vent: .035, temps: 'neu', hora: 3 },
      { nom: 'Baixada de nit', text: 'Pedres i salts grossos sota els estels.', mes: ['pedres', 'trampoli', 'esquerda'], hora: 2 }],
    com: ['Mantén premut per baixar ajupit i deixa anar per saltar. A l’aire, mantén premut per fer una tombarella.', 'Mantén espai per baixar ajupit i deixa’l anar per saltar. A l’aire, mantén espai per fer una tombarella.'],
    genera(c, ent, r, tria) {
      c.trams = []; c.pedres = []; c.forats = []; let x = 0, y = 0;
      const tram = (l, d) => { c.trams.push([x, l, y, y + d]); x += l; y += d; };
      const T = {
        pedres(f) { const n = ent(2, 3), e = 400 - c.dur * 45, x0 = x; tram(n * e + 100, n * 100 + ent(0, 60)); for (let k = 0; k < n; k++) c.pedres.push([x0 + 260 + k * e + ent(-40, 40), f > .5 ? ent(34, 60) : 34]); },
        ones() { for (let k = ent(2, 3); k--;) { tram(ent(260, 340), ent(110, 160)); tram(ent(150, 200), -ent(25, 45)); } },
        esquerda(f) { tram(ent(380, 460), ent(100, 150)); const w = ent(120 + c.dur * 25, 160 + c.dur * 25 + 50 * f | 0); c.forats.push([x, w]); tram(w, 40); tram(ent(320, 400), 60); },
        trampoli() { tram(ent(400, 480), ent(150, 200)); tram(130, -55); y += ent(110, 170); tram(ent(520, 640), ent(200, 260)); },
      };
      tram(620, 90); while (x < 13800) T[tria(T)](x / 13800);
      tram(1100, 90); c.fi = x - 620; c.yFi = terreny(c, c.fi, 0).y;
    },
    neix(s) { s.gir = 0; s.carr = 0; s.y = -H + 1; },
    pas(c, s, prem, abans) {
      const cx = s.x + 13; let ev = null; const forat = x => { for (const f of c.forats) { if (f[0] > x) return null; if (x < f[0] + f[1]) return f; } return null; };
      if (s.terra) {
        const p = terreny(c, cx, s.ti).p; s.ti = terra.k;
        s.v += p * .3 + (prem ? .05 : 0) - s.v * s.v * (prem ? .0013 : .0022); if (s.v < 5.5) s.v += .14; if (c.tema.vent) s.v += c.tema.vent; s.v = Math.max(1, Math.min(15, s.v));
        if (prem) s.carr = Math.min(22, s.carr + 1);
        s.x += s.v; const vt = p * s.v;
        if (!prem && s.carr) { s.vy = vt - 6 - s.carr * .26; s.y += s.vy; s.terra = false; s.gir = s.carr = 0; ev = 'salt'; }
        else { const t = terreny(c, s.x + 13, s.ti), nou = s.y + vt + .5; s.ti = t.k; if (nou + H < t.y - 2 || forat(s.x + 13)) { s.y = nou; s.vy = vt + .5; s.terra = false; s.gir = 0; } else s.y = t.y - H; }
      } else {
        s.vy = Math.min(16, s.vy + (c.tema.grav || .5)); s.x += s.v; s.y += s.vy; if (prem) s.gir++;
        const t = terreny(c, s.x + 13, s.ti), f = forat(s.x + 13), y = t.y, fons = s.y + H - y; s.ti = t.k;
        if (f ? fons > 170 : fons > 70 && s.forat) { s.x = f ? f[0] + f[1] + 12 : s.x; s.y = terreny(c, s.x + 13, s.ti).y - H; s.v = s.vy = 0; s.terra = true; s.gir = s.carr = 0; s.quiet = 36; s.inv = 100; s.forat = 0; return 'cau'; }
        s.forat = f && fons > 0 ? 1 : 0;
        if (!f && fons >= 0) {
          const q = s.gir % VOLTA, n = Math.floor((s.gir + 10) / VOLTA); s.y = y - H; s.vy = 0; s.terra = true; s.gir = s.carr = 0;
          if (q > 10 && q < VOLTA - 10) return cop(s);
          if (n) { s.v = Math.min(15, s.v + 2.6 * n); ev = 'tomb'; }
        }
      }
      if (!s.inv) for (const [x, w] of c.pedres) { if (x > s.x + W) break; if (s.x < x + w && toca(s, x + 4, terreny(c, x + w / 2, s.ti).y - 24, w - 8, 60)) { s.y = terreny(c, s.x + 13, s.ti).y - H; s.terra = true; s.gir = s.carr = 0; return cop(s); } }
      if (s.x >= c.fi) { s.fi = true; ev = 'fi'; } return ev;
    },
    plans: [[], [0], [0, 8], [0, 20], [0, 20, 24, 62], [0, 34], [12, 30], [0, 20, 34, 72]], mira: [34, 52, 80],
  };

  // ---------- Fons del mar: mantén per pujar, deixa anar per baixar ----------
  const P = 140, lin = (a, x) => { const i = Math.max(0, Math.min(a.length - 2, Math.floor(x / P))), u = x / P - i; return a[i] + (a[i + 1] - a[i]) * u; };
  const mar = {
    zoom: .88, temes: [
      { nom: 'Camp de mines', text: 'Algunes pugen i baixen. No en toquis cap.', mines: 330 },
      { nom: 'Cova estreta', text: 'Si fregues les parets, et frenes.', estret: 22 },
      { nom: 'Ruta de les anelles', text: 'Cada anella és un cop de turbo.', anelles: 380 }],
    nous: [
      { nom: 'Banc de meduses', text: 'Totes pugen i baixen. Troba-hi el ritme.', mob: 1, mines: 420 },
      { nom: 'Corrent marí', text: 'El corrent t’arrossega: vas molt més de pressa.', corre: 7.4 },
      { nom: 'Aigua espessa', text: 'Tot respon més a poc a poc. Pensa-hi abans.', gruix: .62, hora: 1 },
      { nom: 'Tresor enfonsat', text: 'Moltes anelles i moltes mines, totes juntes.', anelles: 430, mines: 360, hora: 2 }],
    com: ['Mantén premut per pujar i deixa anar per baixar. Passa per les anelles.', 'Mantén espai per pujar i deixa’l anar per baixar. Passa per les anelles.'],
    genera(c, ent) {
      c.sostre = []; c.fons = []; c.mines = []; c.anelles = []; const N = 98, t = c.tema; let m = 0, d = 0; const mig = [];
      for (let k = 0; k < N; k++) { const h = 190 - Math.min(1, k / 70) * 48 - (k > 5 ? (t.estret || 0) + c.dur * 12 - 8 : 0); if (k > 4) { d = Math.max(-75, Math.min(75, d + ent(-50, 50))); if (m + d > 330 || m + d < -330) d = -d; m += d; } mig.push(m); c.sostre.push(m - h); c.fons.push(m + h); }
      c.fi = 12600; for (let x = 1100; x < c.fi - 300; x += ent((t.mines || 480) - c.dur * 40, (t.mines || 480) + 170 - c.dur * 60)) { const y = lin(mig, x), h = lin(c.fons, x) - y, q = ent(0, 2); if (q === 2 || t.mob) c.mines.push([x, y - h * .6, y + h * .6, ent(130, 200), ent(0, 199)]); else { const z = y + (q ? 1 : -1) * h * .5; c.mines.push([x, z, z, 100, 0]); } }
      for (let x = 850; x < c.fi - 400; x += ent(t.anelles || 640, (t.anelles || 640) + 200)) if (!c.mines.some(q => q[0] > x - 110 && q[0] < x + 110)) c.anelles.push([x, lin(mig, x) + ent(-70, 70)]);
      c.yFi = lin(c.fons, c.fi);
    },
    neix(s) { s.y = -20; s.terra = false; s.ani = -1; },
    pas(c, s, prem) {
      const max = c.tema.corre || 6; let ev = null; s.vy = Math.max(-6.5, Math.min(6.5, s.vy + (prem ? -.34 : .28) * (c.tema.gruix || 1))); accelera(s, max, .012); s.x += s.v; s.y += s.vy;
      const a = lin(c.sostre, s.x + 13), b = lin(c.fons, s.x + 13) - H; s.frega = false;
      if (s.y < a) { s.y = a; s.vy = 1; s.v = Math.max(2.4, s.v - .5); s.frega = true; } if (s.y > b) { s.y = b; s.vy = -1; s.v = Math.max(2.4, s.v - .5); s.frega = true; }
      for (let k = s.ani + 1; k < c.anelles.length && c.anelles[k][0] < s.x + W; k++) { const [x, y] = c.anelles[k]; if (s.x < x + 10) { if (s.y < y + 36 && s.y + H > y - 36) { s.v = Math.min(11, Math.max(max, s.v) + 2.8); s.ani = k; ev = 'anella'; } } else s.ani = k; }
      if (!s.inv) for (const [x, d, e, p, f] of c.mines) { if (x - 18 > s.x + W) break; if (x + 18 > s.x && toca(s, x - 15, ona(d, e, p, f, s.t) - 15, 30, 30)) return cop(s); }
      if (s.x >= c.fi) { s.fi = true; ev = 'fi'; } return ev;
    },
    plans: [[], [0], [0, 8], [0, 16], [8], [16], [8, 24], [0, 8, 16, 24]], mira: [22, 34, 54],
  };

  // ---------- Estació espacial: cada toc gira la gravetat ----------
  const ALT = 300;
  const espai = {
    zoom: .9, temes: [
      { nom: 'Estació trencada', text: 'Falten trossos de terra i de sostre.', forats: .8 },
      { nom: 'Pluja de meteorits', text: 'Creuen el passadís. Mira’ls abans de girar.', mets: .55 },
      { nom: 'Turbo gravetat', text: 'Gires de cop i corres més.', grav: 1.15, corre: 7.8 }],
    nous: [
      { nom: 'Gravetat fluixa', text: 'Triguaràs a arribar a l’altra banda. Gira amb temps.', grav: .5, corre: 6.4 },
      { nom: 'Autopista espacial', text: 'Turbos a banda i banda. A veure si els enganxes tots.', turbos: .35, hora: 1 },
      { nom: 'Ziga-zaga', text: 'Terra, sostre, terra, sostre. Sense descans.', ziga: 1, hora: 3 },
      { nom: 'Zona de runa', text: 'Forats i meteorits alhora.', forats: .6, mets: .35, hora: 2 }],
    com: ['Toca per girar la gravetat: corres pel terra o pel sostre.', 'Prem espai per girar la gravetat: corres pel terra o pel sostre.'],
    genera(c, ent, r) {
      const t = c.tema; c.perills = []; c.mets = []; c.impulsos = []; let x = 760, costat = 1; c.fi = 13300;
      while (x < c.fi - 500) {
        const f = x / c.fi, w = 30 * ent(2, 4 + (f > .5 ? 2 : 0)); c.perills.push([x, w, costat, r() < (t.forats || .35) ? 1 : 0]); x += w;
        const aire = ent(265 - c.dur * 20, 410 - c.dur * 30 - 80 * f | 0), q = r(); if (q < (t.mets || .08) + c.dur * .1) c.mets.push([x + aire / 2 - 14, -ALT + 50, -50, ent(110, 170), ent(0, 160)]); else if (q > (t.turbos || .68)) c.impulsos.push([x + 40, r() < .5 ? 1 : -1]);
        x += aire; if (r() < .85 || t.ziga) costat = -costat;
      }
      c.yFi = 0;
    },
    neix(s) { s.g = 1; s.y = -H; s.impuls = -1; },
    pas(c, s, prem, abans) {
      let ev = null; if (prem && !abans) s.net = 7;
      if (s.net) { if (s.terra) { s.g = -s.g; s.terra = false; s.net = 0; ev = 'gira'; } else s.net--; }
      accelera(s, c.tema.corre || 7, .02); s.x += s.v; s.vy = Math.max(-15, Math.min(15, s.vy + s.g * (c.tema.grav || .75))); s.y += s.vy;
      const cx = s.x + 13; let forat = null, punxa = false;
      for (const q of c.perills) { if (q[0] > s.x + W) break; if (q[2] !== s.g) continue; if (q[3] ? cx > q[0] && cx < q[0] + q[1] : s.x + W > q[0] + 6 && s.x < q[0] + q[1] - 6) { if (q[3]) forat = q; else punxa = true; } }
      const sota = s.g > 0 ? s.y + H : -ALT - s.y;               // quant ha passat de la superfície on cau
      if (forat && sota > 0) { s.terra = false; if (sota > 110) { s.x = forat[0] + forat[1] + 10; s.y = s.g > 0 ? -H : -ALT; s.v = s.vy = 0; s.terra = true; s.quiet = 58; s.inv = 100; return 'cau'; } }
      else if (sota >= 0) { s.y = s.g > 0 ? -H : -ALT; s.vy = 0; s.terra = true; } else s.terra = false;
      if (punxa && sota > -20 && !s.inv) { cop(s); s.quiet = 50; return 'cop'; }
      for (let k = s.impuls + 1; k < c.impulsos.length && c.impulsos[k][0] < s.x + W; k++) if (c.impulsos[k][1] === s.g && sota > -14 && s.x < c.impulsos[k][0] + 70) { s.impuls = k; s.v = Math.min(12, Math.max(s.v, 7) + 3.6); ev = 'impuls'; }
      if (!s.inv) for (const [x, d, b, p, f] of c.mets) { if (x > s.x + W) break; if (x + 28 > s.x && toca(s, x + 2, ona(d, b, p, f, s.t) - 13, 24, 26)) return cop(s); }
      if (s.x >= c.fi) { s.fi = true; ev = 'fi'; } return ev;
    },
    plans: [[], [0, 4], [8, 12], [16, 20], [24, 28], [0, 4, 24, 28]], mira: [26, 40, 62],
  };

  // ---------- Selva: mantén per agafar-te a la liana, deixa anar per volar ----------
  const AIGUA = 230;
  const selva = {
    zoom: .85, temes: [
      { nom: 'Gronxador', text: 'Deixa’t anar quan pugis i volaràs més lluny.' },
      { nom: 'Niu de vespes', text: 'Vespes entre liana i liana. Passa-hi per sobre o per sota.', vespes: .6 },
      { nom: 'Arbres llunyans', text: 'Les lianes són més separades. Agafa velocitat.', lluny: 60 }],
    nous: [
      { nom: 'Lianes juntes', text: 'N’hi ha moltes: salta de l’una a l’altra sense parar.', lluny: -45 },
      { nom: 'Pluja de fruita', text: 'Anelles pertot arreu: cada una és un cop de turbo.', fruita: .25, hora: 1 },
      { nom: 'Selva de nit', text: 'Vespes a les fosques. Ull viu.', vespes: .4, hora: 2 },
      { nom: 'Aire lleuger', text: 'Peses menys i voles més lluny.', grav: .38, lluny: 45, hora: 3 }],
    com: ['Mantén premut per agafar-te a la liana i deixa anar per volar fins a la següent.', 'Mantén espai per agafar-te a la liana i deixa’l anar per volar fins a la següent.'],
    genera(c, ent, r) {
      const t = c.tema; c.ganxos = []; c.vespes = []; c.anelles = []; c.vora = 340; let x = 440, y = -200;
      while (x < 14000) { c.ganxos.push([x, y]); const salt = ent(220, 300) + c.dur * 18 + (t.lluny || 0); if (c.ganxos.length > 3) { const q = r(); if (q < (t.vespes || .06) + c.dur * .13) c.vespes.push([x + salt / 2, y + 90, y + 290, ent(120, 190), ent(0, 180)]); else if (q > (t.fruita || .72)) c.anelles.push([x + salt / 2, y + ent(110, 190)]); } x += salt; y = Math.max(-270, Math.min(-130, y + ent(-60, 60))); }
      c.moll = x - 60; c.fi = x + 260; c.yFi = 60;
    },
    neix(s) { s.y = -H; s.liana = -1; s.llarg = 0; s.ani = -1; s.g0 = 0; },
    pas(c, s, prem, abans) {
      let ev = null; const G = c.ganxos;
      if (s.x + 13 < c.vora && s.terra) { accelera(s, 6, .03); s.x += s.v; s.y = -H; if (s.x + 13 >= c.vora) { s.terra = false; s.vy = -5; } return null; }
      while (s.g0 < G.length && G[s.g0][0] < s.x - 5) s.g0++;    // primera liana que encara no has passat
      if (prem && s.liana < 0 && !s.terra) {
        let m = 300 * 300, q = -1; for (let k = s.g0; k < G.length && k < s.g0 + 3; k++) { const a = G[k][0] - s.x - 13, b = G[k][1] - s.y - 6, d = a * a + b * b; if (d < m) { m = d; q = k; } }
        if (q >= 0) { s.liana = q; s.llarg = Math.max(80, Math.sqrt(m)); ev = 'liana'; }
      }
      if (!prem && s.liana >= 0) { s.liana = -1; s.vy -= 1.6; ev = 'salt'; }
      s.vy = Math.min(14, s.vy + (c.tema.grav || .48)); if (s.liana >= 0) { if (s.v > 0) s.v += .09; if (s.llarg > 150) s.llarg -= 2.5; } else if (s.v < 4) s.v += .1;
      s.v = Math.min(12, s.v); s.x += s.v; s.y += s.vy;
      if (s.liana >= 0) {
        const [hx, hy] = G[s.liana], a = s.x + 13 - hx, b = s.y + 6 - hy, d = Math.sqrt(a * a + b * b);
        if (d > s.llarg) { const nx = a / d, ny = b / d, vr = s.v * nx + s.vy * ny; s.x = hx + nx * s.llarg - 13; s.y = hy + ny * s.llarg - 6; if (vr > 0) { s.v -= vr * nx; s.vy -= vr * ny; } }
      }
      for (let k = s.ani + 1; k < c.anelles.length && c.anelles[k][0] < s.x + W + 20; k++) { const [x, y] = c.anelles[k]; if (s.x < x + 20) { if (s.y < y + 28 && s.y + H > y - 28) { s.v = Math.min(12, s.v + 2.5); s.vy = Math.min(s.vy, -3); s.ani = k; ev = 'anella'; } } else s.ani = k; }
      if (s.x > c.moll && s.y + H >= c.yFi) { s.y = c.yFi - H; s.vy = 0; s.terra = true; s.liana = -1; if (s.v < 6) s.v = 6; }
      if (!s.inv) for (const [x, d, b, p, f] of c.vespes) { if (x - 16 > s.x + W) break; if (x + 16 > s.x && toca(s, x - 13, ona(d, b, p, f, s.t) - 10, 26, 20)) { s.liana = -1; return cop(s); } }
      if (s.y > AIGUA && !s.terra) { let k = Math.min(s.g0, G.length - 1); if (k && G[k][0] > s.x + 160) k--; s.x = G[k][0] - 170; s.y = G[k][1] + 60; s.v = 5; s.vy = -3; s.liana = -1; s.g0 = Math.max(0, k - 1); s.quiet = 34; s.inv = 90; return 'cau'; }
      if (s.x >= c.fi) { s.fi = true; ev = 'fi'; } return ev;
    },
    plans: [[], [0], [0, 10], [0, 20], [0, 32], [10], [18], [6, 34]], mira: [36, 50, 76], nota: z => -z.y * .5 + z.v * 8,
  };
  return { esqui, selva, mar, espai, ona, terreny, lin, VOLTA, ALT, AIGUA };
})();
if (typeof module !== 'undefined') module.exports = MONS;
