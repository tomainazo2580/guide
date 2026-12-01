<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#1e3a5f">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">

  <title>Guide — Révisions scolaires</title>

  <link rel="manifest" href="manifest.json?v=3.49">
  <link rel="icon" href="icons/icon.png">
  <link rel="apple-touch-icon" href="icons/icon.png">
  <link rel="stylesheet" href="css/style.css?v=3.49">

  <style>
    html, body {
      height: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden;
    }

    body {
      display: flex;
      flex-direction: column;
      background: var(--fond, #f1f5f9);
      color: var(--texte, #1e293b);
      transition: background 0.3s, color 0.3s;
    }

    body.sombre {
      --fond: #0f172a;
      --carte: #1e293b;
      --texte: #e2e8f0;
      --texte-doux: #94a3b8;
      --bordure: #334155;
    }

    header {
      flex-shrink: 0;
    }

    #ecran {
      flex: 1;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }

    .barre-bas {
      flex-shrink: 0;
      display: flex;
      background: var(--carte, #ffffff);
      border-top: 1px solid var(--bordure, #e2e8f0);
      box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
    }

    .barre-bas button {
      flex: 1;
      padding: 8px 2px 6px;
      background: none;
      border: none;
      color: var(--texte-doux, #64748b);
      font-size: 10px;
      font-weight: 600;
      cursor: pointer;
      line-height: 1.2;
    }

    .barre-bas button .ico {
      font-size: 20px;
      display: block;
      margin-bottom: 2px;
    }

    .barre-bas button.actif {
      color: #1e88e5;
      background: rgba(30, 136, 229, 0.1);
      border-radius: 10px 10px 0 0;
    }

    .guide-etat-hors-ligne {
      margin: 12px 0;
      padding: 12px 14px;
      border: 1px solid var(--bordure, #e2e8f0);
      border-radius: 10px;
      background: var(--carte, #ffffff);
      color: var(--texte, #1e293b);
      font-size: 14px;
      line-height: 1.4;
    }
  </style>
</head>

<body>
  <header class="haut">
    <div class="haut-titre">📘 Guide</div>
    <div class="haut-sous-titre">
      Réussis ton année scolaire 🇲🇬
    </div>
  </header>

  <main id="ecran" class="ecran"></main>

  <nav class="barre-bas">
    <button id="btn-accueil" class="actif" onclick="afficherAccueil()">
      <span class="ico">🏠</span>Accueil
    </button>

    <button id="btn-recherche" onclick="afficherRecherche()">
      <span class="ico">🔍</span>Recherche
    </button>

    <button id="btn-examen" onclick="afficherExamen()">
      <span class="ico">🎓</span>Examen
    </button>

    <button id="btn-notes" onclick="afficherNotes()">
      <span class="ico">📒</span>Notes
    </button>

    <button id="btn-reglages" onclick="afficherReglages()">
      <span class="ico">⚙️</span>Réglages
    </button>
  </nav>

  <script>
    (function () {
      var ecranChargement = document.getElementById('ecran');
      var barre = document.querySelector('.barre-bas');

      var applicationChargee = false;
      var verificationEnCours = false;
      var preparationEnCours = false;
      var controleur = null;

      var texteEtat =
        '📥 Hors ligne : vérification en attente.';

      // Le marqueur de page permet de distinguer cette version
      // de la précédente préparation contenant l'ancien bouton.
      var fichiersApplication = {
        page: 'index.html',
        marqueurPage: 'index.html?v=hors-ligne-auto-1',
        manifest: 'manifest.json?v=3.49',
        icone: 'icons/icon.png',
        style: 'css/style.css?v=3.49',
        data: 'js/data.js?v=3.18',
        configPremium: 'js/paywall-config.js?v=3.08',
        cles: 'js/cles.js?v=2.01',
        application: 'js/app.js?v=3.50',
        examen: 'js/examen.js?v=3.52',
        premium: 'js/paywall.js?v=3.02',
        accueil: 'js/accueil.js?v=4'
      };

      barre.style.display = 'none';

      ecranChargement.innerHTML =
        '<div class="vide">📚 Chargement des matières…<br>' +
        'Merci de patienter.</div>';

      function chargerScript(url) {
        return new Promise(function (resolve, reject) {
          var script = document.createElement('script');

          script.src = url;

          script.onload = function () {
            resolve();
          };

          script.onerror = function () {
            reject(new Error('Impossible de charger ' + url));
          };

          document.body.appendChild(script);
        });
      }

      function afficherEtatSiVisible() {
        var zone = document.getElementById('guide-etat-hors-ligne');

        if (zone) {
          zone.textContent = texteEtat;
        }
      }

      function changerEtat(texte) {
        texteEtat = texte;
        afficherEtatSiVisible();
      }

      // Ajoute l'état aux réglages sans modifier app.js.
      // Cette fonction est installée après accueil.js pour conserver
      // les adaptations déjà faites par celui-ci.
      function installerEtatDansReglages() {
        var anciensReglages = afficherReglages;

        afficherReglages = function () {
          anciensReglages();

          // Ne rien ajouter si un examen bloque les réglages.
          if (typeof verrouExamen === 'function' && verrouExamen()) {
            return;
          }

          var zone = document.getElementById('guide-etat-hors-ligne');

          if (!zone) {
            zone = document.createElement('div');
            zone.id = 'guide-etat-hors-ligne';
            zone.className = 'guide-etat-hors-ligne';
            zone.setAttribute('role', 'status');
            zone.setAttribute('aria-live', 'polite');

            var titre = ecranChargement.querySelector('.titre-page');

            if (titre && titre.nextSibling) {
              ecranChargement.insertBefore(zone, titre.nextSibling);
            } else {
              ecranChargement.appendChild(zone);
            }
          }

          afficherEtatSiVisible();
        };
      }

      function construireListeHorsLigne() {
        var fichiers = [
          fichiersApplication.page,
          fichiersApplication.marqueurPage,
          fichiersApplication.manifest,
          fichiersApplication.icone,
          fichiersApplication.style,
          fichiersApplication.data,
          fichiersApplication.configPremium,
          fichiersApplication.cles,
          fichiersApplication.application,
          fichiersApplication.examen,
          fichiersApplication.premium,
          fichiersApplication.accueil
        ];

        for (var c = 0; c < CLASSES.length; c++) {
          var classe = CLASSES[c];

          if (!classe.dispo) {
            continue;
          }

          var matieres = MATIERES[classe.id] || [];

          for (var m = 0; m < matieres.length; m++) {
            var matiere = matieres[m];

            if (!matiere.dispo) {
              continue;
            }

            for (var f = 0; f < matiere.fichiers.length; f++) {
              fichiers.push(
                matiere.fichiers[f] +
                '?v=' +
                encodeURIComponent(VERSION)
              );
            }
          }
        }

        return fichiers;
      }

      function preparerHorsLigne(fichiers) {
        if (
          preparationEnCours ||
          !controleur ||
          !navigator.onLine
        ) {
          return;
        }

        preparationEnCours = true;

        changerEtat(
          '📥 Hors ligne : préparation en cours. ' +
          'Garde Guide ouvert et connecté.'
        );

        var canal = new MessageChannel();
        var delai;

        function terminerCanal() {
          clearTimeout(delai);
          canal.port1.close();
          preparationEnCours = false;
        }

        // Si le navigateur interrompt le service worker, ne pas
        // laisser l'état « en cours » indéfiniment.
        function renouvelerDelai() {
          clearTimeout(delai);

          delai = setTimeout(function () {
            terminerCanal();

            changerEtat(
              '⚠️ Hors ligne : préparation interrompue. ' +
              'Elle sera réessayée à la prochaine ouverture.'
            );
          }, 120000);
        }

        canal.port1.onmessage = function (evenement) {
          var donnees = evenement.data || {};

          if (donnees.type === 'debut') {
            renouvelerDelai();
          } else if (donnees.type === 'progression') {
            renouvelerDelai();

            changerEtat(
              '📥 Hors ligne : préparation ' +
              donnees.termines + ' / ' + donnees.total +
              ' fichiers.'
            );
          } else if (donnees.type === 'termine') {
            terminerCanal();

            changerEtat(
              '✅ Hors ligne : fichiers préparés. ' +
              'Tu peux tester Guide sans Internet.'
            );
          } else if (donnees.type === 'erreur') {
            terminerCanal();

            changerEtat(
              '⚠️ Hors ligne : préparation à reprendre. ' +
              'Guide réessaiera à la prochaine ouverture.'
            );

            if (window.console && console.error) {
              console.error(
                'Préparation hors ligne :',
                donnees.message
              );
            }
          }
        };

        renouvelerDelai();

        try {
          controleur.postMessage(
            {
              type: 'PREPARER_HORS_LIGNE',
              fichiers: fichiers
            },
            [canal.port2]
          );
        } catch (erreur) {
          terminerCanal();

          changerEtat(
            '⚠️ Hors ligne : préparation à reprendre. ' +
            'Guide réessaiera à la prochaine ouverture.'
          );
        }
      }

      function verifierEtPreparer() {
        if (
          !applicationChargee ||
          !controleur ||
          verificationEnCours ||
          preparationEnCours
        ) {
          return;
        }

        var fichiers;

        try {
          fichiers = construireListeHorsLigne();
        } catch (erreur) {
          changerEtat(
            '⚠️ Hors ligne : vérification impossible.'
          );
          return;
        }

        verificationEnCours = true;

        changerEtat('🔎 Hors ligne : vérification en cours…');

        var canal = new MessageChannel();

        var delai = setTimeout(function () {
          verificationEnCours = false;
          canal.port1.close();

          changerEtat(
            '⚠️ Hors ligne : vérification interrompue. ' +
            'Rouvre Guide pour réessayer.'
          );
        }, 30000);

        canal.port1.onmessage = function (evenement) {
          var donnees = evenement.data || {};

          clearTimeout(delai);
          canal.port1.close();
          verificationEnCours = false;

          if (donnees.type === 'etat' && donnees.pret) {
            changerEtat(
              '✅ Hors ligne : fichiers préparés. ' +
              'Tu peux tester Guide sans Internet.'
            );
            return;
          }

          if (donnees.type === 'etat' && donnees.preparationEnCours) {
            changerEtat(
              '📥 Hors ligne : une préparation est déjà en cours.'
            );
            return;
          }

          if (donnees.type === 'erreur') {
            changerEtat(
              '⚠️ Hors ligne : vérification impossible. ' +
              'Rouvre Guide pour réessayer.'
            );
            return;
          }

          if (!navigator.onLine) {
            changerEtat(
              '⚠️ Hors ligne : préparation à faire. ' +
              'Connecte-toi à Internet et rouvre Guide.'
            );
            return;
          }

          preparerHorsLigne(fichiers);
        };

        try {
          controleur.postMessage(
            {
              type: 'VERIFIER_HORS_LIGNE',
              fichiers: fichiers
            },
            [canal.port2]
          );
        } catch (erreur) {
          clearTimeout(delai);
          canal.port1.close();
          verificationEnCours = false;

          changerEtat(
            '⚠️ Hors ligne : vérification impossible.'
          );
        }
      }

      function actualiserControleur() {
        controleur = navigator.serviceWorker.controller;

        if (controleur) {
          verifierEtPreparer();
        }
      }

      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.addEventListener(
          'controllerchange',
          actualiserControleur
        );

        navigator.serviceWorker
          .register('service-worker.js')
          .then(function () {
            return navigator.serviceWorker.ready;
          })
          .then(function () {
            actualiserControleur();

            if (!controleur) {
              changerEtat(
                '🔄 Hors ligne : initialisation en cours. ' +
                'Recharge Guide si nécessaire.'
              );
            }
          })
          .catch(function (erreur) {
            changerEtat(
              '⚠️ Hors ligne : système indisponible.'
            );

            if (window.console && console.error) {
              console.error('Service worker :', erreur);
            }
          });
      } else {
        changerEtat(
          '⚠️ Hors ligne : non disponible sur ce navigateur.'
        );
      }

      window.addEventListener('online', function () {
        verifierEtPreparer();
      });

      chargerScript(fichiersApplication.data)
        .then(function () {
          if (typeof chargementContenuGuide === 'undefined') {
            throw new Error('Version de data.js non compatible.');
          }

          return chargementContenuGuide;
        })
        .then(function () {
          return chargerScript(fichiersApplication.configPremium);
        })
        .then(function () {
          return chargerScript(fichiersApplication.cles);
        })
        .then(function () {
          return chargerScript(fichiersApplication.application);
        })
        .then(function () {
          return chargerScript(fichiersApplication.examen);
        })
        .then(function () {
          return chargerScript(fichiersApplication.premium);
        })
        .then(function () {
          return chargerScript(fichiersApplication.accueil);
        })
        .then(function () {
          barre.style.display = '';

          installerEtatDansReglages();

          applicationChargee = true;
          verifierEtPreparer();
        })
        .catch(function (erreur) {
          ecranChargement.innerHTML = '';

          var message = document.createElement('div');
          message.className = 'vide';
          message.textContent =
            'Le chargement de Guide a échoué. ' +
            'Vérifie ta connexion et réessaie. ' +
            'Détail : ' + erreur.message;

          var bouton = document.createElement('button');
          bouton.className = 'btn-principal';
          bouton.textContent = 'Réessayer';

          bouton.onclick = function () {
            location.reload();
          };

          ecranChargement.appendChild(message);
          ecranChargement.appendChild(bouton);
        });
    })();
  </script>
</body>
</html>
