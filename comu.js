// Comú a tots els jocs: sap si s'hi juga amb els dits o amb teclat, i prepara el mode sense internet.
const Aparell = (() => {
  const arrel = document.documentElement, avisa = [];
  let tactil = matchMedia('(pointer:coarse)').matches;
  const posa = v => { if (v === tactil) return; tactil = v; arrel.classList.toggle('tactil', v); avisa.forEach(f => f(v)); };
  arrel.classList.toggle('tactil', tactil);
  // Mana l'últim que facis servir: així una tauleta amb teclat o un portàtil tàctil també van bé.
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') posa(true); }, true);
  addEventListener('keydown', e => { if (e.isTrusted && e.code) posa(false); }, true);
  return { get tactil() { return tactil; }, enCanviar(f) { avisa.push(f); } };
})();
try {
  if (/^(localhost|127\.0\.0\.1|.*\.github\.io)$/.test(location.hostname) && navigator.serviceWorker) navigator.serviceWorker.register(new URL('sw.js', document.currentScript.src)).catch(() => {});
} catch (e) {}
