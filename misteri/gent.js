// Els personatges. Cada tret es veu al retrat i pot deixar rastre a la sala del crim.
(function (arrel) {
  const p = (nom, dona, ofici, pell, cabell, pentinat, roba, extra, diu, mobil) => ({ nom, dona, ofici, pell, cabell, pentinat, roba, ...extra, diu, mobil });
  const GENT = [
    p('Remei', 1, 'cuinera', '#f0c29a', 'blanc', 'monyo', '#e85d4a', { ulleres: 1 }, ['Tinc l’olla al foc, afanyi’s.', 'I no he sopat, eh?', 'Això sí que ho sé segur.'], 'li havia robat la recepta de la família per vendre-la'),
    p('Òscar', 0, 'mag', '#d99a6c', 'negre', 'bigoti', '#6a4fc4', { barret: 1 }, ['Res per aquí, res per allà.', 'I sense trucs.', 'Paraula de mag.'], 'volia explicar a tothom com feia els trucs'),
    p('Berta', 1, 'pilot', '#c98254', 'roig', 'cua', '#2f8f83', { bufanda: 1 }, ['Curt i clar.', 'Fi de la transmissió.', 'Ho juro pel meu avió.'], 'li havia venut l’avió sense dir-l’hi'),
    p('Ferran', 0, 'poeta', '#f3cfae', 'ros', 'llarg', '#3b6fd1', { bufanda: 1 }, ['Quina nit més trista.', 'En faré un poema.', 'Ai, la lluna.'], 'havia cremat l’únic exemplar del seu llibre'),
    p('Dolors', 1, 'marquesa', '#f0c29a', 'ros', 'monyo', '#c2417c', { barret: 1 }, ['I no m’agrada repetir-me.', 'Quina vulgaritat, tot plegat.', 'Apunti-ho bé, jove.'], 'sabia que feia anys que estava arruïnada'),
    p('Amadou', 0, 'metge', '#8a5434', 'negre', 'curt', '#dfe7ee', { ulleres: 1 }, ['Ho dic com a metge.', 'Tinc bona memòria.', 'Amb total seguretat.'], 'havia descobert que el seu títol de metge era fals'),
    p('Júlia', 1, 'violinista', '#a86a42', 'negre', 'rissos', '#e2a11b', { bufanda: 1 }, ['Ho tinc al cap com una melodia.', 'Hi havia un silenci estrany.', 'No desafino mai.'], 'li havia canviat el violí bo per una còpia'),
    p('Pol', 0, 'jardiner', '#f3cfae', 'roig', 'barba', '#4c8f3a', { barret: 1 }, ['Jo soc més de plantes que de gent.', 'I ja està.', 'Duia les botes brutes, perdoni.'], 'volia asfaltar-li el jardí sencer'),
    p('Neus', 1, 'inventora', '#f0c29a', 'roig', 'rissos', '#7b8794', { ulleres: 1 }, ['Ho tinc cronometrat.', 'És pura lògica.', 'Dades, no opinions.'], 'havia patentat un invent seu com si fos propi'),
    p('Vicenç', 0, 'coronel', '#e3ab82', 'blanc', 'bigoti', '#56713a', { barret: 1 }, ['Sí, senyor!', 'A les ordres.', 'Un soldat no s’equivoca d’hora.'], 'sabia que no havia estat mai a cap batalla'),
    p('Samira', 1, 'periodista', '#c98254', 'negre', 'cua', '#d9532c', { ulleres: 1 }, ['I ho puc publicar.', 'No em citi, sisplau.', 'Les fonts són bones.'], 'l’havia fet fora del diari per dir la veritat'),
    p('Bru', 0, 'mariner', '#d99a6c', 'blanc', 'barba', '#24557a', { bufanda: 1 }, ['Per mil balenes!', 'He vist tempestes pitjors.', 'Tan cert com la marea.'], 'l’havia abandonat en una illa trenta anys enrere'),
  ];
  const l = (nom, titols, cel, terra, paret, sales) => ({ nom, titols, cel, terra, paret, sales: sales.map(([a, b, c, d]) => ({ nom: a, a: b, estri: c, to: d })) });
  // sales: nom, «era…», dibuix i color de paret
  const LLOCS = [
    l('la mansió', ['La mansió dels secrets', 'Sopar per a cinc', 'Tempesta a la mansió'], '#1d2447', '#3b2b3a', '#2b2038', [['Golfes', 'a les golfes', 'baguls', '#6d5a7d'], ['Dormitori', 'al dormitori', 'llit', '#4f6f94'], ['Biblioteca', 'a la biblioteca', 'llibres', '#3f7a63'], ['Saló', 'al saló', 'llar', '#a8514a'], ['Cuina', 'a la cuina', 'cuina', '#c08a3e'], ['Celler', 'al celler', 'botes', '#74564a']]),
    l('el teatre', ['L’última funció', 'Silenci a la platea', 'Drama entre bastidors'], '#301a3a', '#40242c', '#33182c', [['Llotja', 'a la llotja', 'butaques', '#8f3b52'], ['Camerino', 'al camerino', 'mirall', '#b5678a'], ['Taller', 'al taller', 'eines', '#5c7a86'], ['Escenari', 'a l’escenari', 'teló', '#b23a3f'], ['Taquilla', 'a la taquilla', 'taulell', '#c19343'], ['Fossat', 'al fossat', 'piano', '#4b5788']]),
    l('el vaixell', ['Creuer sense retorn', 'Boira a coberta', 'Mar endins'], '#12344d', '#0e2536', '#1c2f3f', [['Pont', 'al pont', 'timo', '#4a7f9c'], ['Coberta', 'a coberta', 'gandules', '#5e93b8'], ['Camarot', 'al camarot', 'llit', '#8a6b4f'], ['Menjador', 'al menjador', 'taulell', '#a35d4a'], ['Màquines', 'a la sala de màquines', 'maquina', '#6b7078'], ['Bodega', 'a la bodega', 'baguls', '#5d6a47']]),
    l('l’hotel de neu', ['Neu fins a la porta', 'L’hotel aïllat', 'Ningú no pot sortir'], '#274468', '#dfe9f2', '#33363f', [['Terrat', 'al terrat', 'telescopi', '#4e6a92'], ['Habitació', 'a l’habitació', 'llit', '#a1705a'], ['Sauna', 'a la sauna', 'estufa', '#b67b46'], ['Vestíbul', 'al vestíbul', 'taulell', '#7a5a86'], ['Bar', 'al bar', 'botes', '#3f8074'], ['Piscina', 'a la piscina', 'piscina', '#4aa3b5']]),
  ];
  const VICTIMES = ['el senyor Pujol', 'la senyora Bonet', 'el senyor Grau', 'la senyora Serra'];
  const API = { GENT, LLOCS, VICTIMES };
  if (typeof module !== 'undefined') module.exports = API; else arrel.Repartiment = API;
})(this);
