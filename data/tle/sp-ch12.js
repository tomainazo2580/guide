enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch12",
    titre: "Chapitre 12 : Champ magnétique et force de Laplace",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch12-l1",
        titre: "Leçon 1 : Le champ magnétique",
        blocs: [
          {
            type: "introduction",
            titre: "Aimants et courants électriques",
            texte: "Un aimant peut attirer certains objets et orienter une boussole. Un courant électrique peut également produire un champ magnétique. Pour décrire ces phénomènes, on associe à chaque point de l’espace un vecteur champ magnétique, noté B."
          },
          {
            type: "definition",
            titre: "Vecteur champ magnétique",
            texte: "Le champ magnétique B est une grandeur vectorielle. Sa valeur s’exprime en teslas (T). En un point, une petite aiguille aimantée libre de tourner s’aligne approximativement sur le champ : son pôle nord indique le sens de B."
          },
          {
            type: "texte",
            titre: "Lignes de champ",
            texte: "Une ligne de champ est orientée dans le sens du vecteur B, auquel elle est tangente en chaque point. À l’extérieur d’un aimant droit, les lignes vont du pôle nord vers le pôle sud. Elles se referment à travers l’aimant : ce sont des lignes fermées."
          },
          {
            type: "schema",
            titre: "Champ à l’extérieur d’un aimant droit",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 210'><rect x='120' y='85' width='100' height='40' fill='#ef4444' stroke='#374151'/><rect x='220' y='85' width='100' height='40' fill='#3b82f6' stroke='#374151'/><text x='162' y='111' font-size='20' fill='white'>N</text><text x='263' y='111' font-size='20' fill='white'>S</text><path d='M 120 100 C 55 30 385 30 320 100' fill='none' stroke='#16a34a' stroke-width='2'/><path d='M 225 48 L 213 42 L 213 54 Z' fill='#16a34a'/><path d='M 120 110 C 55 180 385 180 320 110' fill='none' stroke='#16a34a' stroke-width='2'/><path d='M 225 162 L 213 156 L 213 168 Z' fill='#16a34a'/><text x='100' y='200' font-size='15'>À l’extérieur : de N vers S</text></svg>",
            legende: "Les flèches indiquent le sens du champ à l’extérieur de l’aimant. Le dessin représente seulement quelques lignes de champ."
          },
          {
            type: "remarque",
            titre: "Mesure et superposition",
            texte: "Un teslamètre permet de mesurer le champ magnétique. Lorsque plusieurs sources sont présentes, le champ total en un point est la somme vectorielle des champs créés par chaque source. Le champ terrestre peut notamment influencer une mesure."
          },
          {
            type: "exemple",
            titre: "Conversion d’unité",
            texte: "Un champ de 25 mT vaut 25 × 10⁻³ T, soit 0,025 T. Le préfixe milli signifie 10⁻³."
          }
        ]
      },

      {
        id: "tle-sp-ch12-l2",
        titre: "Leçon 2 : Champ créé par un courant",
        blocs: [
          {
            type: "texte",
            titre: "Fil rectiligne",
            texte: "Autour d’un fil rectiligne parcouru par un courant, les lignes de champ sont des cercles centrés sur le fil, dans des plans perpendiculaires à celui-ci. La règle de la main droite donne leur sens : le pouce indique le sens du courant conventionnel et les doigts repliés indiquent le sens du champ."
          },
          {
            type: "schema",
            titre: "Champ autour d’un fil",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 230'><circle cx='145' cy='110' r='65' fill='none' stroke='#16a34a' stroke-width='3'/><path d='M 145 45 L 132 39 L 132 51 Z' fill='#16a34a'/><circle cx='145' cy='110' r='14' fill='white' stroke='#374151' stroke-width='2'/><circle cx='145' cy='110' r='4' fill='#374151'/><text x='245' y='85' font-size='16'>⊙ : courant sortant</text><text x='245' y='110' font-size='16'>du plan du dessin</text><text x='245' y='145' font-size='16'>B tourne dans le sens</text><text x='245' y='170' font-size='16'>inverse des aiguilles</text><text x='245' y='195' font-size='16'>d’une montre</text></svg>",
            legende: "Vu de face, pour un courant sortant du plan, la règle de la main droite donne un champ tournant dans le sens inverse des aiguilles d’une montre."
          },
          {
            type: "definition",
            titre: "Valeur du champ d’un fil long",
            texte: "Pour un fil rectiligne très long dans le vide, à une distance r du fil : B = μ₀I/(2πr). Ici I est l’intensité en ampères, r la distance en mètres et μ₀ ≈ 4π × 10⁻⁷ en unités SI. Cette formule est une approximation utile dans l’air, loin des extrémités du fil."
          },
          {
            type: "texte",
            titre: "Bobine longue ou solénoïde",
            texte: "Une bobine est constituée de spires parcourues par un courant. À l’intérieur d’un solénoïde long, loin de ses extrémités, le champ est approximativement uniforme et parallèle à son axe. Dans l’air ou le vide, sa valeur est approximativement B = μ₀nI, où n = N/L est le nombre de spires par mètre. Cette formule suppose notamment un solénoïde suffisamment long et l’absence de noyau magnétique."
          },
          {
            type: "methode",
            titre: "Sens du champ dans une bobine",
            texte: "Avec la main droite, enrouler les doigts dans le sens conventionnel du courant dans les spires : le pouce indique le sens du champ à l’intérieur de la bobine. Il pointe aussi vers son extrémité nord."
          },
          {
            type: "exemple",
            titre: "Champ d’un solénoïde",
            texte: "Une bobine longue possède 1 000 spires par mètre et est parcourue par un courant de 0,50 A. Dans l’air, B ≈ μ₀nI = 4π × 10⁻⁷ × 1 000 × 0,50 ≈ 6,3 × 10⁻⁴ T, soit 0,63 mT."
          }
        ]
      },

      {
        id: "tle-sp-ch12-l3",
        titre: "Leçon 3 : Force de Laplace",
        blocs: [
          {
            type: "introduction",
            titre: "Un conducteur soumis à un champ",
            texte: "Un conducteur parcouru par un courant et placé dans un champ magnétique peut subir une force. Cette action, appelée force de Laplace, intervient notamment dans les moteurs électriques et les haut-parleurs."
          },
          {
            type: "definition",
            titre: "Expression de la force",
            texte: "Pour un segment rectiligne de longueur L parcouru par un courant I, placé dans un champ uniforme B : F = I L × B, où L est un vecteur de longueur L orienté dans le sens du courant et × désigne le produit vectoriel. La valeur de la force est F = ILB|sin θ|, où θ est l’angle entre le sens du courant et le champ."
          },
          {
            type: "texte",
            titre: "Direction et sens",
            texte: "La force est perpendiculaire au conducteur et au champ. Pour son sens, utiliser la règle de la main droite du produit vectoriel : orienter les doigts dans le sens du courant, les tourner vers B par le plus petit angle ; le pouce indique le sens de F. Si le courant et le champ sont parallèles ou antiparallèles, la force est nulle."
          },
          {
            type: "schema",
            titre: "Exemple de force de Laplace",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 220'><line x1='55' y1='110' x2='210' y2='110' stroke='#374151' stroke-width='5'/><path d='M 180 95 L 195 102 L 180 109 Z' fill='#374151'/><text x='110' y='88' font-size='17'>I</text><text x='80' y='55' font-size='22' fill='#2563eb'>×</text><text x='145' y='55' font-size='22' fill='#2563eb'>×</text><text x='210' y='55' font-size='22' fill='#2563eb'>×</text><text x='80' y='180' font-size='22' fill='#2563eb'>×</text><text x='145' y='180' font-size='22' fill='#2563eb'>×</text><text x='210' y='180' font-size='22' fill='#2563eb'>×</text><line x1='145' y1='105' x2='145' y2='35' stroke='#dc2626' stroke-width='3'/><path d='M 145 26 L 138 40 L 152 40 Z' fill='#dc2626'/><text x='155' y='38' font-size='17'>F</text><text x='260' y='95' font-size='16'>× : champ entrant</text><text x='260' y='120' font-size='16'>dans le plan</text><text x='260' y='155' font-size='16'>I vers la droite :</text><text x='260' y='180' font-size='16'>F vers le haut</text></svg>",
            legende: "Le courant va vers la droite et le champ entre dans le plan du dessin. La force de Laplace est dirigée vers le haut."
          },
          {
            type: "remarque",
            titre: "Deux cas particuliers",
            texte: "Si le conducteur est perpendiculaire au champ, F = ILB : la force est maximale pour I, L et B fixés. Si l’on inverse le courant ou le champ, sans changer l’autre, le sens de la force s’inverse. Si l’on inverse les deux, son sens reste inchangé."
          },
          {
            type: "exemple",
            titre: "Calcul d’une force",
            texte: "Un segment de 0,20 m est perpendiculaire à un champ uniforme de 0,50 T. Il est parcouru par un courant de 2,0 A. La valeur de la force est F = ILB = 2,0 × 0,20 × 0,50 = 0,20 N."
          }
        ]
      },

      {
        id: "tle-sp-ch12-l4",
        titre: "Leçon 4 : Applications et méthode",
        blocs: [
          {
            type: "texte",
            titre: "Moteur électrique",
            texte: "Dans un moteur, des conducteurs parcourus par un courant sont placés dans un champ magnétique. Les forces exercées sur différentes parties du circuit peuvent produire un moment qui met un rotor en mouvement. Le dispositif réel comprend d’autres éléments permettant de maintenir le fonctionnement."
          },
          {
            type: "texte",
            titre: "Haut-parleur électrodynamique",
            texte: "Dans un haut-parleur, une bobine parcourue par un courant variable est placée dans le champ d’un aimant. La force magnétique exercée sur la bobine varie avec le courant. La bobine entraîne une membrane, qui met l’air en vibration et produit une onde sonore."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice de force de Laplace",
            texte: "1. Repérer la portion rectiligne du conducteur située dans le champ uniforme.\n2. Tracer le sens du courant conventionnel et celui de B.\n3. Déterminer l’angle θ entre ces directions.\n4. Calculer F = ILB|sin θ| en utilisant les unités SI.\n5. Trouver la direction et le sens de F avec la règle de la main droite, puis vérifier si le résultat est cohérent."
          },
          {
            type: "exemple",
            titre: "Conducteur oblique",
            texte: "Un conducteur de longueur 0,10 m, parcouru par un courant de 3,0 A, fait un angle de 30° avec un champ uniforme de 0,40 T. La force vaut F = ILB sin 30° = 3,0 × 0,10 × 0,40 × 0,5 = 0,060 N."
          },
          {
            type: "remarque",
            titre: "Précautions expérimentales",
            texte: "Les valeurs des exercices servent aux calculs et ne constituent pas des consignes de réalisation. En pratique, un courant peut échauffer un conducteur ; une alimentation adaptée et une supervision sont nécessaires. Couper l’alimentation avant toute modification du montage."
          },
          {
            type: "remarque",
            titre: "Lien avec le chapitre suivant",
            texte: "La force de Laplace concerne ici un conducteur parcouru par un courant. Dans le chapitre suivant, nous étudierons la force magnétique exercée sur une particule chargée en mouvement."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle est l’unité SI du champ magnétique ? Convertir 15 mT dans cette unité.",
        correction: "L’unité SI est le tesla, noté T. Comme 1 mT = 10⁻³ T, 15 mT = 0,015 T."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans quel sens vont les lignes de champ à l’extérieur d’un aimant droit ?",
        correction: "À l’extérieur de l’aimant, elles vont du pôle nord vers le pôle sud."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Comment une petite aiguille aimantée s’oriente-t-elle dans un champ magnétique ?",
        correction: "Elle s’aligne approximativement sur le champ. Son pôle nord indique le sens du vecteur champ magnétique."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un fil rectiligne traverse une feuille. Le courant sort de la feuille vers l’observateur. Dans quel sens tournent les lignes de champ vues par l’observateur ?",
        correction: "Avec le pouce droit dirigé vers l’observateur, les doigts repliés indiquent le sens inverse des aiguilles d’une montre."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un conducteur est parallèle à un champ magnétique uniforme. Quelle est la force de Laplace sur ce segment ?",
        correction: "L’angle entre le courant et le champ vaut 0° ou 180°. Dans les deux cas, |sin θ| = 0, donc F = 0."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un segment de 0,50 m, parcouru par un courant de 2,0 A, est perpendiculaire à un champ de 0,20 T. Calculer la valeur de la force de Laplace.",
        correction: "F = ILB = 2,0 × 0,50 × 0,20 = 0,20 N."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un conducteur de 0,40 m est parcouru par un courant de 5,0 A. Il fait un angle de 30° avec un champ uniforme de 0,10 T. Calculer la valeur de la force.",
        correction: "F = ILB|sin 30°| = 5,0 × 0,40 × 0,10 × 0,5 = 0,10 N."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le courant dans un conducteur va vers la droite. Le champ magnétique entre dans le plan de la feuille. Déterminer le sens de la force de Laplace.",
        correction: "En appliquant la règle de la main droite au produit vectoriel I L × B, on trouve une force dirigée vers le haut de la feuille."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans la situation précédente, on inverse seulement le sens du courant. Quel est le nouveau sens de la force ?",
        correction: "Inverser seulement le courant inverse la force. Elle est donc dirigée vers le bas de la feuille."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un fil rectiligne très long dans l’air est parcouru par un courant de 10 A. Estimer le champ à 0,020 m du fil. Prendre μ₀ = 4π × 10⁻⁷ en unités SI.",
        correction: "B = μ₀I/(2πr) = (4π × 10⁻⁷ × 10)/(2π × 0,020) = 1,0 × 10⁻⁴ T, soit 0,10 mT."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un solénoïde long dans l’air possède 500 spires par mètre et est parcouru par un courant de 2,0 A. Estimer le champ en son centre. Prendre μ₀ = 4π × 10⁻⁷ en unités SI.",
        correction: "B ≈ μ₀nI = 4π × 10⁻⁷ × 500 × 2,0 = 4π × 10⁻⁴ T ≈ 1,26 × 10⁻³ T, soit 1,26 mT."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un conducteur perpendiculaire à un champ subit une force de 0,12 N. Sa longueur dans le champ est 0,30 m et le courant vaut 2,0 A. Calculer B.",
        correction: "F = ILB, donc B = F/(IL) = 0,12/(2,0 × 0,30) = 0,20 T."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une portion rectiligne de conducteur de longueur 0,25 m subit une force de 0,15 N. Le courant vaut 3,0 A et le champ uniforme 0,40 T. Déterminer les angles possibles entre le courant et le champ, compris entre 0° et 180°.",
        correction: "F = ILB|sin θ|, donc |sin θ| = 0,15/(3,0 × 0,25 × 0,40) = 0,5. Entre 0° et 180°, les solutions sont θ = 30° et θ = 150°. La valeur de la force seule ne permet pas de choisir entre elles."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une portion horizontale de fil de longueur 0,20 m est parcourue par un courant de 4,0 A dirigé vers la droite. Elle est entièrement placée dans un champ uniforme de 0,30 T entrant dans le plan de la feuille. Calculer la force de Laplace et préciser son sens. Que deviennent sa valeur et son sens si le courant est divisé par deux puis inversé, le champ restant inchangé ?",
        correction: "Le fil est perpendiculaire au champ. La valeur initiale est F = ILB = 4,0 × 0,20 × 0,30 = 0,24 N. La règle de la main droite donne une force vers le haut de la feuille.\nAprès division par deux, le courant a pour valeur 2,0 A. La nouvelle force vaut F' = 2,0 × 0,20 × 0,30 = 0,12 N. L’inversion du courant inverse le sens de la force : elle est dirigée vers le bas."
      }
    ]
  }
]);
