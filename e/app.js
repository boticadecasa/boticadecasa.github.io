/* Registra el service worker para que el sitio funcione sin cobertura.
   Va aparte de lupa.js porque no tiene nada que ver con las laminas, y se
   carga en todas las paginas: cada seccion es tambien una pagina suelta y
   puede ser la primera que alguien abra. */
if ('serviceWorker' in navigator) {
  addEventListener('load', function () {
    /* la ruta se calcula desde la hoja de estilo, que toda pagina enlaza y
       siempre cuelga de e/ : asi funciona igual en la raiz que en s/ */
    var css = document.querySelector('link[rel=stylesheet]');
    if (!css) return;
    var base = new URL('../sw.js', css.href);
    navigator.serviceWorker.register(base.href, { scope: new URL('./', base).href })
      .catch(function () { /* sin https o sin permiso: el sitio sigue igual */ });
  });
}
