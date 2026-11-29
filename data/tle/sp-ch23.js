enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch23",
    titre: "Chapitre 23 : Effet photoélectrique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch23-l1",
        titre: "Leçon 1 : Observer l’effet photoélectrique",
        blocs: [
          {
            type: "introduction",
            titre: "De la lumière aux électrons",
            texte: "Lorsqu’une lumière de fréquence suffisamment élevée éclaire certains matériaux, elle peut provoquer l’émission d’électrons. Ce phénomène est appelé effet photoélectrique externe. Les électrons émis sont parfois appelés photoélectrons."
          },
          {
            type: "texte",
            titre: "Une observation importante",
            texte: "Pour un matériau donné, l’émission photoélectrique exige que la fréquence de la lumière dépasse une fréquence seuil. Une lumière de fréquence inférieure au seuil ne provoque pas d’émission dans le modèle étudié, même si son intensité est augmentée."
          },
          {
            type: "schema",
            titre: "Émission de photoélectrons",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><rect x='245' y='35' width='80' height='150' fill='#d1d5db' stroke='#374151' stroke-width='2'/><text x='250' y='205' font-size='15'>Matériau</text><line x1='35' y1='65' x2='225' y2='65' stroke='#f59e0b' stroke-width='3'/><path d='M 233 65 L 220 59 L 220 71 Z' fill='#f59e0b'/><line x1='35' y1='105' x2='225' y2='105' stroke='#f59e0b' stroke-width='3'/><path d='M 233 105 L 220 99 L 220 111 Z' fill='#f59e0b'/><line x1='35' y1='145' x2='225' y2='145' stroke='#f59e0b' stroke-width='3'/><path d='M 233 145 L 220 139 L 220 151 Z' fill='#f59e0b'/><circle cx='200' cy='170' r='5' fill='#2563eb'/><line x1='245' y1='175' x2='195' y2='175' stroke='#2563eb' stroke-width='2'/><path d='M 187 175 L 199 169 L 199 181 Z' fill='#2563eb'/><text x='45' y='35' font-size='15'>Lumière incidente</text><text x='80' y='205' font-size='15'>Électron émis</text></svg>",
            legende: "Si la fréquence de la lumière est suffisante, des électrons peuvent être émis par la surface. Le dessin est schématique."
          },
          {
            type: "remarque",
            titre: "Fréquence et intensité",
            texte: "La fréquence et l’intensité de la lumière jouent des rôles différents. Dans le modèle à un photon, la fréquence détermine l’énergie d’un photon. Au-dessus du seuil, augmenter l’intensité peut augmenter le nombre d’électrons émis par seconde, mais ne modifie pas l’énergie cinétique maximale de chacun si la fréquence reste constante."
          },
          {
            type: "texte",
            titre: "Quelques applications",
            texte: "Des dispositifs photosensibles utilisent l’interaction de la lumière avec les électrons. Il faut toutefois distinguer l’effet photoélectrique externe étudié ici d’autres phénomènes, comme l’effet photovoltaïque dans une cellule solaire : les deux ne se décrivent pas exactement de la même manière."
          }
        ]
      },

      {
        id: "tle-sp-ch23-l2",
        titre: "Leçon 2 : Photons et travail d’extraction",
        blocs: [
          {
            type: "definition",
            titre: "Énergie d’un photon",
            texte: "Un photon de fréquence f possède l’énergie E = hf, où h = 6,63 × 10⁻³⁴ J·s environ. Dans le vide, comme f = c/λ₀, on peut aussi écrire E = hc/λ₀, avec c ≈ 3,00 × 10⁸ m/s et λ₀ en mètres."
          },
          {
            type: "definition",
            titre: "Travail d’extraction",
            texte: "Le travail d’extraction W₀ est l’énergie minimale nécessaire pour extraire un électron du matériau dans le modèle étudié. Il dépend notamment du matériau et de l’état de sa surface. Il s’exprime en joules ou en électronvolts."
          },
          {
            type: "texte",
            titre: "Condition d’émission et seuil",
            texte: "Dans le modèle à un photon, l’émission est énergétiquement possible si hf ≥ W₀. La fréquence seuil est f₀ = W₀/h. À l’égalité, l’énergie cinétique maximale à la sortie est nulle dans le modèle idéal. La longueur d’onde seuil dans le vide vaut λ₀ seuil = c/f₀ = hc/W₀. L’émission est possible pour λ₀ ≤ λ₀ seuil."
          },
          {
            type: "remarque",
            titre: "Attention au sens de l’inégalité",
            texte: "Une fréquence élevée correspond à une courte longueur d’onde dans le vide. Ainsi, dépasser la fréquence seuil revient à utiliser une longueur d’onde inférieure à la longueur d’onde seuil."
          },
          {
            type: "definition",
            titre: "L’électronvolt",
            texte: "L’électronvolt est une unité d’énergie : 1 eV = 1,60 × 10⁻¹⁹ J environ. Pour convertir des eV en joules, on multiplie par cette valeur ; pour convertir des joules en eV, on divise par elle."
          },
          {
            type: "exemple",
            titre: "Tester la condition d’émission",
            texte: "Un matériau a un travail d’extraction de 2,0 eV. Un photon apporte 3,0 eV. Comme 3,0 eV est supérieur à 2,0 eV, l’émission est possible dans le modèle. En revanche, un photon de 1,5 eV ne dispose pas de l’énergie nécessaire."
          },
          {
            type: "methode",
            titre: "Déterminer si l’émission est possible",
            texte: "1. Identifier W₀ et la fréquence ou la longueur d’onde dans le vide de la lumière.\n2. Calculer l’énergie d’un photon avec E = hf ou E = hc/λ₀.\n3. Exprimer E et W₀ dans la même unité.\n4. Comparer : si E ≥ W₀, l’émission est énergétiquement possible ; sinon, elle ne se produit pas dans le modèle à un photon."
          }
        ]
      },

      {
        id: "tle-sp-ch23-l3",
        titre: "Leçon 3 : Énergie cinétique et potentiel d’arrêt",
        blocs: [
          {
            type: "definition",
            titre: "Équation d’Einstein",
            texte: "Dans le modèle photoélectrique à un photon, l’énergie cinétique maximale d’un électron émis est Ec max = hf − W₀, lorsque hf ≥ W₀. Tous les électrons émis ne possèdent pas nécessairement cette énergie maximale : certains peuvent perdre de l’énergie avant de quitter le matériau."
          },
          {
            type: "texte",
            titre: "Vitesse maximale",
            texte: "Si la mécanique classique convient, Ec max = ½me vmax², où me ≈ 9,11 × 10⁻³¹ kg. On obtient vmax = √(2Ec max/me), avec Ec max en joules. Cette expression donne une valeur de vitesse, donc un résultat positif ou nul."
          },
          {
            type: "definition",
            titre: "Potentiel d’arrêt",
            texte: "Dans une cellule photoélectrique, une tension de freinage peut empêcher les électrons d’atteindre l’électrode collectrice. On note Us la valeur positive de la tension d’arrêt nécessaire pour arrêter même les électrons d’énergie cinétique maximale. Dans le modèle idéal : Ec max = eUs, où e = 1,60 × 10⁻¹⁹ C."
          },
          {
            type: "schema",
            titre: "Principe du freinage des photoélectrons",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><rect x='65' y='45' width='20' height='130' fill='#9ca3af' stroke='#374151'/><rect x='350' y='45' width='20' height='130' fill='#9ca3af' stroke='#374151'/><line x1='15' y1='70' x2='55' y2='70' stroke='#f59e0b' stroke-width='3'/><path d='M 62 70 L 50 64 L 50 76 Z' fill='#f59e0b'/><circle cx='125' cy='110' r='5' fill='#2563eb'/><line x1='135' y1='110' x2='220' y2='110' stroke='#2563eb' stroke-width='2'/><path d='M 228 110 L 216 104 L 216 116 Z' fill='#2563eb'/><line x1='290' y1='140' x2='210' y2='140' stroke='#dc2626' stroke-width='2'/><path d='M 202 140 L 214 134 L 214 146 Z' fill='#dc2626'/><text x='75' y='198' font-size='15'>Émetteur</text><text x='315' y='198' font-size='15'>Collecteur</text><text x='140' y='100' font-size='15'>électron</text><text x='220' y='165' font-size='15'>force de freinage</text><text x='20' y='35' font-size='15'>Lumière</text></svg>",
            legende: "Une tension adaptée rend le collecteur moins attractif pour les électrons. Le schéma indique le principe, sans représenter les connexions électriques."
          },
          {
            type: "remarque",
            titre: "Lien pratique entre eV et volts",
            texte: "Numériquement, une énergie cinétique de 2,0 eV correspond à une tension d’arrêt de valeur 2,0 V, car Ec max = eUs. Il s’agit néanmoins de grandeurs différentes : l’une est une énergie, l’autre une tension."
          },
          {
            type: "exemple",
            titre: "Énergie et tension d’arrêt",
            texte: "Si un photon apporte 4,0 eV à un matériau dont W₀ = 2,5 eV, alors Ec max = 4,0 − 2,5 = 1,5 eV. La tension d’arrêt en valeur est Us = 1,5 V dans le modèle idéal."
          }
        ]
      },

      {
        id: "tle-sp-ch23-l4",
        titre: "Leçon 4 : Graphiques et méthode",
        blocs: [
          {
            type: "texte",
            titre: "Énergie maximale en fonction de la fréquence",
            texte: "Au-dessus du seuil, Ec max = hf − W₀. La représentation de Ec max en fonction de f est une droite de pente h. Son intersection avec l’axe des fréquences donne f₀ = W₀/h. En dessous du seuil, il n’y a pas de photoélectrons dans le modèle : on ne doit pas interpréter une énergie cinétique négative."
          },
          {
            type: "schema",
            titre: "Énergie cinétique maximale",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='55' y1='175' x2='425' y2='175' stroke='#374151' stroke-width='2'/><path d='M 433 175 L 421 169 L 421 181 Z' fill='#374151'/><line x1='65' y1='190' x2='65' y2='20' stroke='#374151' stroke-width='2'/><path d='M 65 12 L 59 24 L 71 24 Z' fill='#374151'/><line x1='165' y1='175' x2='380' y2='45' stroke='#2563eb' stroke-width='3'/><circle cx='165' cy='175' r='4' fill='#dc2626'/><text x='150' y='200' font-size='15'>f₀</text><text x='435' y='180' font-size='16'>f</text><text x='75' y='22' font-size='15'>Ec max</text><text x='210' y='205' font-size='15'>Émission au-dessus du seuil</text></svg>",
            legende: "Pour f ≥ f₀, l’énergie cinétique maximale croît linéairement avec la fréquence. La partie sans émission n’est pas représentée par une énergie négative."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice complet",
            texte: "1. Convertir les données en unités compatibles : λ₀ en mètres, énergies en joules ou toutes en eV.\n2. Calculer l’énergie du photon avec E = hf ou E = hc/λ₀.\n3. Comparer E à W₀ avant de calculer une énergie cinétique.\n4. Si l’émission est possible, utiliser Ec max = E − W₀.\n5. Si nécessaire, calculer Us = Ec max/e ou vmax = √(2Ec max/me), avec l’énergie en joules.\n6. Vérifier les unités et interpréter le résultat."
          },
          {
            type: "remarque",
            titre: "Intensité lumineuse et courant",
            texte: "Au-dessus du seuil, augmenter l’intensité à fréquence constante peut augmenter le courant photoélectrique, car davantage de photons arrivent sur la surface. Le résultat précis dépend aussi du rendement du dispositif et des conditions de collecte."
          },
          {
            type: "remarque",
            titre: "Sécurité et limites",
            texte: "Les données numériques sont destinées aux calculs. Certaines sources utilisées pour provoquer l’effet photoélectrique émettent des ultraviolets ou des tensions dangereuses. Les expériences nécessitent un matériel adapté et une supervision ; ne pas regarder une source UV ou un laser."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’appelle-t-on effet photoélectrique externe ?",
        correction: "C’est l’émission d’électrons par un matériau éclairé par une lumière de fréquence suffisamment élevée."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Donner la relation entre l’énergie E d’un photon et sa fréquence f.",
        correction: "L’énergie est E = hf, où h est la constante de Planck. Avec h en J·s et f en Hz, E est en joules."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Convertir 2,0 eV en joules. Prendre 1 eV = 1,60 × 10⁻¹⁹ J.",
        correction: "E = 2,0 × 1,60 × 10⁻¹⁹ = 3,2 × 10⁻¹⁹ J."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un photon apporte 1,5 eV à un matériau de travail d’extraction 2,0 eV. L’émission est-elle possible dans le modèle à un photon ?",
        correction: "Non : 1,5 eV < 2,0 eV. L’énergie du photon est inférieure au travail d’extraction."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une lumière a une fréquence inférieure à la fréquence seuil d’un matériau. Peut-on obtenir l’émission dans le modèle à un photon en augmentant seulement son intensité ?",
        correction: "Non. Augmenter l’intensité ne change pas l’énergie hf de chaque photon si la fréquence reste constante. Celle-ci reste inférieure au travail d’extraction."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pour un même matériau, une lumière de longueur d’onde dans le vide plus courte possède-t-elle une énergie par photon plus grande ou plus petite ?",
        correction: "L’énergie est plus grande, car E = hc/λ₀ : elle augmente lorsque λ₀ diminue."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Calculer l’énergie d’un photon de fréquence 5,0 × 10¹⁴ Hz. Prendre h = 6,63 × 10⁻³⁴ J·s.",
        correction: "E = hf = 6,63 × 10⁻³⁴ × 5,0 × 10¹⁴ = 3,32 × 10⁻¹⁹ J environ."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un photon a une énergie de 4,2 eV. Le travail d’extraction du matériau vaut 2,2 eV. Calculer l’énergie cinétique maximale des électrons émis.",
        correction: "L’émission est possible car 4,2 > 2,2. Ec max = hf − W₀ = 4,2 − 2,2 = 2,0 eV."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "L’énergie cinétique maximale des photoélectrons vaut 3,0 eV. Donner la valeur de la tension d’arrêt dans le modèle idéal.",
        correction: "Ec max = eUs. Une énergie de 3,0 eV correspond donc à une tension d’arrêt de valeur Us = 3,0 V."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un matériau possède une fréquence seuil de 6,0 × 10¹⁴ Hz. Déterminer sa longueur d’onde seuil dans le vide. Prendre c = 3,00 × 10⁸ m/s.",
        correction: "λ₀ seuil = c/f₀ = 3,00 × 10⁸/(6,0 × 10¹⁴) = 5,0 × 10⁻⁷ m, soit 500 nm."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "La longueur d’onde seuil dans le vide d’un matériau est 400 nm. Une lumière de 500 nm peut-elle produire l’émission dans le modèle à un photon ?",
        correction: "Non. L’émission exige λ₀ ≤ 400 nm. Ici, 500 nm est supérieur au seuil : l’énergie de chaque photon est insuffisante."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Au-dessus du seuil, on augmente l’intensité lumineuse sans changer la fréquence. Que deviennent l’énergie cinétique maximale et le nombre d’électrons émis par seconde ?",
        correction: "L’énergie cinétique maximale reste la même car Ec max = hf − W₀ et f ne change pas. Le nombre d’électrons émis par seconde peut augmenter, selon les conditions du dispositif."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un matériau a un travail d’extraction W₀ = 3,31 × 10⁻¹⁹ J. Calculer sa fréquence seuil et sa longueur d’onde seuil dans le vide. Prendre h = 6,63 × 10⁻³⁴ J·s et c = 3,00 × 10⁸ m/s.",
        correction: "f₀ = W₀/h = 3,31 × 10⁻¹⁹/(6,63 × 10⁻³⁴) ≈ 4,99 × 10¹⁴ Hz.\nLa longueur d’onde seuil vaut λ₀ seuil = c/f₀ ≈ 3,00 × 10⁸/(4,99 × 10¹⁴) ≈ 6,01 × 10⁻⁷ m, soit environ 601 nm."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un matériau de travail d’extraction W₀ = 2,0 eV reçoit une lumière monochromatique de longueur d’onde dans le vide 400 nm. Prendre h = 6,63 × 10⁻³⁴ J·s, c = 3,00 × 10⁸ m/s, 1 eV = 1,60 × 10⁻¹⁹ J et me = 9,11 × 10⁻³¹ kg. Calculer l’énergie d’un photon en joules puis en eV. Déterminer si l’émission est possible, puis calculer l’énergie cinétique maximale, la tension d’arrêt et la vitesse maximale classique.",
        correction: "La longueur d’onde vaut λ₀ = 400 × 10⁻⁹ = 4,00 × 10⁻⁷ m. L’énergie d’un photon est E = hc/λ₀ = (6,63 × 10⁻³⁴ × 3,00 × 10⁸)/(4,00 × 10⁻⁷) ≈ 4,97 × 10⁻¹⁹ J, soit E ≈ 4,97/1,60 = 3,11 eV.\nComme 3,11 eV > 2,0 eV, l’émission est énergétiquement possible. Ec max ≈ 3,11 − 2,0 = 1,11 eV, soit environ 1,77 × 10⁻¹⁹ J.\nLa tension d’arrêt en valeur est Us ≈ 1,11 V. Enfin, vmax = √(2Ec max/me) ≈ √(2 × 1,77 × 10⁻¹⁹/(9,11 × 10⁻³¹)) ≈ 6,2 × 10⁵ m/s. Cette vitesse est faible devant celle de la lumière : l’approximation classique est adaptée ici."
      }
    ]
  }
]);
