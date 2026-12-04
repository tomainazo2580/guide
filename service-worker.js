// ===== GUIDE — Service worker RÉPARÉ (v2 — app unique, 04/12/2026) =====
// v2 : le nom du cache change (guide-cache-v2) pour pousser la mise à
// jour v3.12/v3.05/v5 (bannière et partage retirés, réglages épurés,
// paywall sans SMS) sur les téléphones. Le reste : inchangé.
// DIAGNOSTIC du 01/12/2026 : l'ancien fichier service-worker.js contenait
// par erreur une COPIE de index.html → l'inscription échouait en silence,
// rien n'était mis en cache, et TOUT (11 Mo de cours) était re-téléchargé
// à chaque ouverture. C'est ce qui rendait l'app lente et le générateur
// de codes inutilisable sur mobile.
//
// Ce service worker fait 3 choses :
//  1) Ouvre l'app SANS RE-TÉLÉCHARGER ce qui est déjà sur le téléphone
//     (les fichiers de cours ont tous un ?v= dans leur adresse : dès que
//     Binou change VERSION dans data.js, ce sont de nouvelles adresses,
//     donc les mises à jour arrivent naturellement).
//  2) Reçoit la liste « PREPARER_HORS_LIGNE » envoyée par index.html et
//     télécharge en tâche de fond ce qui manque → révision hors-ligne.
//  3) Laisse TOUJOURS passer index.html par le réseau d'abord (mises à
//     jour de l'app visibles à la prochaine ouverture).
//
// Protection anti-poison : on ne met JAMAIS en cache une réponse HTML
// pour un fichier de cours (si un chapitre disparaissait, GitHub Pages
// renverrait une page 404 en HTML — il ne faut pas la garder).

var CACHE_GUIDE = 'guide-cache-v2';

// Le strict minimum à l'installation ; tout le reste est mis en cache
// dès la première utilisation (stratégie « cache d'abord »).
var COQUE = ['index.html'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_GUIDE).then(function (cache) {
      return cache.addAll(COQUE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (cles) {
      var vieux = cles.filter(function (c) {
        return c !== CACHE_GUIDE && c.indexOf('guide-cache-') === 0;
      });
      return Promise.all(vieux.map(function (c) { return caches.delete(c); }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// Types qu'on accepte de garder en cache (jamais de HTML pour un cours).
function cacheable(reponse, url) {
  if (!reponse || !reponse.ok) return false;
  var type = reponse.headers.get('content-type') || '';
  if (type.indexOf('text/html') !== -1) {
    // HTML accepté UNIQUEMENT pour les pages de l'app elles-mêmes.
    return /\/(index|generateur)\.html(\?|$)/.test(url);
  }
  return true;
}

self.addEventListener('fetch', function (event) {
  var requete = event.request;
  if (requete.method !== 'GET') return;
  var url = new URL(requete.url);
  if (url.origin !== self.location.origin) return; // on ne touche pas au reste

  // Page ouverte (navigation) : réseau d'abord pour voir les mises à jour.
  if (requete.mode === 'navigate') {
    event.respondWith(
      fetch(requete).then(function (reponse) {
        if (cacheable(reponse, url.pathname + url.search)) {
          var copie = reponse.clone();
          caches.open(CACHE_GUIDE).then(function (c) { c.put(requete, copie); });
        }
        return reponse;
      }).catch(function () {
        return caches.match('index.html').then(function (en_cache) {
          return en_cache || new Response(
            '<meta charset="utf-8"><body style="font-family:system-ui">' +
            '<p style="text-align:center;margin-top:40px">Hors-ligne. ' +
            'Reconnecte-toi une fois pour charger Guide.</p></body>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        });
      })
    );
    return;
  }

  // Fichiers (js, css, images, json…) : cache d'abord, réseau ensuite.
  event.respondWith(
    caches.match(requete).then(function (en_cache) {
      if (en_cache) return en_cache;
      return fetch(requete).then(function (reponse) {
        if (cacheable(reponse, url.pathname + url.search)) {
          var copie = reponse.clone();
          caches.open(CACHE_GUIDE).then(function (c) { c.put(requete, copie); });
        }
        return reponse;
      });
    })
  );
});

// La page envoie sa liste de fichiers à préparer (message MessageChannel).
self.addEventListener('message', function (event) {
  if (!event.data || event.data.type !== 'PREPARER_HORS_LIGNE') return;
  var fichiers = event.data.fichiers || [];
  var port = event.ports && event.ports[0];

  event.waitUntil((function () {
    return caches.open(CACHE_GUIDE).then(function (cache) {
      var ajout = 0, deja = 0, rate = 0;
      var file = fichiers.slice();
      var task8 = [];

      function un() {
        var relatif = file.shift();
        if (relatif === undefined) return;
        var adresse;
        try {
          adresse = new URL(relatif, self.registration.scope).toString();
        } catch (e) { return; }
        return cache.match(adresse).then(function (existe) {
          if (existe) { deja++; return; }
          return fetch(adresse).then(function (reponse) {
            if (cacheable(reponse, adresse)) {
              return cache.put(adresse, reponse).then(function () { ajout++; });
            }
            rate++;
          }).catch(function () { rate++; });
        }).catch(function () { rate++; });
      }

      for (var i = 0; i < 8; i++) {
        task8.push((function boucle() {
          return un().then(boucle);
        })().catch(function () {}));
      }

      return Promise.all(task8).then(function () {
        if (port) {
          try {
            port.postMessage({
              type: 'HORS_LIGNE_OK',
              ajoutes: ajout, deja: deja, rate: rate
            });
          } catch (e) {}
        }
      });
    });
  })());
});
