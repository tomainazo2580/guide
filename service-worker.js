// ===== GUIDE — Préparation et accès hors ligne =====
//
// Ce service worker reçoit la liste exacte des fichiers à préparer
// depuis index.html. Il télécharge jusqu'à 8 fichiers à la fois.
//
// Une préparation n'est activée que si tous les fichiers ont été
// enregistrés. L'ancienne préparation est conservée en cas d'échec.

var GUIDE_PREFIXE = 'guide-hors-ligne-';
var GUIDE_META = 'guide-hors-ligne-meta';
var GUIDE_CLE_ACTIVE = new URL(
  '__guide_preparation_active__',
  self.registration.scope
).href;

var GUIDE_TELECHARGEMENTS = 8;
var preparationEnCours = false;

self.addEventListener('install', function (evenement) {
  // L'installation du service worker ne télécharge pas les cours.
  // La préparation est lancée séparément depuis l'application.
  evenement.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function (evenement) {
  evenement.waitUntil(self.clients.claim());
});

// Envoie un message à la page qui a lancé la préparation.
function informer(port, donnees) {
  if (port) {
    port.postMessage(donnees);
  }
}

// Vérifie que le fichier appartient bien au dossier de l'application.
// Cela fonctionne aussi si Guide est installé dans un sous-dossier,
// par exemple https://exemple.github.io/guide/.
function normaliserAdresse(adresse) {
  var url = new URL(adresse, self.registration.scope);
  var scope = new URL(self.registration.scope);

  if (
    url.origin !== scope.origin ||
    url.pathname.indexOf(scope.pathname) !== 0
  ) {
    throw new Error('Adresse hors de Guide : ' + url.href);
  }

  url.hash = '';
  return url.href;
}

// Lit le nom de la dernière préparation complète.
function lireCacheActif() {
  return caches.open(GUIDE_META).then(function (cache) {
    return cache.match(GUIDE_CLE_ACTIVE);
  }).then(function (reponse) {
    if (!reponse) {
      return null;
    }

    return reponse.text();
  });
}

// Enregistre le nom de la préparation complète.
function definirCacheActif(nom) {
  return caches.open(GUIDE_META).then(function (cache) {
    return cache.put(
      GUIDE_CLE_ACTIVE,
      new Response(nom, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8'
        }
      })
    );
  });
}

// Télécharge un fichier et l'enregistre dans le cache de préparation.
function enregistrerFichier(cache, adresse) {
  var requete = new Request(adresse, {
    method: 'GET',
    cache: 'no-store'
  });

  return fetch(requete).then(function (reponse) {
    if (!reponse.ok) {
      throw new Error(
        'Impossible de télécharger ' + adresse +
        ' (erreur ' + reponse.status + ')'
      );
    }

    // Un hébergement mal configuré peut renvoyer une page HTML
    // à la place d'un fichier JavaScript ou CSS.
    var chemin = new URL(adresse).pathname;
    var type = reponse.headers.get('Content-Type') || '';

    if (
      (chemin.endsWith('.js') || chemin.endsWith('.css')) &&
      type.toLowerCase().indexOf('text/html') !== -1
    ) {
      throw new Error(
        'Le fichier reçu semble être une page HTML : ' + adresse
      );
    }

    return cache.put(requete, reponse);
  });
}

function preparerHorsLigne(adresses, port) {
  if (preparationEnCours) {
    informer(port, {
      type: 'erreur',
      message: 'Une préparation est déjà en cours.'
    });
    return Promise.resolve();
  }

  preparationEnCours = true;

  var liste;

  try {
    if (!Array.isArray(adresses) || adresses.length === 0) {
      throw new Error('La liste des fichiers est vide.');
    }

    // Retire les doublons après normalisation des adresses.
    liste = Array.from(new Set(adresses.map(normaliserAdresse)));
  } catch (erreur) {
    preparationEnCours = false;
    informer(port, {
      type: 'erreur',
      message: erreur.message
    });
    return Promise.resolve();
  }

  var nomCache = GUIDE_PREFIXE +
    'preparation-' +
    Date.now() + '-' +
    Math.random().toString(36).slice(2);

  var prochain = 0;
  var termines = 0;
  var echec = null;

  informer(port, {
    type: 'debut',
    total: liste.length
  });

  return caches.open(nomCache).then(function (cache) {
    function telechargerSuivant() {
      if (echec || prochain >= liste.length) {
        return Promise.resolve();
      }

      var adresse = liste[prochain];
      prochain++;

      return enregistrerFichier(cache, adresse).then(function () {
        termines++;

        informer(port, {
          type: 'progression',
          termines: termines,
          total: liste.length
        });

        return telechargerSuivant();
      }).catch(function (erreur) {
        // Laisse les téléchargements déjà commencés se terminer
        // avant de supprimer cette préparation incomplète.
        if (!echec) {
          echec = erreur;
        }
      });
    }

    var travailleurs = [];
    var nombre = Math.min(GUIDE_TELECHARGEMENTS, liste.length);

    for (var i = 0; i < nombre; i++) {
      travailleurs.push(telechargerSuivant());
    }

    return Promise.all(travailleurs);
  }).then(function () {
    if (echec) {
      throw echec;
    }

    // La nouvelle préparation devient active seulement maintenant.
    return definirCacheActif(nomCache);
  }).then(function () {
    informer(port, {
      type: 'termine',
      total: liste.length
    });

    // Supprime les anciennes préparations complètes ou abandonnées,
    // mais conserve le cache de métadonnées et le nouveau cache actif.
    return caches.keys().then(function (noms) {
      return Promise.all(noms.map(function (nom) {
        if (
          nom.indexOf(GUIDE_PREFIXE + 'preparation-') === 0 &&
          nom !== nomCache
        ) {
          return caches.delete(nom);
        }

        return Promise.resolve();
      }));
    }).catch(function () {
      // Une erreur de nettoyage ne rend pas la préparation invalide.
    });
  }).catch(function (erreur) {
    return caches.delete(nomCache).catch(function () {
      // On affiche quand même l'erreur initiale.
    }).then(function () {
      informer(port, {
        type: 'erreur',
        message: erreur.message || 'La préparation a échoué.'
      });
    });
  }).then(function () {
    preparationEnCours = false;

    if (port) {
      port.close();
    }
  });
}

self.addEventListener('message', function (evenement) {
  var donnees = evenement.data || {};
  var port = evenement.ports && evenement.ports[0];

  if (donnees.type === 'PREPARER_HORS_LIGNE') {
    evenement.waitUntil(
      preparerHorsLigne(donnees.fichiers, port)
    );
  }
});

// En ligne : priorité au réseau.
// Si le réseau échoue : recherche dans la dernière préparation complète.
self.addEventListener('fetch', function (evenement) {
  var requete = evenement.request;
  var url = new URL(requete.url);
  var scope = new URL(self.registration.scope);

  if (
    requete.method !== 'GET' ||
    url.origin !== scope.origin ||
    url.pathname.indexOf(scope.pathname) !== 0
  ) {
    return;
  }

  evenement.respondWith(
    fetch(requete).catch(function () {
      return lireCacheActif().then(function (nomCache) {
        if (!nomCache) {
          throw new Error('Guide n’a pas encore été préparé hors ligne.');
        }

        return caches.open(nomCache).then(function (cache) {
          if (requete.mode === 'navigate') {
            // L'application est préparée avec cette page d'entrée,
            // même si l'utilisateur ouvre la racine du dossier.
            var page = new URL('index.html', self.registration.scope).href;
            return cache.match(page);
          }

          // L'adresse complète, y compris ?v=..., doit correspondre
          // à celle utilisée lors de la préparation.
          return cache.match(requete);
        }).then(function (reponse) {
          if (!reponse) {
            throw new Error(
              'Fichier non disponible hors ligne : ' + requete.url
            );
          }

          return reponse;
        });
      });
    })
  );
});
