/* Lupa: al pulsar una lámina, se ve a pantalla completa.
   Sin JavaScript no pasa nada y la página sigue entera: por eso el
   aspecto de "esto se pulsa" lo pone este fichero y no el HTML. */
(function () {
  var capa, foco, imgs = 'figure.lam img';

  function marca(r) {
    var l = (r || document).querySelectorAll(imgs), i;
    for (i = 0; i < l.length; i++) {
      if (l[i].dataset.lupa) continue;
      l[i].dataset.lupa = '1';
      l[i].tabIndex = 0;
      l[i].setAttribute('role', 'button');
      l[i].setAttribute('aria-label', 'Ver la lámina a pantalla completa');
    }
  }

  /* De la lamina pequeña se deduce donde esta la grande: i/x.webp -> i/g/x.webp.
     No todas la tienen —de diez de ellas no existe un escaneo mayor— asi que si
     no esta, el 404 no se nota: se queda la pequeña, que ya estaba en pantalla. */
  function grande(src) { return src.replace(/(^|\/)i\/([^\/]+\.webp)/, '$1i/g/$2'); }

  function mejora(dest, img) {
    var url = grande(img.currentSrc || img.src);
    if (url === (img.currentSrc || img.src)) return;
    var pre = new Image();
    pre.onload = function () { if (dest.isConnected) { dest.src = url; dest.removeAttribute('data-cargando'); } };
    pre.src = url;
  }

  function abre(img) {
    var fig = img.closest('figure'), pie = fig && fig.querySelector('figcaption');
    foco = img;
    capa = document.createElement('div');
    capa.className = 'lupa';
    capa.setAttribute('role', 'dialog');
    capa.setAttribute('aria-modal', 'true');
    capa.setAttribute('aria-label', img.alt || 'Lámina');
    capa.innerHTML =
      '<button class="lupa-x" aria-label="Cerrar">&times;</button>' +
      '<div class="lupa-caja"><img src="' + img.currentSrc + '" alt="' +
      (img.alt || '').replace(/"/g, '&quot;') + '">' +
      (pie ? '<div class="lupa-pie">' + pie.innerHTML + '</div>' : '') + '</div>';
    document.body.appendChild(capa);
    document.documentElement.style.overflow = 'hidden';
    capa.querySelector('.lupa-x').focus();
    /* la pequeña se ve ya, porque esta en cache; la grande entra cuando llega
       y sustituye a la otra sin parpadeo ni espera en blanco */
    var d = capa.querySelector('.lupa-caja img');
    d.setAttribute('data-cargando', '1');
    mejora(d, img);
  }

  function cierra() {
    if (!capa) return;
    capa.remove();
    capa = null;
    document.documentElement.style.overflow = '';
    if (foco) foco.focus();
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    /* con la lupa abierta cualquier clic la cierra; si era un enlace del
       pie, se cierra y ademas navega, que es lo que uno espera */
    if (capa) { cierra(); return; }
    var img = e.target.closest(imgs);
    if (img) { e.preventDefault(); abre(img); }
  });

  document.addEventListener('keydown', function (e) {
    if (capa && (e.key === 'Escape' || e.key === 'Esc')) { cierra(); return; }
    if (capa || (e.key !== 'Enter' && e.key !== ' ')) return;
    var img = e.target.closest && e.target.closest(imgs);
    if (img) { e.preventDefault(); abre(img); }
  });

  marca();
  /* el enrutador de la portada mete secciones nuevas: hay que marcarlas */
  if (window.MutationObserver) {
    new MutationObserver(function () { marca(); })
      .observe(document.body, { childList: true, subtree: true });
  }
})();
