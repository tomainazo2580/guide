// ===== GUIDE — Stockage et accès hors ligne =====
//
// Les chapitres préparés sont utilisés en priorité.
// Les autres fichiers sont demandés au réseau en priorité,
// avec recours à la préparation hors ligne si nécessaire.
//
// Une nouvelle préparation devient active uniquement lorsque
// tous ses fichiers ont été enregistrés avec succès.

var GUIDE_PREFIXE = 'guide-hors-ligne-';
var GUIDE_META = 'guide-hors-ligne-meta';

var GUIDE_CLE_ACTIVE = new URL(
  '__guide_preparation_active__',
  self.registration.scope
).href;

var GUIDE_TELECHARGEMENTS = 8;
var preparationEnCours = false;

self.addEventListener('install', function (evenement) {
  evenement.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function (evenement) {
  evenement.waitUntil(self.clients.claim());
});

function informer(port, donnees) {
  if (port) {
    port.postMessage(donnees);
  }
}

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

function lireCacheActif() {
  return caches.open(GUIDE_META)
    .then(function (cache) {
      return cache.match(GUIDE_CLE_ACTIVE);
    })
    .then(function (reponse) {
      return reponse ? reponse.text() : null;
    });
}

function definirCacheActif(nom) {
  return caches.open(GUIDE_META)
    .then(function (cache) {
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

function enregistrerFichier(cache, adresse) {
  var requete = new Request(adresse, {
    method: 'GET',
    cache: 'no-store'
  });

  return fetch(requete)
    .then(function (reponse) {
      if (!reponse.ok) {
        throw new Error(
          'Impossible de télécharger ' + adresse +
          ' (erreur ' + reponse.status + ')'
        );
      }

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

    liste = Array.from(new Set(adresses.map(normaliserAdresse)));
  } catch (erreur) {
    preparationEnCours = false;

    informer(port, {
      type: 'erreur',
      message: erreur.message
    });

    if (port) {
      port.close();
    }

    return Promise.resolve();
  }

  var nomCache =
    GUIDE_PREFIXE +
    'preparation-' +
    Date.now() +
    '-' +
    Math.random().toString(36).slice(2);

  var prochain = 0;
  var termines = 0;
  var echec = null;

  informer(port, {
    type: 'debut',
    total: liste.length
  });

  return caches.open(nomCache)
    .then(function (cache) {
      function telechargerSuivant() {
        if (echec || prochain >= liste.length) {
          return Promise.resolve();
        }

        var adresse = liste[prochain];
        prochain++;

        return enregistrerFichier(cache, adresse)
          .then(function () {
            termines++;

            informer(port, {
              type: 'progression',
              termines: termines,
              total: liste.length
            });

            return telechargerSuivant();
          })
          .catch(function (erreur) {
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
    })
    .then(function () {
      if (echec) {
        throw echec;
      }

      return definirCacheActif(nomCache);
    })
    .then(function () {
      informer(port, {
        type: 'termine',
        total: liste.length
      });

      return caches.keys()
        .then(function (noms) {
          return Promise.all(noms.map(function (nom) {
            if (
              nom.indexOf(GUIDE_PREFIXE + 'preparation-') === 0 &&
              nom !== nomCache
            ) {
              return caches.delete(nom);
            }

            return Promise.resolve();
          }));
        })
        .catch(function () {
          // La préparation reste valide si le nettoyage échoue.
        });
    })
    .catch(function (erreur) {
      return caches.delete(nomCache)
        .catch(function () {
          // On conserve l'erreur initiale.
        })
        .then(function () {
          informer(port, {
            type: 'erreur',
            message: erreur.message || 'La préparation a échoué.'
          });
        });
    })
    .then(function () {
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

// Recherche un fichier dans la dernière préparation complète.
function chercherDansPreparation(requete) {
  return lireCacheActif()
    .then(function (nomCache) {
      if (!nomCache) {
        return null;
      }

      return caches.open(nomCache)
        .then(function (cache) {
          if (requete.mode === 'navigate') {
            var page = new URL(
              'index.html',
              self.registration.scope
            ).href;

            return cache.match(page);
          }

          // La version ?v=... doit correspondre exactement.
          return cache.match(requete);
        });
    });
}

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

  var cheminRelatif = url.pathname.slice(scope.pathname.length);

  var estChapitre =
    cheminRelatif.indexOf('data/') === 0 &&
    cheminRelatif.endsWith('.js');

  if (estChapitre) {
    // Si cette version précise du chapitre est déjà préparée,
    // on l'utilise sans attendre le réseau.
    evenement.respondWith(
      chercherDansPreparation(requete)
        .then(function (reponse) {
          return reponse || fetch(requete);
        })
    );

    return;
  }

  // Pour les autres fichiers, on essaie d'abord le réseau.
  // Si la connexion échoue, on utilise la préparation complète.
  evenement.respondWith(
    fetch(requete)
      .catch(function () {
        return chercherDansPreparation(requete)
          .then(function (reponse) {
            if (!reponse) {
              throw new Error(
                'Fichier non disponible hors ligne : ' + requete.url
              );
            }

            return reponse;
          });
      })
  );
});
