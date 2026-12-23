# Sala de jocs

Una web amb A les fosques, Endevina la cançó, Rueda la letra, Atrapa'm, ECO, La foto final, Tu poses les normes, Un sol botó i El talp. HTML i JavaScript sense dependències: es pot penjar a qualsevol servidor estàtic (GitHub Pages, per exemple).

- `index.html`: menú
- `comu.js`: detecta si s'hi juga amb els dits o amb teclat
- `atrapam/`, `eco/`, `foto/`, `normes/`, `fosques/`, `canco/`, `rueda/`, `misteri/` (el d'abans d'A les fosques, ja no surt al menú), `boto/`, `talp/`: un joc per carpeta, amb el seu `test.js` (`node foto/test.js`), menys ECO i Un sol botó
- `atrapam/mons.js` i `atrapam/dibuixos.js`: els mons d'Atrapa'm (esquí, mar, espai, selva), física i dibuix; els terrats són a `nucli.js`. Si canvies física o circuits, puja `VERSIO`
- `atrapam/xarxa.js`: connexió amb la base de dades dels grups (Firebase); `atrapam/regles.json`, les seves regles d'accés
- `foto/nivells.js`: els nivells de La foto final, creats amb `node foto/genera.js`. La foto del dia es fabrica al moment a partir de la data: si canvies `foto/nucli.js`, canvia
- `normes/nucli.js`: la cursa i la llista de normes. `node normes/test.js [part] [de]` les prova juntes
- `misteri/nucli.js`: crea casos amb una única solució. Les llavors bones són a `misteri/bons.js` (fetes amb `genera.js`): si canvies `nucli.js` o `gent.js`, s'han de tornar a triar
- `sw.js`, `manifest.webmanifest`: perquè s'instal·li al mòbil i funcioni sense internet

## ECO i Un sol botó

`eco/index.html` i `boto/index.html` són fitxers generats: el codi font i les proves són al repositori privat `jocs-portals`. Per actualitzar-los, `npm run munta` allà i copiar-hi `sortida/<joc>/web/sala/index.html`.

## Endevina la cançó

Funciona com La Pista de Pasapalabra: cinc pistes per cançó, que valen 5, 4, 3, 2 i 1 segons. La música no és a la web: són els fragments oficials de 30 segons d'Apple Music, i per això el joc necessita internet. Per afegir una cançó, posa una línia a `canco/cancons.js` (a dalt hi diu com) i passa `node canco/test.js`.
