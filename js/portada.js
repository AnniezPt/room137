// Portada: estantería de lecturas, filtros por tema y buscador de noticias.
(function () {
  const { ICONOS, escapar, fechaLarga, enlaceNoticia, enlaceTema, pie } = window.Room;
  const articulos = window.ARTICULOS || [];

  const estante = document.getElementById('estante');
  const lista = document.getElementById('lista-noticias');
  const contador = document.getElementById('contador');
  const buscador = document.getElementById('buscador');
  const botones = [...document.querySelectorAll('#categorias button')];

  const params = new URLSearchParams(location.search);
  let tema = params.get('tema') || '';
  let busqueda = '';

  function normalizar(t) {
    return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function pintarEstante() {
    const visibles = articulos.filter(a => !tema || a.tema === tema);
    estante.innerHTML = visibles.map(a => `
      <a class="book-card" href="${enlaceNoticia(a)}">
        <span class="book-cover"><img src="${escapar(a.portada)}" alt="" loading="lazy"></span>
        <span class="book-category">${escapar(a.categoria)}</span>
        <strong>${escapar(a.titulo)}</strong>
        <span class="book-read">Leer artículo ↗</span>
      </a>`).join('');
    estante.scrollLeft = 0;
  }

  function meta(a) {
    return `${fechaLarga(a.fecha)} · ${a.minutosLectura} min de lectura`;
  }

  function pintarNoticias() {
    const q = normalizar(busqueda.trim());
    const visibles = articulos.filter(a =>
      (!tema || a.tema === tema) &&
      (!q || normalizar(a.titulo + ' ' + a.resumen + ' ' + a.categoria).includes(q)));
    contador.textContent = visibles.length;

    if (!visibles.length) {
      lista.innerHTML = '<p class="empty">No hay noticias que coincidan con la búsqueda.</p>';
      return;
    }
    const [primera, ...resto] = visibles;
    lista.innerHTML = `
      <article class="leadstory">
        <a class="leadimage" href="${enlaceNoticia(primera)}" aria-label="Leer ${escapar(primera.titulo)}">
          <img src="${escapar(primera.portada)}" alt="${escapar(primera.textoAlternativo)}" width="1536" height="1024">
          <span class="imagecaption">${escapar(primera.etiquetaPortada)}</span>
        </a>
        <div class="leadcopy">
          <div class="tags"><a href="${enlaceTema(primera.tema)}">${escapar(primera.categoria)}</a></div>
          <h2><a href="${enlaceNoticia(primera)}">${escapar(primera.titulo)}</a></h2>
          <p>${escapar(primera.resumen)}</p>
          <div class="storymeta"><time datetime="${primera.fecha}">${fechaLarga(primera.fecha)}</time><span>${ICONOS.reloj}${primera.minutosLectura} min</span></div>
          <a class="readlink" href="${enlaceNoticia(primera)}">Leer artículo ${ICONOS.flechaDerecha}</a>
        </div>
      </article>
      <section class="storylist" aria-label="Más noticias">
        ${resto.map(a => `
          <article>
            <a class="storythumb" href="${enlaceNoticia(a)}" aria-label="Leer ${escapar(a.titulo)}">
              <img src="${escapar(a.portada)}" alt="${escapar(a.textoAlternativo)}" width="1536" height="1024" loading="lazy">
              <span class="thumbcaption">${escapar(a.etiquetaPortada)}</span>
            </a>
            <div>
              <a class="category" href="${enlaceTema(a.tema)}">${escapar(a.categoria)}</a>
              <h2><a href="${enlaceNoticia(a)}">${escapar(a.titulo)}</a></h2>
              <p>${escapar(a.resumen)}</p>
              <small>${meta(a)}</small>
              <a class="readlink" href="${enlaceNoticia(a)}">Leer artículo ${ICONOS.flechaDerecha}</a>
            </div>
          </article>`).join('')}
      </section>`;
  }

  function elegirTema(nuevo) {
    tema = nuevo;
    botones.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tema === tema)));
    pintarEstante();
    pintarNoticias();
  }

  botones.forEach(b => b.addEventListener('click', () => elegirTema(b.dataset.tema)));
  buscador.addEventListener('input', () => { busqueda = buscador.value; pintarNoticias(); });
  document.getElementById('estante-atras').addEventListener('click', () => estante.scrollBy({ left: -estante.clientWidth * 0.8, behavior: 'smooth' }));
  document.getElementById('estante-adelante').addEventListener('click', () => estante.scrollBy({ left: estante.clientWidth * 0.8, behavior: 'smooth' }));
  document.getElementById('pie').innerHTML = pie();

  elegirTema(botones.some(b => b.dataset.tema === tema) ? tema : '');
})();
