// El so: baixa el fragment oficial, l'iguala de volum i en fa sonar trossos.
const So = (() => {
  let ac, gan, vol, mida, fx, font = null, buf = null, inici = 0, fiT = null, dur = 0;
  const cau = new Map();
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}   // iPhone: que soni encara que estigui en silenci
  function obre() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      gan = ac.createGain(); vol = ac.createGain(); mida = ac.createAnalyser(); mida.fftSize = 256; mida.smoothingTimeConstant = .7;
      gan.connect(vol); vol.connect(mida); mida.connect(ac.destination);
      fx = ac.createGain(); fx.gain.value = .22; fx.connect(ac.destination);
    }
    if (ac.state !== 'running') ac.resume();
    return ac;
  }
  const baixa = async u => { const r = await fetch(u, { mode: 'cors' }); if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); };
  // Si l'enllaç d'un fragment ha caducat, en demana un de nou a Apple.
  const nou = async id => { const r = await (await fetch(`https://itunes.apple.com/lookup?id=${id}&country=ES`)).json(); const u = r.results && r.results[0] && r.results[0].previewUrl; if (!u) throw new Error('sense fragment'); return u; };
  function carrega(c) {
    if (!cau.has(c.id)) {
      const p = (async () => {
        let d; try { d = await baixa(c.u); } catch (e) { d = await baixa(await nou(c.id)); }
        const b = await new Promise((ok, ko) => obre().decodeAudioData(d, ok, ko));
        let s = 0, n = 0; const x = b.getChannelData(0); for (let i = 0; i < x.length; i += 97) { s += x[i] * x[i]; n++; }
        return { b, g: Math.min(3, .17 / (Math.sqrt(s / n) || .17)) };
      })();
      p.catch(() => cau.delete(c.id)); cau.set(c.id, p);
      while (cau.size > 3) cau.delete(cau.keys().next().value);
    }
    return cau.get(c.id);
  }
  function atura() { clearTimeout(fiT); if (font) { try { font.stop(); } catch (e) {} font.disconnect(); font = null; } }
  function engega(de, d, enFi) {
    obre(); atura(); font = ac.createBufferSource(); font.buffer = buf; font.connect(gan); const n = ac.currentTime, meu = font;
    vol.gain.cancelScheduledValues(n); vol.gain.setValueAtTime(0, n); vol.gain.linearRampToValueAtTime(1, n + .08);
    dur = d; inici = n;
    if (d) { vol.gain.setValueAtTime(1, n + d - .15); vol.gain.linearRampToValueAtTime(0, n + d); font.start(n, Math.min(de, Math.max(0, buf.duration - d)), d); font.onended = () => { if (font === meu) { font = null; if (enFi) enFi(); } }; }
    else { font.loop = true; font.start(n, de); }
  }
  return {
    obre, carrega, atura,
    async posa(c) { const x = await carrega(c); atura(); buf = x.b; gan.gain.value = x.g; },
    tros: ([de, d], enFi) => engega(de, d, enFi),
    sencera: () => engega(0, 0),
    get temps() { return ac ? ac.currentTime - inici : 0; }, get part() { return font && dur ? Math.min(1, (ac.currentTime - inici) / dur) : 1; }, get sona() { return !!font; },
    bandes(n) { if (!font) return Array(n).fill(0); const d = new Uint8Array(mida.frequencyBinCount); mida.getByteFrequencyData(d); return [...Array(n)].map((_, i) => { const a = Math.floor(Math.pow(i / n, 1.7) * 70), b = Math.max(a + 1, Math.floor(Math.pow((i + 1) / n, 1.7) * 70)); let m = 0; for (let j = a; j < b; j++) m = Math.max(m, d[j]); return m / 255; }); },
    efecte(q) { if (!ac) return; const L = { be: [660, 880, 1320], mal: [200, 150], pica: [880, 880], tic: [1200] }[q]; L.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), a = ac.currentTime + i * .08; o.type = q === 'mal' ? 'sawtooth' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(1, a + .01); g.gain.exponentialRampToValueAtTime(.001, a + .2); o.connect(g).connect(fx); o.start(a); o.stop(a + .22); }); },
    pausa(v) { if (ac) v ? ac.suspend() : ac.resume(); },
  };
})();
