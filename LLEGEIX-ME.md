# Sala de jocs

Una web amb A les fosques, Rueda la letra, Atrapa'm, ECO, La foto final, Tu poses les normes, Un sol botó i El talp. HTML i JavaScript sense dependències: es pot penjar a qualsevol servidor estàtic (GitHub Pages, per exemple).

- `index.html`: menú
- `comu.js`: detecta si s'hi juga amb els dits o amb teclat
- `atrapam/`, `eco/`, `foto/`, `normes/`, `fosques/`, `rueda/`, `misteri/` (el d'abans d'A les fosques, ja no surt al menú), `boto/`, `talp/`: un joc per carpeta, amb el seu `test.js` (`node eco/test.js`)
- `atrapam/mons.js` i `atrapam/dibuixos.js`: els mons d'Atrapa'm (esquí, mar, espai, selva), física i dibuix; els terrats són a `nucli.js`. Si canvies física o circuits, puja `VERSIO`
- `atrapam/xarxa.js`: connexió amb la base de dades dels grups (Firebase); `atrapam/regles.json`, les seves regles d'accés
- `foto/nivells.js`: els nivells de La foto final, creats amb `node foto/genera.js`. La foto del dia es fabrica al moment a partir de la data: si canvies `foto/nucli.js`, canvia
- `normes/nucli.js`: la cursa i la llista de normes. `node normes/test.js [part] [de]` les prova juntes
- `misteri/nucli.js`: crea casos amb una única solució. Les llavors bones són a `misteri/bons.js` (fetes amb `genera.js`): si canvies `nucli.js` o `gent.js`, s'han de tornar a triar
- `sw.js`, `manifest.webmanifest`: perquè s'instal·li al mòbil i funcioni sense internet
