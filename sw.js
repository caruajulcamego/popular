const CACHE_NAME = "radio-frecuencia-v1";

// Archivos que SÍ se guardan offline
const urlsToCache = [
  "./",
  "./index.html",
  "./manifest.json",
  "./estilos.css",
  "./js/reproductor.js",
  "./js/slider.js",

  // imágenes principales (ajusta a las que tienes)
  "./logofrecuencia.jpg",
  "./micro.jpg",
  "./micro1.jpg",
  "./cabina1.jpg",

  // redes
  "./facebook.png",
  "./tictok.png",
  "./whatsapp.png",
  "./youtube.png"
];

// INSTALACIÓN
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log("Cache guardado");
        return cache.addAll(urlsToCache);
      })
  );
});

// ACTIVACIÓN (limpia caché vieja)
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// FETCH (cómo responde offline)
self.addEventListener("fetch", event => {

  // 🔴 IMPORTANTE: NO cachear streaming de radio
  if (event.request.url.includes("stream") || event.request.url.includes("audio")) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
      .catch(() => {
        // fallback si no hay internet
        return caches.match("./index.html");
      })
  );
});