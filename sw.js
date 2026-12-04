/* Service worker de l'application « Gestion des tâches ».
   Stratégie : cache d'abord pour les ressources locales, mise à jour en arrière-plan.
   Le nom du cache porte le numéro de version de l'application : les deux
   numéros avancent désormais ensemble (voir VERSION dans js/app.js). */

const CACHE = "gestion-taches-1.0.84";
const NOTES = "Harmonisation visuelle des réglages : titre, libellés, sélecteur de thème, cases à cocher et listes au standard commun.";

const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./sw.js",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/favicon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(ASSETS.map((r) => cache.add(r))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((c) => c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((reponse) => {
      if (reponse) return reponse;
      return fetch(event.request).then((reseau) => {
        if (reseau && reseau.ok) {
          const copie = reseau.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copie));
        }
        return reseau;
      }).catch(() => {
        /* hors ligne et absent du cache : page d'accueil en dernier recours */
        if (event.request.mode === "navigate") {
          return caches.match("./index.html");
        }
        return Response.error();
      });
    })
  );
});
