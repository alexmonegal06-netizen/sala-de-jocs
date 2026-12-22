// Tria llavors de casos bons. node misteri/genera.js <dificultat> <part> <parts> <quantes>  → escriu les llavors, una per línia
const M = require('./nucli.js'), { GENT, LLOCS } = require('./gent.js'), [dif, part, parts, quantes] = process.argv.slice(2).map(Number);
for (let k = part, n = 0; n < quantes; k += parts) if (M.crea(k, dif, GENT, LLOCS.length)) { console.log(k); n++; }
