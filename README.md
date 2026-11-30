# Room 137 · Ana Pérez Toledo

Web personal de Ana Pérez Toledo (Annie) y revista Room 137. Es una web estática: HTML, CSS y JavaScript, sin servidor ni base de datos. Se publica con GitHub Pages.

## Estructura

- `index.html` — portada: presentación, en qué me centro, proyectos, estantería de lecturas y lista de noticias.
- `noticia.html` — plantilla de cada noticia. Se abre como `noticia.html?id=<id de la noticia>`.
- `privacidad.html` — página de privacidad.
- `js/articulos.js` — **todas las noticias**. Es el único archivo que hay que tocar para publicar.
- `css/styles.css` — diseño.
- `images/` — foto y portadas. `audio/` — resúmenes en audio.

## Publicar una noticia nueva

1. Sube la imagen de portada a `images/`.
2. En `js/articulos.js`, copia un bloque `{ ... }` completo y pégalo al principio de la lista.
3. Cambia `id`, `fecha`, `categoria`, `tema`, `titulo`, `resumen`, `portada`, `textoAlternativo`, `etiquetaPortada`, `minutosLectura`, `enlaces` y `texto`.
4. En `texto`, usa `## ` para los subtítulos y `- ` para las listas. Si el texto de un enlace aparece en el artículo, se convierte en enlace automáticamente; si no, aparece en "Fuentes" al final.

Instrucciones para un asistente (Claude o ChatGPT): no cambies el diseño ni la estructura salvo que se pida; para noticias nuevas, edita solo `js/articulos.js` y añade la imagen en `images/`.
