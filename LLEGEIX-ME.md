# Sala de jocs

Una web amb Atrapa'm, ECO, Un sol botó i El talp. HTML i JavaScript sense dependències: es pot penjar a qualsevol servidor estàtic (GitHub Pages, per exemple).

- `index.html`: menú
- `comu.js`: detecta si s'hi juga amb els dits o amb teclat
- `atrapam/`, `eco/`, `boto/`, `talp/`: un joc per carpeta, amb el seu `test.js` (`node eco/test.js`)
- `atrapam/mons.js` i `atrapam/dibuixos.js`: els mons d'Atrapa'm (esquí, mar, espai, selva), física i dibuix; els terrats són a `nucli.js`. Si canvies física o circuits, puja `VERSIO`
- `atrapam/xarxa.js`: connexió amb la base de dades dels grups (Firebase); `atrapam/regles.json`, les seves regles d'accés
- `sw.js`, `manifest.webmanifest`: perquè s'instal·li al mòbil i funcioni sense internet
