enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch6",
    titre: "Chapitre 6 : Mouvement d’un projectile",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch6-l1",
        titre: "Leçon 1 : Modéliser le mouvement",
        blocs: [
          {
            type: "introduction",
            titre: "Un mouvement dans un plan",
            texte: "Une balle lancée ou un objet projeté décrit une trajectoire sous l’effet de la pesanteur et, dans une situation réelle, de la résistance de l’air.\n\nNous étudions ici un modèle simplifié : le projectile est assimilé à un point matériel, la résistance de l’air est négligée et le champ de pesanteur est uniforme."
          },
          {
            type: "definition",
            titre: "Référentiel et axes",
            texte: "On travaille dans un référentiel terrestre supposé galiléen. On choisit un axe Ox horizontal et un axe Oy vertical orienté vers le haut.\n\nDans ce repère, le vecteur pesanteur est g = −g j, où g est une valeur positive, exprimée en m/s²."
          },
          {
            type: "texte",
            titre: "Accélération du projectile",
            texte: "Après le lancement, si l’on néglige l’air, la seule force exercée sur le projectile est son poids P = mg.\n\nLa deuxième loi de Newton donne ma = mg, donc a = g. Dans le repère choisi :\n\naₓ = 0 ; aᵧ = −g.\n\nL’accélération est verticale vers le bas pendant tout le mouvement, aussi bien à la montée qu’à la descente."
          },
          {
            type: "schema",
            titre: "Trajectoire et vitesse initiale",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 240'><defs><marker id='sp6-fleche1' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0 0 L6 3 L0 6 Z' fill='#334155'/></marker></defs><line x1='45' y1='195' x2='390' y2='195' stroke='#334155' stroke-width='2' marker-end='url(#sp6-fleche1)'/><line x1='45' y1='195' x2='45' y2='20' stroke='#334155' stroke-width='2' marker-end='url(#sp6-fleche1)'/><path d='M45 195 Q190 -65 350 195' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='45' y1='195' x2='115' y2='132' stroke='#dc2626' stroke-width='3' marker-end='url(#sp6-fleche1)'/><line x1='200' y1='70' x2='200' y2='120' stroke='#16a34a' stroke-width='3' marker-end='url(#sp6-fleche1)'/><text x='117' y='130' font-size='14'>v₀</text><text x='208' y='108' font-size='14'>g</text><text x='393' y='199' font-size='14'>x</text><text x='28' y='20' font-size='14'>y</text><text x='25' y='214' font-size='14'>O</text></svg>",
            legende: "La trajectoire est représentée pour un lancement oblique depuis O. La pesanteur est dirigée vers le bas en tout point."
          },
          {
            type: "remarque",
            titre: "Domaine de validité",
            texte: "Le modèle sans résistance de l’air est une approximation. Dans la réalité, l’air peut modifier la trajectoire, notamment pour un objet léger ou se déplaçant rapidement."
          }
        ]
      },

      {
        id: "tle-sp-ch6-l2",
        titre: "Leçon 2 : Équations horaires",
        blocs: [
          {
            type: "definition",
            titre: "Conditions initiales",
            texte: "À t = 0, le projectile part du point M₀(x₀ ; y₀) avec une vitesse initiale v₀ faisant un angle α avec l’horizontale.\n\nSes composantes initiales sont :\n\nv₀ₓ = v₀ cos α ;\nv₀ᵧ = v₀ sin α."
          },
          {
            type: "texte",
            titre: "Vitesse et position",
            texte: "Puisque aₓ = 0 et aᵧ = −g, on obtient :\n\nvₓ(t) = v₀ cos α ;\nvᵧ(t) = v₀ sin α − gt.\n\nEn utilisant la position initiale :\n\nx(t) = x₀ + v₀ cos α × t ;\ny(t) = y₀ + v₀ sin α × t − ½gt²."
          },
          {
            type: "schema",
            titre: "Décomposition de la vitesse initiale",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 390 220'><defs><marker id='sp6-fleche2' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0 0 L6 3 L0 6 Z' fill='#334155'/></marker></defs><line x1='50' y1='175' x2='325' y2='175' stroke='#334155' stroke-width='2' marker-end='url(#sp6-fleche2)'/><line x1='50' y1='175' x2='50' y2='25' stroke='#334155' stroke-width='2' marker-end='url(#sp6-fleche2)'/><line x1='50' y1='175' x2='230' y2='65' stroke='#dc2626' stroke-width='3' marker-end='url(#sp6-fleche2)'/><line x1='50' y1='175' x2='230' y2='175' stroke='#2563eb' stroke-width='3' marker-end='url(#sp6-fleche2)'/><line x1='230' y1='175' x2='230' y2='65' stroke='#16a34a' stroke-width='3' marker-end='url(#sp6-fleche2)'/><path d='M100 175 A50 50 0 0 0 93 149' fill='none' stroke='#64748b'/><text x='140' y='105' font-size='14'>v₀</text><text x='135' y='195' font-size='14'>v₀ cos α</text><text x='238' y='120' font-size='14'>v₀ sin α</text><text x='105' y='162' font-size='14'>α</text><text x='330' y='180' font-size='14'>x</text><text x='34' y='25' font-size='14'>y</text></svg>",
            legende: "La vitesse initiale est la somme de ses composantes horizontale et verticale."
          },
          {
            type: "exemple",
            titre: "Un lancement oblique",
            texte: "Un projectile part de O avec v₀ = 20 m/s sous un angle de 30° au-dessus de l’horizontale. On prend g = 10 m/s².\n\nv₀ₓ = 20 cos 30° = 10√3 m/s et v₀ᵧ = 20 sin 30° = 10 m/s.\n\nAinsi :\nx(t) = 10√3 t ;\ny(t) = 10t − 5t²."
          },
          {
            type: "methode",
            titre: "Établir les équations",
            texte: "1. Choisir le repère et relever x₀, y₀, v₀ et α.\n2. Décomposer la vitesse initiale.\n3. Écrire aₓ = 0 et aᵧ = −g.\n4. En déduire les composantes de la vitesse, puis les positions, en utilisant les conditions initiales.\n5. Préciser l’intervalle de temps étudié, par exemple jusqu’au contact avec le sol."
          }
        ]
      },

      {
        id: "tle-sp-ch6-l3",
        titre: "Leçon 3 : Trajectoire, sommet et portée",
        blocs: [
          {
            type: "definition",
            titre: "Équation de la trajectoire",
            texte: "Si v₀ cos α ≠ 0, on peut éliminer le temps :\n\nt = (x − x₀)/(v₀ cos α).\n\nEn remplaçant dans y(t), on obtient :\n\ny = y₀ + (tan α)(x − x₀) − g(x − x₀)²/[2v₀² cos² α].\n\nLa trajectoire est une portion de parabole. Si la vitesse horizontale initiale est nulle, cette formule ne s’applique pas : le mouvement est vertical."
          },
          {
            type: "methode",
            titre: "Trouver le sommet",
            texte: "Pour un lancement avec v₀ᵧ > 0, le sommet est atteint lorsque la vitesse verticale s’annule :\n\nvᵧ(tS) = 0, donc tS = v₀ᵧ/g.\n\nOn remplace ensuite tS dans y(t) pour obtenir l’altitude maximale. Au sommet, la vitesse n’est pas forcément nulle : sa composante horizontale reste constante."
          },
          {
            type: "definition",
            titre: "Portée sur un terrain horizontal",
            texte: "Pour un projectile lancé avec 0° < α < 90° et retombant à son altitude de départ, sans rencontrer d’obstacle :\n\nT = 2v₀ sin α/g ;\nR = v₀² sin(2α)/g.\n\nT est la durée entre le départ et le retour à l’altitude initiale ; R est le déplacement horizontal correspondant. Ces formules ne s’appliquent pas directement si l’altitude d’arrivée est différente."
          },
          {
            type: "exemple",
            titre: "Sommet et portée",
            texte: "Pour v₀ = 20 m/s, α = 30° et g = 10 m/s² :\n\nv₀ᵧ = 10 m/s, donc tS = 10/10 = 1 s.\nLa hauteur maximale au-dessus du départ vaut y(1) = 10 − 5 = 5 m.\n\nSi le projectile retombe à son altitude de départ, T = 2 s et R = v₀ₓT = 10√3 × 2 = 20√3 m, soit environ 34,6 m."
          },
          {
            type: "remarque",
            titre: "Chercher le bon instant",
            texte: "L’équation y(t) = y₀ possède souvent deux solutions : t = 0 correspond au départ, tandis que l’autre solution positive correspond au retour. Il faut retenir l’instant demandé dans le contexte."
          }
        ]
      },

      {
        id: "tle-sp-ch6-l4",
        titre: "Leçon 4 : Lancement horizontal et énergie",
        blocs: [
          {
            type: "definition",
            titre: "Lancement horizontal",
            texte: "Si un projectile est lancé horizontalement depuis la hauteur h, avec x₀ = 0, y₀ = h et une vitesse initiale de norme v₀ :\n\nx(t) = v₀t ;\ny(t) = h − ½gt².\n\nLa vitesse horizontale reste constante, tandis que la vitesse verticale est vᵧ(t) = −gt."
          },
          {
            type: "exemple",
            titre: "Temps de chute et distance horizontale",
            texte: "Un projectile est lancé horizontalement depuis une hauteur de 20 m à 5 m/s. On prend g = 10 m/s² et le sol à y = 0.\n\nLe contact avec le sol vérifie 0 = 20 − 5t², donc t = 2 s, en retenant la solution positive.\n\nLa distance horizontale parcourue est x(2) = 5 × 2 = 10 m."
          },
          {
            type: "texte",
            titre: "Approche énergétique",
            texte: "Dans le modèle sans résistance de l’air, seul le poids travaille après le lancement. L’énergie mécanique se conserve :\n\n½mv² + mgy = constante.\n\nEntre les points A et B :\n\nvB² = vA² + 2g(yA − yB).\n\nCette relation donne la norme de la vitesse, mais pas à elle seule sa direction."
          },
          {
            type: "methode",
            titre: "Résoudre un problème de projectile",
            texte: "1. Dessiner le repère, le point de départ et la vitesse initiale.\n2. Préciser les hypothèses et calculer les composantes initiales.\n3. Écrire les équations horaires.\n4. Traduire la question : y = altitude du sol pour l’impact, ou vᵧ = 0 pour le sommet.\n5. Garder les solutions compatibles avec le temps et la situation physique.\n6. Conclure avec les unités et vérifier les ordres de grandeur."
          },
          {
            type: "remarque",
            titre: "Vitesse à l’impact",
            texte: "Pour calculer la norme de la vitesse à l’impact, on peut utiliser v = √(vₓ² + vᵧ²). Il faut d’abord déterminer les deux composantes au même instant."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Dans le modèle sans résistance de l’air, donner les composantes de l’accélération d’un projectile si l’axe y est vertical vers le haut.",
        correction: "La seule force est le poids. L’accélération est celle de la pesanteur : aₓ = 0 et aᵧ = −g."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un projectile est lancé à 10 m/s sous un angle de 30° au-dessus de l’horizontale. Calculer la composante verticale initiale.",
        correction: "v₀ᵧ = v₀ sin 30° = 10 × 0,5 = 5 m/s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un projectile est lancé horizontalement. Quelle est sa vitesse verticale initiale ?",
        correction: "La vitesse initiale est horizontale : sa composante verticale vaut v₀ᵧ = 0 m/s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Au sommet de la trajectoire d’un lancement oblique, quelle est la composante verticale de la vitesse ? L’accélération est-elle nulle ?",
        correction: "Au sommet, vᵧ = 0. L’accélération n’est pas nulle : elle reste dirigée vers le bas et vaut aᵧ = −g."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "En l’absence de résistance de l’air, comment évolue la composante horizontale de la vitesse ?",
        correction: "Comme aₓ = 0, la composante horizontale vₓ reste constante pendant le vol."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un projectile part de O avec v₀ₓ = 6 m/s et v₀ᵧ = 8 m/s. Prendre g = 10 m/s². Donner ses équations horaires.",
        correction: "x₀ = y₀ = 0, donc x(t) = 6t et y(t) = 8t − ½ × 10t² = 8t − 5t², en unités SI."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un projectile est lancé avec une composante verticale initiale de 15 m/s. Calculer l’instant du sommet avec g = 10 m/s².",
        correction: "Au sommet, vᵧ = 15 − 10t = 0. Donc tS = 15/10 = 1,5 s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un projectile est lancé horizontalement à 4 m/s depuis une hauteur de 5 m. Calculer le temps nécessaire pour atteindre le sol avec g = 10 m/s².",
        correction: "La hauteur est y(t) = 5 − 5t². Au sol, 0 = 5 − 5t², donc t² = 1. On retient t = 1 s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans la situation précédente, un projectile est lancé horizontalement à 4 m/s depuis 5 m de hauteur, avec g = 10 m/s². Calculer sa distance horizontale jusqu’au sol.",
        correction: "Le temps de chute vérifie 0 = 5 − 5t², donc t = 1 s. La distance horizontale vaut x = v₀t = 4 × 1 = 4 m."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un projectile part de O avec x(t) = 4t et y(t) = 6t − 5t². Déterminer sa position à t = 1 s.",
        correction: "x(1) = 4 m et y(1) = 6 − 5 = 1 m. Sa position est donc M(4 ; 1), en mètres."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un projectile a pour composantes de vitesse vₓ = 6 m/s et vᵧ = −8 m/s à un instant donné. Calculer la norme de sa vitesse.",
        correction: "v = √(vₓ² + vᵧ²) = √(6² + (−8)²) = √100 = 10 m/s."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un projectile part de O avec x(t) = 5t et y(t) = 10t − 5t². Déterminer l’équation de sa trajectoire.",
        correction: "De x = 5t, on tire t = x/5. En remplaçant : y = 10(x/5) − 5(x/5)² = 2x − x²/5. La trajectoire est une portion de parabole, pour les valeurs de x correspondant à la durée du vol."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un projectile est lancé horizontalement à 6 m/s depuis une hauteur de 20 m. Avec g = 10 m/s², calculer les composantes et la norme de sa vitesse juste avant l’impact.",
        correction: "Le temps de chute vérifie 0 = 20 − 5t², donc t = 2 s. La composante horizontale reste vₓ = 6 m/s. À l’impact, vᵧ = −gt = −20 m/s. La norme vaut √(6² + (−20)²) = √436 = 2√109 ≈ 20,9 m/s."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse. Un projectile part de O avec v₀ₓ = 12 m/s et v₀ᵧ = 10 m/s. Il retombe sur un sol horizontal à l’altitude de départ. On néglige l’air et on prend g = 10 m/s². 1. Donner les équations horaires. 2. Déterminer l’instant et la hauteur du sommet. 3. Calculer la durée du vol et la portée.",
        correction: "1. x(t) = 12t et y(t) = 10t − 5t².\n2. vᵧ(t) = 10 − 10t. Elle s’annule à tS = 1 s. La hauteur maximale est y(1) = 10 − 5 = 5 m.\n3. Au retour au sol, y(t) = 0, soit t(10 − 5t) = 0. La solution après le départ est T = 2 s. La portée vaut R = x(2) = 12 × 2 = 24 m."
      }
    ]
  }
]);
