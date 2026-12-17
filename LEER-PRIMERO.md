# Orfeo · No mires atrás

Escribe sin releer. Cada fragmento que cierras con `.`, `,`, `?`, `!` o `…` (o cada 15 palabras seguidas sin puntuación) desaparece de la pantalla y queda sellado hasta que termine el tiempo de la sesión. Enter empieza un párrafo nuevo.

Web: https://antoniotecuenta.github.io/orfeo/

## Cómo funciona

- Eliges la duración (5 a 60 minutos, u otra) y escribes. Solo ves el fragmento que estás escribiendo. El texto de ayuda aparece solo al empezar.
- Si sales (botón «Salir» o cierras la app), el reloj sigue corriendo y puedes volver a entrar a escribir mientras quede tiempo. Al acabar el reloj, la sesión se abre.
- «Darla por terminada» cierra la sesión antes; lo escrito sigue sellado hasta que acabe el reloj.
- Al acabar el tiempo se abre: puedes leer, ponerle título, copiar, bajar un `.txt` o borrar.
- Abreviaturas como «Sr.», «Dr.» o «etc.» no cortan la oración.

## Temporadas

La pantalla de inicio es el juego: un mapa en 16 bits con niebla y el botón para escribir. Las palabras de las sesiones que cierras despejan zonas, y Orfeo camina hasta donde llegaste. Cada zona abre un canto de una obra clásica, contado como diálogo frase por frase. Los cantos se escuchan solo al terminar de escribir, nunca durante la sesión. La primera temporada es *El descenso de Orfeo* (Virgilio, *Geórgicas* IV, trad. de Eugenio de Ochoa, dominio público): 9 zonas hasta la meta que elijas.

- Cada temporada es un archivo (`temporada-orfeo.js`) con el texto, los nombres de las zonas y las palabras que abre cada una.
- En el mapa anotas tus ofrendas, es decir, lo que te das al abrir cada zona.
- Al empezar una temporada eliges la meta (un cuento de 2.000, una novela de 50.000 u otra cifra). La primera zona llega pronto (3 % de la meta, entre 100 y 500 palabras) y desde ahí cada zona pide más que la anterior, en progresión geométrica hasta la meta. Si cambias la meta a mitad de camino, las zonas ya abiertas siguen abiertas.
- Cada canto termina con una nota que explica lo que pasó, y cada zona desbloquea fichas en el Códice (personajes, lugares y mitos).
- Al completar temporadas subes de rango: copista, escriba, cronista y autor.

## Mundos

Cada mundo es un archivo: `temporada-orfeo.js`, `mundo-tiffany.js`, `mundo-pascual.js`, `mundo-ventisca.js` (cuentos) y `mundo-odisea.js`, `mundo-dracula.js`, `mundo-carl.js`, `mundo-piedra-lunar.js` (novelas). Cada uno tiene su mapa, sus sprites, sus notas y su Códice, y guarda su propio progreso.

Los mundos de novela no traen el texto: el libro es un ePub que compraste. Lo cargas desde el selector de Mundos; se lee en tu dispositivo y se guarda ahí (IndexedDB). No se sube a GitHub ni a la nube. Si el ePub es de otra edición, el libro se reparte entre las zonas por extensión.

## Nube

Usa el mismo proyecto de Supabase que Bestiario, con la tabla `orfeo` (ver `schema.sql`) y el mismo login con GitHub. La dirección `https://antoniotecuenta.github.io/orfeo/` tiene que estar en **Authentication → URL Configuration → Redirect URLs**.

Con dos dispositivos, las sesiones se mezclan una por una: gana la versión modificada más recientemente de cada sesión.

## Para hacer cambios

Edita `index.html` y súbelo de nuevo. Si el celular no ve la versión nueva, sube el número en `sw.js` (`orfeo-v1` → `orfeo-v2`).
