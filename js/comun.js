// Utilidades compartidas por todas las páginas de Room 137.
(function () {
  const ICONOS = {
    flechaArribaDerecha: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    flechaDerecha: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    reloj: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/></svg>',
    lupa: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>',
    auriculares: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
    separador: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>'
  };

  const PLIEGO_CLARO = 'https://anniezpt.github.io/pliego-claro-web/';

  function escapar(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function fechaLarga(iso) {
    return new Date(iso + 'T12:00:00Z').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }

  function enlaceNoticia(a) { return 'noticia.html?id=' + encodeURIComponent(a.id); }
  function enlaceTema(tema) { return 'index.html?tema=' + encodeURIComponent(tema) + '#noticias'; }

  function pie() {
    return `<footer>
      <a href="index.html" class="footerbrand">Room 137<span>Licitaciones · Noticias</span></a>
      <div>
        <a href="${enlaceTema('licitaciones-publicas')}">Licitaciones</a>
        <a href="index.html#noticias">Noticias</a>
        <a href="${PLIEGO_CLARO}">Pliego Claro ${ICONOS.flechaArribaDerecha}</a>
        <a href="privacidad.html">Privacidad</a>
        <span>© ${new Date().getFullYear()} · Ana Pérez Toledo</span>
      </div>
    </footer>`;
  }

  window.Room = { ICONOS, PLIEGO_CLARO, escapar, fechaLarga, enlaceNoticia, enlaceTema, pie };
})();
