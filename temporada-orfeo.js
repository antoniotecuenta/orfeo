// Paquete de temporada: El descenso de Orfeo.
// Texto: Virgilio, Geórgicas, libro IV, trad. de Eugenio de Ochoa (dominio público).
// Transcripción tomada de Wikisource (CC BY-SA 4.0).
// Cada zona se abre al llegar a su número de palabras (u) dentro de la temporada.
window.ORFEO_TEMPORADA = {
  id: 'descenso-de-orfeo',
  titulo: 'El descenso de Orfeo',
  obra: 'Geórgicas, libro IV',
  autor: 'Virgilio',
  traductor: 'Eugenio de Ochoa',
  fuente: 'https://es.wikisource.org/wiki/Ge%C3%B3rgicas_(trad._Ochoa):_Libro_IV',
  entrada: 'Habla Proteo, el adivino del mar, al pastor Aristeo, que ha perdido sus abejas y quiere saber por qué.',
  cumbre: 7,
  // Arte en 16 bits: cada letra es un color de "pal" y cada punto es transparente
  pal: { k:'#07060b', d:'#1b1829', s:'#3b3552', S:'#6b6185', l:'#8f86ad', g:'#d9bf86', G:'#f3dfa6', w:'#ebe3d3', W:'#ffffff',
         r:'#e9573f', R:'#8f2a1e', b:'#1f3d63', B:'#4f86b8', c:'#9fd0ee', n:'#2f5a3a', N:'#5f9a52', h:'#e0b38a', H:'#b07e57',
         o:'#5a3a24', e:'#a9c3d6', E:'#dce9f2', p:'#4a3a6b' },
  heroe: 'orfeo',
  fondo: { n: 'El trono de Hades', s: 'trono' }, // lo que espera al final, siempre bajo la niebla
  sprites: {
    trono: [
      '..G..........G..',
      '..GG...GG...GG..',
      '..RGGGGRRGGGGR..',
      '..RRRRRRRRRRRR..',
      '..RkkkkkkkkkkR..',
      '..RkkkkkkkkkkR..',
      '..RkkrkkkkrkkR..',
      '..RkkkkkkkkkkR..',
      '.GRRRRRRRRRRRRG.',
      '.GSSSSSSSSSSSSG.',
      '.GS..........SG.',
      '..S..........S..',
      '.SSS........SSS.'],
    orfeo: [
      '.....oooooo.....',
      '....oooooooo....',
      '....oohhhhoo....',
      '....ohkhhkho....',
      '.....hhhhhh.....',
      '......hhhh......',
      '....wwwwwwww....',
      '...wwwwwwwwww.g.',
      '..hwwwwwwwwwwgGg',
      '..hwwwwwwwwwwg.g',
      '...wwwwwwwwwwgGg',
      '...wwwgggwwww.g.',
      '...wwwwwwwwww...',
      '....wwwwwwww....',
      '....hh....hh....',
      '...oo......oo...'],
    ribera: [
      '................',
      '..N.....N....N..',
      '.NN.N..NN.N.NN..',
      '.NnNN.NNnNN.NnN.',
      '..n.n..n.n...n..',
      '.....rrrr.......',
      '....rkrrrr......',
      '....rr...rr.....',
      '..........rr....',
      '...........r....',
      'bbBBbbbbBBbbbbBB',
      'bBccBBbbbbBBccbb',
      'bbbbbbbbbbbbbbbb',
      'bbbBbbbbbbbbBbbb'],
    puerta: [
      '....SSSSSSSS....',
      '..SSSssssssSSS..',
      '.SSsskkkkkkssSS.',
      '.Ssskkkkkkkkkss.',
      'SSskkkkkkkkkksSS',
      'Sskkkkkkkkkkkksl',
      'Sskkrkkkkkkrkksl',
      'SskkRkkkkkkRkksl',
      'Sskkkkkkkkkkkksl',
      'Sskkkkkkkkkkkksl',
      'SskkkkkkkkkkkksS',
      'SSkkkkkkkkkkkkSS',
      'SSsssssssssssSSS',
      'SSSSSSSSSSSSSSSS'],
    sombras: [
      '...eee.......ee.',
      '..eEEEe.....eEEe',
      '..eEkEke....eEkE',
      '..eEEEEe....eEEE',
      '..eEEEEe.....eEe',
      '..eEeEeE......e.',
      '...e.e.e........',
      '......eee.......',
      '.....eEEEe......',
      '.....eEkEke.....',
      '.....eEEEEe.....',
      '..N..eEEEEe..N..',
      '..N..eEeEeE..N..',
      '.NN...e.e.e.NN..',
      '.Nn.........nN..',
      'pppppppppppppppp'],
    cerbero: [
      '.kk....kk....kk.',
      'kSSk..kSSk..kSSk',
      'SrSSk.SrSSk.SrSS',
      'SSSSSkSSSSSkSSSS',
      '.wSS...wSS...wSS',
      '..SSSSSSSSSSSSS.',
      '..SSSlSSSSSlSSSS',
      '..SSSSSSSSSSSSSS',
      '...SSSSSSSSSSS.S',
      '...SSSSSSSSSSS..',
      '...SS.SS..SS.SS.',
      '...SS.SS..SS.SS.',
      '...kk.kk..kk.kk.'],
    escalera: [
      '............GG..',
      '...........GGGG.',
      '............GG..',
      '..........SSSSSS',
      '..........llllll',
      '.......SSSSSSSSS',
      '.......lllllllll',
      '....SSSSSSSSSSSS',
      '....llllllllllll',
      '.SSSSSSSSSSSSSSS',
      '.lllllllllllllll',
      'SSSSSSSSSSSSSSSS'],
    luz: [
      '.......GG.......',
      '..G....GG....G..',
      '...G...GG...G...',
      '....G..GG..G....',
      '.....GGWWGG.....',
      'GGGGGGWWWWGGGGGG',
      '.....GGWWGG.....',
      '....G..ww..G....',
      '...G..wwww..G...',
      '..G..hwwwwh..G..',
      '.....wwwwww.....',
      '......h..h......',
      '.....oo..oo.....'],
    euridice: [
      '.....GGGGGG.....',
      '....GGGGGGGG....',
      '...GGGhhhhGGG...',
      '...GGhkhhkhGG...',
      '...GGGhhhhGGG...',
      '...GG..hh..GG...',
      '...G.WWWWWW.G...',
      '....WWWWWWWW....',
      '...hWWWWWWWWh...',
      '....WWWWWWWW....',
      '....WWWgWWWW....',
      '...WWWWWWWWWW...',
      '...WWWWWWWWWW...',
      '..WWWWWWWWWWWW..',
      '..WWWWWWWWWWWW..',
      '..GGGGGGGGGGGG..'],
    pena: [
      '.......SS.......',
      '......SSlS......',
      '.....SSSllS.....',
      '....SSsSSSlS....',
      '...SSssSSSSSS...',
      '..SSsssSBSSSSS..',
      '.SSSssSBBSSSSSS.',
      '.SSssSSBBBSSSSS.',
      'SSSSSSSBBBSSSSSS',
      'bbbbbbBBcBBbbbbb',
      'bBBbbbbBBbbbbBBb',
      'bbbbbbbbbbbbbbbb'],
    hebro: [
      '.....g....g.....',
      '.....gG..Gg.....',
      '......g..g......',
      '......gggg......',
      '......g.wg......',
      '......gggg......',
      '.....oooooo.....',
      '....oohhhhoo....',
      '....ohkhhkho....',
      'bbBBbhhhhhhbbbBB',
      'bBccbbBBBBbbccbb',
      'bbbbbbbbbbbbbbbb',
      'bbbBbbbbbbbbBbbb']
  }, // la zona hacia la que se camina: la luz crece a medida que te acercas
  zonas: [
    { n: 'La ribera', s: 'ribera', u: 300, t: [
      'Un poderoso numen ejerce contra ti sus iras; expiando estás un gran delito; el desventurado Orfeo te suscita, con anuencia de los hados, estos trabajos, aun no tan graves como mereces, y venga cruelmente en ti el rapto de su esposa. Cuando la desdichada virgen condenada a morir huía de ti precipitadamente por las márgenes de los ríos, no vio entre la alta hierba, a sus pies, la hidra horrible que guardaba aquellas riberas. Los coros fraternales de las Dríadas llenaron con sus clamores las cumbres de los montes, lloraron las sierras Rodopeas, el alto Pangeo, la marcial tierra de Reso, los Getas, el Hebro y la ateniense Oritia.'
    ]},
    { n: 'Las bocas de Dite', s: 'puerta', u: 800, t: [
      'Él, consolando con la cítara su amorosa pena, a ti, solo a ti, dulce esposa, cantaba en la solitaria playa al rayar el día, al caer la noche; así llegó hasta las gargantas del Ténaro y las profundas bocas de Dite, y penetró hasta los negros y pavorosos bosques donde están los manes y el tremendo rey, y aquellos corazones que no saben ablandarse con humanos ruegos.'
    ]},
    { n: 'El Cocito', s: 'sombras', u: 1500, t: [
      'Atraídas por sus cantos, iban saliendo de los abismos del Erebo las tenues sombras y los fantasmas de los muertos, tan numerosas como las aves que a bandadas se acogen entre las hojas de los árboles cuando la estrella de la tarde o la lluvia invernal las ahuyenta de los montes; madres, esposos, cuerpos exánimes de magnánimos héroes; niños, doncellas, mancebos arrojados en la hoguera funeral a la vista de sus padres, acudían así por entre el negro cieno y los disformes cañaverales del Cocito, retenidos y cercados por los nueve ramales en que se estancan las densas aguas de la odiosa laguna Estigia.'
    ]},
    { n: 'El trifauce Cerbero', s: 'cerbero', u: 2400, t: [
      'Pasmáronse hasta el mismo averno y los hondos abismos del Leteo y las Euménides, crinadas de cerúleas serpientes; cesó en sus ladridos el trifauce Cerbero y se paró en el aire la rueda de Ixión.'
    ]},
    { n: 'El camino de vuelta', s: 'escalera', u: 3500, t: [
      'Ya se volvía Orfeo, esquivados estos peligros, y ya su recobrada Eurídice se encaminaba con él a las terrenas auras, siguiendo sus pisadas (pues con esta condición se la había devuelto Proserpina), cuando se apoderó del incauto amante un súbito frenesí, muy perdonable en verdad si supieran perdonar los espíritus infernales.'
    ]},
    { n: 'Los límites de la luz', s: 'luz', u: 4800, t: [
      'Parose ya casi en los mismos límites de la tierra, y olvidado, ¡ay!, del pacto y vencido del amor, miró a su Eurídice; con esto fueron perdidos todos sus afanes y quedaron rotos los tratos del cruel tirano. Tres veces retumbaron con fragor los lagos del averno.'
    ]},
    { n: 'Eurídice', s: 'euridice', u: 6300, t: [
      'Y ella: “¿Qué delirio, Orfeo mío —exclamó—; qué delirio me ha perdido, infeliz, y te ha perdido a ti? Ya por segunda vez me arrastran al abismo los crueles hados; ya el sueño de la muerte cubre mis llorosos ojos. ¡Adiós, adiós!, las profundas tinieblas que me rodean me arrastran consigo, mientras que, ya no tuya, ¡ay!, tiendo en vano hacia ti las débiles palmas.”',
      'Dijo, y de pronto, cual leve humo impulsado por las auras, se desvaneció ante los ojos de su amante, que en vano pugnaba por asir la sombra fugitiva y decirle mil y mil cosas; no la volvió más a ver, ni el barquero del Orco consintió que otra vez pasase el mancebo la opuesta laguna.'
    ]},
    { n: 'El Estrimón', s: 'pena', u: 8000, t: [
      '¿Qué hacer? ¿Adónde ir habiéndole sido por dos veces arrebatada su consorte? ¿Con qué llanto podría conmover a los dioses infernales, con qué palabras a los númenes celestes? En tanto Eurídice, yerta ya, iba bogando en la barca infernal por la laguna Estigia. Es fama que siete meses enteros pasó él llorando bajo una altísima peña a la margen del solitario Estrimón, y repitiendo sus desventuras en aquellas heladas cavernas, amansando a los tigres y arrastrando tras sí las selvas con sus cantos.',
      'No de otra suerte, la doliente Filomela lamenta entre las ramas de un álamo sus perdidos hijuelos, que, puesto en acecho, le robó del nido, implumes todavía, el despiadado labrador; llora ella toda la noche, y desde la rama en que se posa, repite sus lastimeros trinos, llenando los vecinos bosques con sus desoladas quejas.'
    ]},
    { n: 'El Hebro', s: 'hebro', u: 10000, t: [
      'Así el mísero Orfeo: no hay ya amor, no hay ya himeneo que cautive su corazón; solo con su dolor recorría las heladas regiones hiperbóreas, el nevado Tanais y los campos del Rifeo, siempre cubiertos de escarchas, lamentando su arrebatada Eurídice y los vanos dones de Dite.',
      'Menospreciadas de él, por efecto de aquel tan grande amor, las mujeres de los Cicones despedazaron al mancebo en medio de los sacrificios de los dioses y de las nocturnas orgías de Baco y esparcieron sus miembros por los campos, y aun cuando ya el Hebro eagrio arrastraba entre sus ondas su cabeza, arrancada del alabastrino cuello, todavía su voz, todavía su helada lengua iba clamando con desfallecido aliento: ¡Oh Eurídice, oh mísera Eurídice!, y ¡Eurídice, Eurídice! repetían en toda su extensión las márgenes del río.'
    ]}
  ]
};
