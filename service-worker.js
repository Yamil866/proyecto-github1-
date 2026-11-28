const NOMBRE_CACHE = "cache-mision-espacial-v1";
const ARCHIVOS_A_GUARDAR = [
  "./index.html",
  "./mision1.html",
  "./mision2.html",
  "./explorar.html",
  "./mapa.html",
  "./marvin.html"
];

// Instalar y guardar todos los archivos
self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(NOMBRE_CACHE)
    .then((cache) => cache.addAll(ARCHIVOS_A_GUARDAR))
  );
});

// Activar el cache
self.addEventListener("activate", (evento) => {
  evento.waitUntil(self.clients.claim());
});

// Cargar desde la memoria del celular (SIN INTERNET)
self.addEventListener("fetch", (evento) => {
  evento.respondWith(
    caches.match(evento.request)
    .then((respuesta) => respuesta || fetch(evento.request))
  );
});
