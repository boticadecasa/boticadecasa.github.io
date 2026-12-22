/* Guarda el sitio entero en el movil la primera vez que se abre, para que
   funcione sin cobertura. Son unos 2229 KB: la portada, las 33 secciones, los
   grabados y la hoja de estilo. Las laminas en alta (i/g/) NO van aqui: pesan
   8,6 MB y solo se guardan si alguien amplia esa lamina.

   El nombre de la cache lleva un sello del contenido: al cambiar cualquier
   fichero cambia el sello, se instala una cache nueva y se borra la vieja.
   Si se tocan ficheros a mano, hay que regenerar este fichero con
   "python3 herramientas/sw.py" o el movil seguira sirviendo lo anterior. */
var CACHE = 'botica-21240a577c';
var FICHEROS = [
 "./",
 "index.html",
 "manifiesto.webmanifest",
 "e/estilo.css",
 "e/lupa.js",
 "e/app.js",
 "s/acompanan.html",
 "s/al.html",
 "s/albahaca.html",
 "s/avisos.html",
 "s/calendula.html",
 "s/castana.html",
 "s/di.html",
 "s/diente.html",
 "s/escaramujo.html",
 "s/espino.html",
 "s/evidencia.html",
 "s/ga.html",
 "s/hierbabuena.html",
 "s/incienso.html",
 "s/laminas.html",
 "s/lavanda.html",
 "s/lb.html",
 "s/libros.html",
 "s/llanten.html",
 "s/malva.html",
 "s/melisa.html",
 "s/mentol.html",
 "s/mu.html",
 "s/ol.html",
 "s/oregano.html",
 "s/origen.html",
 "s/qu.html",
 "s/re.html",
 "s/resina.html",
 "s/romero.html",
 "s/rx.html",
 "s/vehiculo.html",
 "s/vitaminae.html",
 "i/alambique.webp",
 "i/albahaca.webp",
 "i/almendro.webp",
 "i/balanza.webp",
 "i/calendula.webp",
 "i/castana.webp",
 "i/diablos-azules.webp",
 "i/diente.webp",
 "i/escaramujo.webp",
 "i/espino.webp",
 "i/gargaras.webp",
 "i/hierbabuena.webp",
 "i/incienso.webp",
 "i/indigestion.webp",
 "i/jardinbot.webp",
 "i/laurel.webp",
 "i/lavanda.webp",
 "i/lib-bencao.webp",
 "i/lib-blackwell.webp",
 "i/lib-culpeper.webp",
 "i/lib-plinio.webp",
 "i/llanten.webp",
 "i/malva.webp",
 "i/melisa.webp",
 "i/mentol.webp",
 "i/mortero.webp",
 "i/mosquito.webp",
 "i/obrador.webp",
 "i/oregano.webp",
 "i/pirineo.webp",
 "i/resina.webp",
 "i/romero-redoute.webp",
 "i/romero.webp",
 "i/tomillo.webp",
 "i/icono-180.png",
 "i/icono-192.png",
 "i/icono-32.png",
 "i/icono-512-mask.png",
 "i/icono-512.png"
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FICHEROS);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request).then(function (r) {
      if (r) return r;
      return fetch(e.request).then(function (res) {
        /* lo que se pida y no estuviera —una lamina en alta, por ejemplo—
           se guarda al vuelo, asi la segunda vez ya no hace falta red */
        if (res && res.ok && res.type === 'basic') {
          var copia = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
        }
        return res;
      }).catch(function () {
        /* sin red y sin copia: al menos que la navegacion caiga en la portada */
        if (e.request.mode === 'navigate') return caches.match('index.html');
      });
    })
  );
});
