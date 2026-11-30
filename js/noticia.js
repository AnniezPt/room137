// Página de una noticia: lee el id de la dirección y pinta el artículo.
(function () {
  const { ICONOS, escapar, fechaLarga, enlaceTema, pie } = window.Room;
  const main = document.getElementById('main');
  const id = new URLSearchParams(location.search).get('id');
  const a = (window.ARTICULOS || []).find(x => x.id === id);

  if (!a) {
    document.title = 'Noticia no encontrada | Room 137';
    main.innerHTML = `<div class="pagebody"><h1>No encontramos esta noticia.</h1>
      <p><a class="readlink" href="index.html#noticias">Ver todas las noticias ${ICONOS.flechaDerecha}</a></p></div>${pie()}`;
    return;
  }

  document.title = a.titulo + ' | Room 137';
  const meta = document.createElement('meta');
  meta.name = 'description'; meta.content = a.resumen;
  document.head.appendChild(meta);

  function idTitulo(t) {
    return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  // Convierte en enlace la primera aparición del texto de cada fuente.
  const usados = new Set();
  function conEnlaces(textoSeguro) {
    let html = textoSeguro;
    (a.enlaces || []).forEach((l, i) => {
      if (usados.has(i)) return;
      const etiqueta = escapar(l.texto);
      const enlace = `<a class="inline-source" href="${escapar(l.url)}" target="_blank" rel="noopener noreferrer">${etiqueta}</a>`;
      const conCorchetes = '[' + etiqueta + ']';
      if (html.includes(conCorchetes)) { html = html.replace(conCorchetes, enlace); usados.add(i); }
      else if (html.includes(etiqueta)) { html = html.replace(etiqueta, enlace); usados.add(i); }
    });
    return html;
  }

  // Formato sencillo: "## " subtítulo, "- " o "• " elementos de lista, líneas en blanco separan párrafos.
  function cuerpo(texto) {
    const bloques = texto.replace(/\r/g, '').split(/\n{2,}/);
    return bloques.map(b => {
      const t = b.trim();
      if (!t) return '';
      if (t.startsWith('## ')) {
        const titulo = t.slice(3).trim();
        return `<h2 id="${idTitulo(titulo)}">${conEnlaces(escapar(titulo))}</h2>`;
      }
      const lineas = t.split('\n');
      if (lineas.every(l => /^\s*[-•]\s+/.test(l))) {
        return '<ul>' + lineas.map(l => `<li>${conEnlaces(escapar(l.replace(/^\s*[-•]\s+/, '')))}</li>`).join('') + '</ul>';
      }
      return `<p>${conEnlaces(escapar(t))}</p>`;
    }).join('');
  }

  const textoHtml = cuerpo(a.texto || '');
  const pendientes = (a.enlaces || []).filter((_, i) => !usados.has(i));

  const audio = a.audio ? `
    <section class="articleaudio" aria-labelledby="audio-summary-title">
      <div class="articleaudio-heading">
        <div><span class="eyebrow">AUDIO</span><h2 id="audio-summary-title">Escuchar el resumen</h2><p>${escapar(a.audio.duracion)}</p></div>
        ${ICONOS.auriculares}
      </div>
      <audio controls preload="metadata" src="${escapar(a.audio.archivo)}" aria-label="Resumen en audio de la noticia"></audio>
      ${a.audio.transcripcion ? `<details><summary>Leer la transcripción</summary><p>${escapar(a.audio.transcripcion)}</p></details>` : ''}
    </section>` : '';

  main.innerHTML = `
    <nav aria-label="Migas de pan" class="crumbs">
      <ol>
        <li><a href="index.html">Inicio</a></li>
        <li aria-hidden="true">${ICONOS.separador}</li>
        <li><a href="${enlaceTema(a.tema)}">${escapar(a.categoria)}</a></li>
        <li aria-hidden="true">${ICONOS.separador}</li>
        <li><span aria-current="page">${escapar(a.titulo)}</span></li>
      </ol>
    </nav>
    <article>
      <header class="articlehead">
        <div class="tags"><a href="${enlaceTema(a.tema)}">${escapar(a.categoria)}</a></div>
        <h1>${escapar(a.titulo)}</h1>
        <p class="dek">${escapar(a.resumen)}</p>
        <div class="articlemeta"><div class="storymeta">
          <time datetime="${a.fecha}">${fechaLarga(a.fecha)}</time>
          <span class="readingmeta">${ICONOS.reloj} ${a.minutosLectura} min de lectura aprox.</span>
        </div></div>
      </header>
      <figure class="articlecover">
        <div class="articlecovermedia">
          <img src="${escapar(a.portada)}" alt="${escapar(a.textoAlternativo)}" width="1536" height="1024">
          <span class="imagecaption">${escapar(a.etiquetaPortada)}</span>
        </div>
      </figure>
      ${audio}
      <div class="articlebody">
        <section id="noticia" class="prose">${textoHtml}</section>
        ${pendientes.length ? `<section class="sources"><h2>Fuentes</h2>${pendientes.map(l =>
          `<a href="${escapar(l.url)}" target="_blank" rel="noopener noreferrer">${escapar(l.texto)} ${ICONOS.flechaArribaDerecha}</a>`).join('')}</section>` : ''}
      </div>
    </article>
    ${pie()}`;
})();
