// ===== GUIDE - Moteur de l'application =====
// v3.12 - UNE SEULE APP (décision de Binou) : 1) la bannière « Installer »
//         quitte l'accueil — les cartes ne bougent plus jamais selon que
//         la bannière existe ou non ; 2) « Partager Guide » est retiré
//         (le partage de Tsiky vit dans Tsiky) ; 3) Réglages épurés :
//         fini le SMS, les notes raccourcies à l'essentiel ; 4) « Mes
//         accès premium » regroupé PAR CLASSE — une ligne par classe
//         (ex. « 2nde — toutes les matières — jusqu'au 5/3/2027 ») au
//         lieu d'une longue liste matière par matière.
// v3.11 - bouton Installer réparé : il ouvre la vraie fenêtre d'installation
//         de Chrome tout de suite, et la bannière disparaît (et ne revient
//         plus) dès que Guide est installé sur le téléphone ;
//         aide Tsiky des Réglages ouvre Tsiky dans le même onglet
// v3.10 - reglages : mes acces premium, ID copiable, aide Tsiky,
//         note « accès sur cet appareil » (venue du paywall), version affichée
// v3.9 - accueil epure, matieres 2 lignes, vrai QR, accents dores

var APP_VERSION = 'v3.12';

var ecran = document.getElementById('ecran');

// Piege a erreurs : bandeau rouge si le code plante (a retirer a la fin du projet)
window.onerror = function(message, source, ligne) {
  var d = document.createElement('div');
  d.style.cssText = 'position:fixed;left:10px;right:10px;bottom:80px;background:#dc2626;color:#fff;padding:12px;border-radius:8px;font-size:13px;z-index:9999;';
  d.textContent = '⚠️ Erreur : ' + message + ' (ligne ' + ligne + ')';
  document.body.appendChild(d);
  return false;
};

// Fonction magique : enleve les accents et met en minuscule
function simplifierTexte(texte) {
  return texte.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

// ---------- Barre du bas : visible sauf sur l'accueil ----------
function majBarreBas(cacher) {
  var nav = document.querySelector('.barre-bas');
  if (nav) nav.classList.toggle('cachee', !!cacher);
}

// ---------- Mode sombre ----------
function appliquerTheme() {
  if (localStorage.getItem('guide-theme') === 'sombre') {
    document.body.classList.add('sombre');
  } else {
    document.body.classList.remove('sombre');
  }
}

function basculerTheme() {
  var sombre = localStorage.getItem('guide-theme') === 'sombre';
  localStorage.setItem('guide-theme', sombre ? 'clair' : 'sombre');
  appliquerTheme();
  afficherReglages();
}

// ---------- Verrouillage examen ----------
function verrouExamen() {
  return (typeof examenVerrouille === 'function') && examenVerrouille();
}

function afficherVerrouillage() {
  majOnglets('');
  var html = '<div class="vide">🔒<br><br><strong>Examen en cours</strong><br><br>';
  html += "Les leçons et les corrections sont verrouillés<br>jusqu'à la fin de l'épreuve.<br><br>";
  html += '<button class="btn-principal" onclick="afficherExamen()">🎓 Aller à l\'examen</button></div>';
  afficher(html);
}

// ---------- Accueil (couverture facon croquis) ----------
var classeAccueil = null;

function afficherAccueil() {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majOnglets('accueil');
  majBarreBas(true);

  if (!classeAccueil) {
    classeAccueil = CLASSES[0].id;
    for (var i = 0; i < CLASSES.length; i++) {
      if (CLASSES[i].dispo) { classeAccueil = CLASSES[i].id; break; }
    }
  }

  var html = '<div class="accueil-fond">';

  // v3.12 : plus de bannière « Installer » — les cartes ne bougent jamais,
  // que l'app soit installée ou pas. Un seul message d'installation :
  // Tsiky (le Guide vit dedans).
  html += '<div class="acc-classes">';
  for (var j = 0; j < CLASSES.length; j++) {
    var c = CLASSES[j];
    html += '<button class="acc-classe' + (c.id === classeAccueil ? ' actif' : '') + (c.dispo ? '' : ' off') +
      '" onclick="choisirClasse(\'' + c.id + '\')">' + nomCourtClasse(c.id) + '</button>';
  }
  html += '</div>';

  html += '<div class="acc-matieres" id="acc-matieres"></div>';

  // v3.12 : « Partager Guide » retiré — le partage de Tsiky vit dans Tsiky.
  html += '</div>';
  afficher(html);
  remplirMatieresAccueil();
}

function choisirClasse(id) {
  classeAccueil = id;
  afficherAccueil();
}

function remplirMatieresAccueil() {
  var zone = document.getElementById('acc-matieres');
  if (!zone) return;
  var mats = MATIERES[classeAccueil] || [];
  var html = '';
  for (var i = 0; i < mats.length; i++) {
    var m = mats[i];
    if (m.dispo) {
      html += '<button class="acc-mat" onclick="afficherChapitres(\'' + classeAccueil + '\',\'' + m.id + '\')">' + (m.court || m.nom) + '</button>';
    } else {
      html += '<span class="acc-mat off">' + (m.court || m.nom) + '</span>';
    }
  }
  if (!html) html = '<span class="acc-vide">Bientôt…</span>';
  zone.innerHTML = html;
}

// ---------- Partager Guide (vrai QR + lien) ----------
var GUIDE_URL = 'https://tomainazo2580.github.io/guide/';

function afficherPartage() {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majOnglets('accueil');
  majBarreBas(false);

  var html = '<button class="retour" onclick="afficherAccueil()">← Retour</button>';
  html += '<div class="partage-carte">';
  html += '<div class="partage-titre">Partager Guide</div>';
  html += '<div class="partage-texte">Ton ami scanne ce code avec l\'appareil photo de son téléphone : Guide s\'ouvre dans son navigateur. Tu peux aussi lui envoyer le lien par message.</div>';
  html += '<div class="partage-qr"><img src="icons/qr-guide.png" alt="QR Code Guide" onerror="qrIndispo(this)"></div>';
  html += '<div class="partage-lien">' + GUIDE_URL + '</div>';
  html += '<div class="partage-boutons">';
  html += '<button class="btn-vert" onclick="partagerGuide()">Envoyer le lien</button>';
  html += '<button class="btn-secondaire" onclick="copierGuide()">Copier le lien</button>';
  html += '</div></div>';
  afficher(html);
}

function qrIndispo(img) {
  var p = img.parentNode;
  if (p) p.innerHTML = '<div class="partage-qr-vide">QR indisponible pour le moment.<br>Utilise le lien ci-dessous 👇</div>';
}

function partagerGuide() {
  if (navigator.share) {
    navigator.share({ title: 'Guide', text: 'Guide — Révisions scolaires de la 6e à la Terminale (programme de Madagascar) :', url: GUIDE_URL });
  } else {
    copierGuide();
  }
}

function copierGuide() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(GUIDE_URL).then(function() {
      alert('✅ Lien copié ! Colle-le dans un message.');
    }, function() {
      prompt('Copie ce lien :', GUIDE_URL);
    });
  } else {
    prompt('Copie ce lien :', GUIDE_URL);
  }
}

// ---------- Matieres ----------
function afficherMatieres(classeId) {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majBarreBas(false);
  var mats = MATIERES[classeId] || [];
  var html = '<button class="retour" onclick="afficherAccueil()">← Retour</button>';
  html += '<h2 class="titre-page">🎓 ' + nomClasse(classeId) + '</h2>';
  html += '<div class="liste">';
  for (var i = 0; i < mats.length; i++) {
    var m = mats[i];
    if (m.dispo) {
      html += '<button class="carte" onclick="afficherChapitres(\'' + classeId + '\',\'' + m.id + '\')">' +
        '<span class="carte-icone">' + m.icone + '</span>' +
        '<span class="carte-texte">' + m.nom + '</span>' +
        '<span class="carte-fleche">›</span>' +
        '</button>';
    } else {
      html += '<div class="carte carte-off">' +
        '<span class="carte-icone">' + m.icone + '</span>' +
        '<span class="carte-texte">' + m.nom + '</span>' +
        '<span class="badge-attente">Bientôt</span>' +
        '</div>';
    }
  }
  html += '</div>';
  afficher(html);
}

// ---------- Chapitres ----------
function afficherChapitres(classeId, matiereId) {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majBarreBas(false);
  var chapitres = obtenirChapitres(classeId, matiereId);
  var html = '<button class="retour" onclick="afficherAccueil()">← Retour</button>';
  html += '<h2 class="titre-page">' + iconeMatiere(classeId, matiereId) + ' ' + nomMatiere(classeId, matiereId) + ' — ' + nomClasse(classeId) + '</h2>';

  if (!chapitres || chapitres.length === 0) {
    html += '<div class="vide">📭 Aucun chapitre pour le moment.<br>Reviens bientôt !</div>';
    afficher(html);
    return;
  }

  html += '<div class="liste">';
  for (var i = 0; i < chapitres.length; i++) {
    var ch = chapitres[i];
    html += '<button class="carte" onclick="afficherMenuChapitre(\'' + classeId + '\',\'' + matiereId + '\',' + i + ')">' +
      '<span class="carte-texte">' + ch.titre + '</span>' +
      '<span class="carte-fleche">›</span>' +
      '</button>';
  }
  html += '</div>';
  afficher(html);
}

// ---------- Menu d'un chapitre ----------
function afficherMenuChapitre(classeId, matiereId, index) {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majBarreBas(false);
  var chapitres = obtenirChapitres(classeId, matiereId);
  var ch = chapitres[index];
  var html = '<button class="retour" onclick="afficherChapitres(\'' + classeId + '\',\'' + matiereId + '\')">← Retour</button>';
  html += '<h2 class="titre-page">' + ch.titre + '</h2>';

  html += '<h3 class="titre-section">📖 Leçons</h3>';
  html += '<div class="liste">';
  for (var i = 0; i < ch.lecons.length; i++) {
    html += '<button class="carte" onclick="afficherLecon(\'' + classeId + '\',\'' + matiereId + '\',' + index + ',' + i + ')">' +
      '<span class="numero-lecon">' + (i + 1) + '</span>' +
      '<span class="carte-texte">' + ch.lecons[i].titre + '</span>' +
      '<span class="carte-fleche">›</span>' +
      '</button>';
  }
  html += '</div>';

  html += '<h3 class="titre-section">✏️ Exercices</h3>';
  html += '<button class="carte carte-exercices" onclick="afficherExercices(\'' + classeId + '\',\'' + matiereId + '\',' + index + ')">' +
    '<span class="carte-icone">✏️</span>' +
    '<span class="carte-texte">Faire les exercices</span>' +
    '<span class="badge-nb">' + ch.exercices.length + '</span>' +
    '</button>';

  afficher(html);
}

// ---------- Affichage d'un bloc de lecon ----------
function rendreBloc(bloc) {
  var html = '<div class="bloc bloc-' + bloc.type + '">';

  if (bloc.titre) {
    html += '<div class="bloc-titre">' + bloc.titre + '</div>';
  }

  if (bloc.type === 'schema') {
    html += '<div class="bloc-schema">' + bloc.svg + '</div>';
    if (bloc.legende) {
      html += '<div class="bloc-legende">' + bloc.legende + '</div>';
    }
  } else if (bloc.type === 'tableau') {
    html += '<table class="tableau"><thead><tr>';
    for (var i = 0; i < bloc.entetes.length; i++) {
      html += '<th>' + bloc.entetes[i] + '</th>';
    }
    html += '</tr></thead><tbody>';
    for (var j = 0; j < bloc.lignes.length; j++) {
      html += '<tr>';
      for (var k = 0; k < bloc.lignes[j].length; k++) {
        html += '<td>' + bloc.lignes[j][k] + '</td>';
      }
      html += '</tr>';
    }
    html += '</tbody></table>';
  } else {
    html += '<div class="bloc-texte">' + nl2br(bloc.texte || '') + '</div>';
  }

  html += '</div>';
  return html;
}

// ---------- Une lecon (navigation flottante) ----------
function afficherLecon(classeId, matiereId, indexChapitre, indexLecon) {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majBarreBas(false);
  var chapitres = obtenirChapitres(classeId, matiereId);
  var ch = chapitres[indexChapitre];
  var lecon = ch.lecons[indexLecon];

  var html = '<button class="retour" onclick="afficherMenuChapitre(\'' + classeId + '\',\'' + matiereId + '\',' + indexChapitre + ')">← ' + ch.titre + '</button>';
  html += '<div class="lecon-progression">Leçon ' + (indexLecon + 1) + ' / ' + ch.lecons.length + '</div>';
  html += '<div class="prog-barre"><div class="prog-remplie" style="width:' + Math.round(((indexLecon + 1) / ch.lecons.length) * 100) + '%"></div></div>';
  html += '<h2 class="titre-page">' + lecon.titre + '</h2>';

  for (var j = 0; j < lecon.blocs.length; j++) {
    html += rendreBloc(lecon.blocs[j]);
  }

  html += '<div style="height:110px"></div>';
  afficher(html);

  var nav = document.createElement('div');
  nav.className = 'nav-flottant';
  var bPrec, bSuite;

  if (indexLecon > 0) {
    bPrec = document.createElement('button');
    bPrec.textContent = '‹';
    bPrec.onclick = function() { afficherLecon(classeId, matiereId, indexChapitre, indexLecon - 1); };
  } else {
    bPrec = document.createElement('button');
    bPrec.className = 'nf-vide';
    bPrec.tabIndex = -1;
  }
  nav.appendChild(bPrec);

  var bMenu = document.createElement('button');
  bMenu.className = 'nf-maison';
  bMenu.textContent = '🏠';
  bMenu.onclick = function() { afficherMenuChapitre(classeId, matiereId, indexChapitre); };
  nav.appendChild(bMenu);

  if (indexLecon < ch.lecons.length - 1) {
    bSuite = document.createElement('button');
    bSuite.textContent = '›';
    bSuite.onclick = function() { afficherLecon(classeId, matiereId, indexChapitre, indexLecon + 1); };
  } else {
    bSuite = document.createElement('button');
    bSuite.className = 'nf-exos';
    bSuite.textContent = '✏️';
    bSuite.onclick = function() { afficherExercices(classeId, matiereId, indexChapitre); };
  }
  nav.appendChild(bSuite);

  document.body.appendChild(nav);
}

// ---------- Exercices ----------
function afficherExercices(classeId, matiereId, index) {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majBarreBas(false);
  var chapitres = obtenirChapitres(classeId, matiereId);
  var ch = chapitres[index];

  var html = '<button class="retour" onclick="afficherMenuChapitre(\'' + classeId + '\',\'' + matiereId + '\',' + index + ')">← ' + ch.titre + '</button>';
  html += '<h2 class="titre-page">✏️ Exercices</h2>';
  html += '<div class="conseil-exercices">💡 Essaie chaque exercice sur ton cahier <strong>avant</strong> de regarder la correction.</div>';

  for (var k = 0; k < ch.exercices.length; k++) {
    var ex = ch.exercices[k];
    html += '<div class="bloc-exercice">';
    html += '<div class="exercice-niveau">Exercice ' + (k + 1) + ' — Niveau ' + ex.niveau + ' — ' + ex.points + ' pts</div>';
    html += '<div class="exercice-enonce">' + nl2br(ex.enonce) + '</div>';
    html += '<button class="btn-correction" onclick="demanderCorrection(this)">Voir la correction</button>';
    html += '<div class="confirme cache">';
    html += '<div class="confirme-texte">🤔 As-tu vraiment essayé de résoudre l\'exercice ?</div>';
    html += '<div class="confirme-boutons">';
    html += '<button class="btn-oui" onclick="montrerCorrection(this)">Oui, montrer</button>';
    html += '<button class="btn-non" onclick="cacherConfirmation(this)">Pas encore</button>';
    html += '</div></div>';
    html += '<div class="correction cache">' + nl2br(ex.correction) + '</div>';
    html += '</div>';
  }

  afficher(html);
}

// ---------- Correction en 2 temps ----------
function demanderCorrection(btn) {
  btn.classList.add('cache');
  btn.nextElementSibling.classList.remove('cache');
}

function montrerCorrection(btn) {
  var confirme = btn.parentNode.parentNode;
  confirme.classList.add('cache');
  confirme.nextElementSibling.classList.remove('cache');
}

function cacherConfirmation(btn) {
  var confirme = btn.parentNode.parentNode;
  confirme.classList.add('cache');
  confirme.previousElementSibling.classList.remove('cache');
}

// ---------- Recherche (tolere accents et majuscules) ----------
function afficherRecherche() {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majOnglets('recherche');
  majBarreBas(false);

  var html = '<h2 class="titre-page">🔍 Recherche</h2>';
  html += '<div class="barre-recherche">';
  html += '<span class="icone-loupe">🔍</span>';
  html += '<input type="text" id="champ-recherche" placeholder="Chercher une leçon, un mot..." oninput="rechercher()">';
  html += '</div>';
  html += '<div id="resultats-recherche"></div>';

  afficher(html);

  setTimeout(function() {
    document.getElementById('champ-recherche').focus();
  }, 300);
}

function rechercher() {
  var champ = document.getElementById('champ-recherche');
  var zone = document.getElementById('resultats-recherche');
  var requete = simplifierTexte(champ.value.trim());

  if (requete.length < 2) {
    zone.innerHTML = '';
    return;
  }

  var resultats = [];

  for (var cle in CONTENU) {
    var parties = cle.split('|');
    var classeId = parties[0];
    var matiereId = parties[1];
    var chapitres = CONTENU[cle];

    for (var i = 0; i < chapitres.length; i++) {
      var ch = chapitres[i];
      var titreSimple = simplifierTexte(ch.titre);

      if (titreSimple.indexOf(requete) !== -1) {
        resultats.push({
          type: 'chapitre',
          chemin: nomMatiere(classeId, matiereId) + ' — ' + nomClasse(classeId),
          titre: ch.titre,
          classeId: classeId,
          matiereId: matiereId,
          indexChapitre: i
        });
      }

      for (var j = 0; j < ch.lecons.length; j++) {
        var lecon = ch.lecons[j];
        var titreLecon = simplifierTexte(lecon.titre);

        if (titreLecon.indexOf(requete) !== -1) {
          resultats.push({
            type: 'lecon',
            chemin: ch.titre + ' — ' + nomMatiere(classeId, matiereId),
            titre: lecon.titre,
            classeId: classeId,
            matiereId: matiereId,
            indexChapitre: i,
            indexLecon: j
          });
        } else {
          var trouveDansBlocs = false;
          for (var k = 0; k < lecon.blocs.length; k++) {
            var bloc = lecon.blocs[k];
            var texte = simplifierTexte((bloc.titre || '') + ' ' + (bloc.texte || ''));
            if (texte.indexOf(requete) !== -1) {
              trouveDansBlocs = true;
              break;
            }
          }
          if (trouveDansBlocs) {
            resultats.push({
              type: 'lecon',
              chemin: ch.titre + ' — ' + nomMatiere(classeId, matiereId),
              titre: lecon.titre,
              classeId: classeId,
              matiereId: matiereId,
              indexChapitre: i,
              indexLecon: j
            });
          }
        }
      }
    }
  }

  if (resultats.length === 0) {
    zone.innerHTML = '<div class="vide">Aucun résultat pour « ' + champ.value + ' »<br><small>Essaye sans accent ni majuscule</small></div>';
    return;
  }

  var html = '';
  for (var r = 0; r < resultats.length; r++) {
    var res = resultats[r];
    html += '<div class="resultat-recherche">';
    if (res.type === 'chapitre') {
      html += '<button class="carte" onclick="afficherMenuChapitre(\'' + res.classeId + '\',\'' + res.matiereId + '\',' + res.indexChapitre + ')">';
    } else {
      html += '<button class="carte" onclick="afficherLecon(\'' + res.classeId + '\',\'' + res.matiereId + '\',' + res.indexChapitre + ',' + res.indexLecon + ')">';
    }
    html += '<span class="carte-texte">' + res.titre + '</span>';
    html += '<span class="carte-fleche">›</span>';
    html += '</button>';
    html += '<div class="resultat-chemin">' + res.chemin + '</div>';
    html += '</div>';
  }
  zone.innerHTML = html;
}

// ---------- Mes notes ----------
function afficherNotes() {
  if (verrouExamen()) { afficherVerrouillage(); return; }
  majOnglets('notes');
  majBarreBas(false);

  var notes = localStorage.getItem('guide-notes-perso') || '';
  var html = '<h2 class="titre-page">📒 Mes notes</h2>';
  html += '<div class="bloc bloc-definition">';
  html += '<div class="bloc-titre">✍️ Mes notes personnelles</div>';
  html += '<textarea id="notes-perso" class="notes-textarea" placeholder="Écris ici tes notes, rappels, astuces à retenir..." oninput="sauverNotesPerso()">' + echapperHtml(notes) + '</textarea>';
  html += '</div>';
  html += '<h3 class="titre-section">🎓 Mes examens</h3>';
  html += '<div id="notes-examens"></div>';

  afficher(html);

  if (typeof afficherHistoriqueExamens === 'function') {
    afficherHistoriqueExamens('notes-examens');
  }
}

function sauverNotesPerso() {
  localStorage.setItem('guide-notes-perso', document.getElementById('notes-perso').value);
}

function echapperHtml(t) {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ---------- Reglages ----------
function afficherReglages() {
  if (verrouExamen()) {
    afficherVerrouillage();
    return;
  }

  majOnglets('reglages');
  majBarreBas(false);

  var sombre = localStorage.getItem('guide-theme') === 'sombre';

  var html = '<h2 class="titre-page">⚙️ Réglages</h2>';

  // Styles réservés à cette page : tout passe par les variables, donc le
  // mode sombre change les couleurs tout seul (les .bloc-texte des leçons
  // ont une couleur fixe : on ne les utilise pas ici).
  html += '<style>';
  html += '.reg-carte { background: var(--carte); border: 1px solid var(--bordure); border-radius: 12px; padding: 12px 14px; margin-bottom: 10px; }';
  html += '.reg-ligne { display: flex; justify-content: space-between; align-items: center; gap: 10px; }';
  html += '.reg-nom { font-weight: 700; font-size: 15px; color: var(--texte); }';
  html += '.reg-date { font-size: 13px; font-weight: 700; color: #15803d; white-space: nowrap; }';
  html += 'body.sombre .reg-date { color: #4ade80; }';
  html += '.reg-vide { font-size: 14px; color: var(--texte); }';
  html += '.reg-note { background: var(--carte); border: 1px solid var(--bordure); border-left: 4px solid #f59e0b; border-radius: 10px; padding: 10px 12px; font-size: 13px; line-height: 1.5; color: var(--texte); margin-bottom: 10px; }';
  html += '.reg-id { font-size: 17px; font-weight: 800; letter-spacing: 1px; color: var(--texte); overflow-wrap: anywhere; }';
  html += '.reg-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; padding: 8px 12px; border-radius: 10px; border: none; background: #1e3a5f; color: #fff; font-size: 14px; font-weight: 700; text-align: center; text-decoration: none; cursor: pointer; }';
  html += '.reg-btn-secondaire { background: transparent; border: 1px solid var(--bordure); color: var(--texte); }';
  html += '.reg-btns { display: flex; flex-wrap: wrap; gap: 8px; }';
  html += '.reg-btns .reg-btn { flex: 1 1 130px; }';
  html += '.reg-aide { font-size: 12px; line-height: 1.5; color: var(--texte-doux); margin-top: 7px; }';
  html += '.reg-propos { font-size: 15px; line-height: 1.5; color: var(--texte); }';
  html += '.reg-version { font-size: 12px; color: var(--texte-doux); margin-top: 6px; }';
  html += '</style>';

  // Mes accès premium : regroupés PAR CLASSE (v3.12, demande de Binou).
  // Avant : une ligne par matière — dès qu'une classe entière était
  // débloquée, la liste devenait interminable. Maintenant : une ligne
  // par classe et par date (« 2nde — toutes les matières — jusqu'au … »).
  html += '<h3 class="titre-section">Mes accès premium</h3>';

  var acces = lireAccesGuide();
  var lignes = '';
  for (var i = 0; i < CLASSES.length; i++) {
    var cidClasse = CLASSES[i].id;
    var matsClasse = MATIERES[cidClasse] || [];
    var nbDispo = 0;
    for (var k = 0; k < matsClasse.length; k++) {
      if (matsClasse[k].dispo) nbDispo++;
    }
    var parDate = {};
    for (var j = 0; j < matsClasse.length; j++) {
      var cleAcces = cidClasse + '|' + matsClasse[j].id;
      var entreeAcces = acces[cleAcces];
      if (entreeAcces && typeof entreeAcces === 'object' &&
          typeof entreeAcces.expiration === 'number' &&
          Date.now() < entreeAcces.expiration) {
        if (!parDate[entreeAcces.expiration]) {
          parDate[entreeAcces.expiration] = [];
        }
        parDate[entreeAcces.expiration].push(matsClasse[j]);
      }
    }
    var lesDates = Object.keys(parDate);
    for (var d = 0; d < lesDates.length; d++) {
      var lesMatieres = parDate[lesDates[d]];
      var finAcces = new Date(Number(lesDates[d]));
      var quoiAcces = (nbDispo > 0 && lesMatieres.length >= nbDispo)
        ? 'toutes les matières'
        : lesMatieres.map(function (mAcces) {
            return echapperHtml(mAcces.court || mAcces.nom);
          }).join(', ');
      lignes += '<div class="reg-carte reg-ligne">' +
        '<span class="reg-nom">' + echapperHtml(nomClasse(cidClasse)) +
        ' — ' + quoiAcces + '</span>' +
        '<span class="reg-date">jusqu\'au ' +
        finAcces.getDate() + '/' + (finAcces.getMonth() + 1) + '/' +
        finAcces.getFullYear() + '</span></div>';
    }
  }
  if (lignes) {
    html += lignes;
  } else {
    html += '<div class="reg-carte">';
    html += '<div class="reg-vide">Aucun accès pour le moment.</div>';
    html += '<div class="reg-aide">Touche une matière verrouillée 🔒 ';
    html += 'pour voir le prix et demander un accès.</div>';
    html += '</div>';
  }
  html += '<div class="reg-note">⚠️ Tes accès sont liés à cet appareil. ';
  html += 'Si tu changes de téléphone ou effaces les données, écris-nous ';
  html += 'sur Tsiky avec ton ID : on te redonne l\'accès.</div>';

  // Ton identifiant : l'élève le retrouve ici sans passer par le paiement.
  var id = obtenirIdAppareil();
  html += '<h3 class="titre-section">Ton identifiant</h3>';
  html += '<div class="reg-carte reg-ligne">';
  html += '<span class="reg-id" id="reg-id">' + echapperHtml(id) + '</span>';
  html += '<button class="reg-btn" type="button" id="reg-copier" ';
  html += 'onclick="copierIdReglages(this)">Copier</button>';
  html += '</div>';
  html += '<div class="reg-aide">À envoyer avec ta demande de paiement.</div>';

  // Besoin d'aide : un seul canal depuis v3.12 — Tsiky. Le SMS et le
  // numéro répété sont retirés (décision de Binou : fini les explications).
  html += '<h3 class="titre-section">Besoin d\'aide ?</h3>';
  html += '<div class="reg-carte">';
  html += '<div class="reg-btns">';
  html += '<a class="reg-btn" ';
  html += 'href="https://tomainazo2580.github.io/tsiky/">💬 Écrire sur Tsiky</a>';
  html += '</div>';
  html += '</div>';

  // Affichage.
  html += '<h3 class="titre-section">Affichage</h3>';
  html += '<div class="reglage-ligne">';
  html += '<span>🌙 Mode sombre</span>';
  html += '<button class="switch' + (sombre ? ' on' : '') + '" ';
  html += 'type="button" onclick="basculerTheme()" ';
  html += 'aria-label="Activer ou désactiver le mode sombre" ';
  html += 'aria-pressed="' + (sombre ? 'true' : 'false') + '">';
  html += '<span class="switch-pastille"></span>';
  html += '</button></div>';

  // À propos : la version aide à vérifier un téléphone d'élève.
  html += '<h3 class="titre-section">ℹ️ À propos</h3>';
  html += '<div class="reg-carte reg-propos">';
  html += '<strong>Guide</strong> — Leçons et exercices corrigés, ';
  html += 'de la 6e à la Terminale.';
  html += '<div class="reg-version">Guide ' + APP_VERSION + '</div>';
  html += '</div>';

  afficher(html);
}

// Copie l'identifiant depuis les réglages (clipboard + repli ancien).
function copierIdReglages(bouton) {
  var texte = document.getElementById('reg-id').textContent;
  function fait(ok) {
    bouton.textContent = ok ? '✓ Copié' : 'Copie impossible';
    setTimeout(function () {
      bouton.textContent = 'Copier';
    }, 1600);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texte).then(function () {
      fait(true);
    }, function () {
      fait(false);
    });
  } else {
    var champ = document.createElement('textarea');
    champ.value = texte;
    document.body.appendChild(champ);
    champ.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(champ);
    fait(ok);
  }
}
// ---------- Utilitaires ----------
function afficher(html) {
  var ancien = document.querySelector('.nav-flottant');
  if (ancien) ancien.remove();
  ecran.innerHTML = html;
  window.scrollTo(0, 0);
  ecran.scrollTop = 0;
}

function nl2br(texte) {
  return texte.replace(/\n/g, '<br>');
}

function obtenirChapitres(classeId, matiereId) {
  return CONTENU[classeId + '|' + matiereId] || [];
}

function nomClasse(id) {
  for (var i = 0; i < CLASSES.length; i++) if (CLASSES[i].id === id) return CLASSES[i].nom;
  return id;
}

function nomCourtClasse(id) {
  var courts = { '6e': '6e', '5e': '5e', '4e': '4e', '3e': '3e', '2nde': '2nde', '1ere': '1ère', 'term': 'T' };
  return courts[id] || id;
}

function nomMatiere(classeId, matiereId) {
  var mats = MATIERES[classeId] || [];
  for (var i = 0; i < mats.length; i++) if (mats[i].id === matiereId) return mats[i].nom;
  return matiereId;
}

function iconeMatiere(classeId, matiereId) {
  var mats = MATIERES[classeId] || [];
  for (var i = 0; i < mats.length; i++) if (mats[i].id === matiereId) return mats[i].icone;
  return '📚';
}

function majOnglets(onglet) {
  var btns = document.querySelectorAll('.barre-bas button');
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.remove('actif');
  }
  var cible = document.getElementById('btn-' + onglet);
  if (cible) cible.classList.add('actif');
}

// ---------- Demarrage ----------
appliquerTheme();
afficherAccueil();
// ===== GUIDE - Paiement et déblocage =====
// La page de paiement elle-même (afficherPaiement) vit maintenant dans
// js/paywall.js, chargée après app.js : c'est elle qui gagne. Ici restent
// le bouton « Débloquer » et le contrôle des chapitres payants.

function validerCodePaiement(classeId, matiereId) {
  var champ = document.getElementById('code-deblocage');
  var message = document.getElementById('message-deblocage');
  var resultat = activerCodeGuide(champ.value, classeId, matiereId);

  if (!resultat.ok) {
    message.textContent = '❌ ' + resultat.message;
    return;
  }

  alert('✅ Matière débloquée !');
  afficherChapitres(classeId, matiereId);
}
// Vérifie si un chapitre est payant et non débloqué.
function chapitreVerrouille(classeId, matiereId, index) {
  var liste = CHAPITRES_PAYANTS[classeId + '|' + matiereId] || [];
  return liste.indexOf(index + 1) !== -1 &&
    !estPremium(classeId, matiereId);
}
