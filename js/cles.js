// ===== GUIDE - Déblocage par appareil, classe et matière =====
// v2.02 (01/12/2026) : les codes de restauration marchent aussi pour les
// mois PASSÉS récents (jusqu'à 6 mois en arrière). Avant, si l'élève payait
// fin novembre et que Binou envoyait le code début décembre, le code était
// refusé — c'est corrigé. Tout le reste est inchangé.
// Accès premium : un an à partir de l'activation.
// Code de restauration : jusqu'à la fin d'un mois précis.
var GUIDE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

// L'identifiant reste enregistré dans le navigateur.
function obtenirIdAppareil() {
  var id = localStorage.getItem('guide_appareil_id');
  if (id) return id;
  var caracteres = '';
  var nombres = new Uint32Array(8);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(nombres);
    for (var i = 0; i < nombres.length; i++) {
      caracteres += GUIDE_ALPHABET.charAt(
        nombres[i] % GUIDE_ALPHABET.length
      );
    }
  } else {
    for (var j = 0; j < 8; j++) {
      caracteres += GUIDE_ALPHABET.charAt(
        Math.floor(Math.random() * GUIDE_ALPHABET.length)
      );
    }
  }
  id = 'GID-' + caracteres.slice(0, 4) + '-' + caracteres.slice(4);
  localStorage.setItem('guide_appareil_id', id);
  return id;
}

function calculerCodeGuide(id, classeId, matiereId) {
  var texte = id + '|' + classeId + '|' + matiereId + '|premium';
  var h = 13;
  for (var i = 0; i < texte.length; i++) {
    h = (h * 33 + texte.charCodeAt(i)) % 1000000;
  }
  h = (h * 7 + 20260) % 1000000;
  var code = String(h).padStart(6, '0');
  return code.slice(0, 3) + '-' + code.slice(3);
}

// Code de restauration : accès jusqu'à la fin du mois demandé.
function calculerCodeGuideFin(id, classeId, matiereId, anneeMois) {
  var texte = id + '|' + classeId + '|' + matiereId +
    '|premium|fin:' + anneeMois;
  var h = 13;
  for (var i = 0; i < texte.length; i++) {
    h = (h * 33 + texte.charCodeAt(i)) % 1000000;
  }
  h = (h * 7 + 20260) % 1000000;
  var code = String(h).padStart(6, '0');
  return code.slice(0, 3) + '-' + code.slice(3);
}

function normaliserCodeGuide(code) {
  return String(code || '').replace(/[\s-]/g, '');
}

function lireAccesGuide() {
  try {
    var acces = JSON.parse(localStorage.getItem('guide_cles') || '{}');
    return acces && typeof acces === 'object' ? acces : {};
  } catch (e) {
    return {};
  }
}

// Vérifie si l'accès à cette matière est encore valable.
function estPremium(classeId, matiereId) {
  var acces = lireAccesGuide();
  var cle = classeId + '|' + matiereId;
  var entree = acces[cle];
  // Les anciens accès de test ne contiennent pas de date.
  // Leur année commence lors de leur première vérification
  // après cette mise à jour.
  if (entree === 'premium') {
    var expiration = new Date();
    expiration.setFullYear(expiration.getFullYear() + 1);
    entree = { expiration: expiration.getTime() };
    acces[cle] = entree;
    localStorage.setItem('guide_cles', JSON.stringify(acces));
  }
  return !!(
    entree &&
    typeof entree === 'object' &&
    typeof entree.expiration === 'number' &&
    Date.now() < entree.expiration
  );
}

// Vérifie et active le code pour la classe et la matière choisies.
function activerCodeGuide(code, classeId, matiereId) {
  var saisie = normaliserCodeGuide(code);
  if (!/^\d{6}$/.test(saisie)) {
    return { ok: false, message: 'Le code doit contenir 6 chiffres.' };
  }
  var id = obtenirIdAppareil();
  var acces = lireAccesGuide();
  var cle = classeId + '|' + matiereId;
  var entree = acces[cle];

  // Code classique : ouvre une année complète.
  var attendu = normaliserCodeGuide(
    calculerCodeGuide(id, classeId, matiereId)
  );
  if (saisie === attendu) {
    if (estPremium(classeId, matiereId)) {
      return { ok: true };
    }
    // Un code déjà activé ne rouvre pas une nouvelle année :
    // la réactivation passe par un code de restauration.
    if (entree) {
      return {
        ok: false,
        message: 'Ce code a déjà été utilisé. ' +
          'Contacte-nous pour réactiver ton accès.'
      };
    }
    var expiration = new Date();
    expiration.setFullYear(expiration.getFullYear() + 1);
    acces[cle] = { expiration: expiration.getTime() };
    localStorage.setItem('guide_cles', JSON.stringify(acces));
    return { ok: true };
  }

  // Code de restauration : jusqu'à la fin d'un mois précis.
  // v2.02 : on scanne aussi les 6 mois passés (un code donné pour un
  // mois qui vient de finir doit quand même marcher).
  var aujourdhui = new Date();
  for (var m = -6; m <= 24; m++) {
    var mois = new Date(
      aujourdhui.getFullYear(),
      aujourdhui.getMonth() + m,
      1
    );
    var anneeMois = mois.getFullYear() + '-' +
      ('0' + (mois.getMonth() + 1)).slice(-2);
    var attenduFin = normaliserCodeGuide(
      calculerCodeGuideFin(id, classeId, matiereId, anneeMois)
    );
    if (saisie === attenduFin) {
      if (estPremium(classeId, matiereId)) {
        return { ok: true };
      }
      var fin = new Date(
        mois.getFullYear(),
        mois.getMonth() + 1,
        0,
        23,
        59,
        59
      );
      // v2.02 : un code dont le mois est DÉJÀ TERMINÉ ne débloque rien —
      // on le refuse avec un message clair (avant : « code incorrect »,
      // l'élève ne comprenait pas pourquoi).
      if (fin.getTime() <= Date.now()) {
        var jourFin = fin.getDate();
        var moisFin = fin.getMonth() + 1;
        return {
          ok: false,
          message: 'Ce code était valable jusqu\'au ' + jourFin + '/' +
            moisFin + '/' + fin.getFullYear() + ', qui est passé. ' +
            'Contacte-nous pour recevoir un nouveau code.'
        };
      }
      acces[cle] = { expiration: fin.getTime() };
      localStorage.setItem('guide_cles', JSON.stringify(acces));
      return { ok: true };
    }
  }

  return { ok: false, message: 'Code incorrect pour cette matière.' };
}
