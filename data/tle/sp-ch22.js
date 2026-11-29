enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch22",
    titre: "Chapitre 22 : Lentilles minces et formation des images",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch22-l1",
        titre: "Leçon 1 : Découvrir les lentilles minces",
        blocs: [
          {
            type: "introduction",
            titre: "Dévier la lumière",
            texte: "Une lentille transparente dévie la lumière par réfraction. Elle peut former une image d’un objet ou aider à observer des détails. Nous utilisons ici le modèle de la lentille mince dans l’air et l’approximation de Gauss : les rayons étudiés restent proches de l’axe optique et peu inclinés par rapport à celui-ci."
          },
          {
            type: "definition",
            titre: "Axe et centre optiques",
            texte: "L’axe optique est la droite principale de symétrie de la lentille. Son centre optique O est un point particulier du modèle : un rayon passant par O traverse la lentille sans déviation appréciable."
          },
          {
            type: "tableau",
            titre: "Deux types de lentilles",
            entetes: ["Lentille", "Effet sur un faisceau parallèle à l’axe"],
            lignes: [
              ["Convergente", "Elle fait converger les rayons vers le foyer image F'."],
              ["Divergente", "Elle fait diverger les rayons ; leurs prolongements semblent provenir du foyer image F'."]
            ]
          },
          {
            type: "definition",
            titre: "Foyers et distance focale",
            texte: "Le foyer image F' est le point où convergent les rayons incidents parallèles à l’axe, ou le point d’où leurs prolongements semblent provenir pour une lentille divergente. Le foyer objet F est associé aux rayons qui émergent parallèlement à l’axe. Dans le modèle mince dans l’air, F et F' sont symétriques par rapport à O."
          },
          {
            type: "texte",
            titre: "Distance focale et vergence",
            texte: "L’axe est orienté dans le sens de propagation de la lumière. La distance focale image est la distance algébrique f' = OF'. Elle est positive pour une lentille convergente et négative pour une lentille divergente. La vergence est V = 1/f', en dioptries (δ), lorsque f' est en mètres."
          },
          {
            type: "schema",
            titre: "Foyers d’une lentille convergente",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 200'><line x1='25' y1='100' x2='435' y2='100' stroke='#374151' stroke-width='2'/><path d='M 442 100 L 430 94 L 430 106 Z' fill='#374151'/><line x1='230' y1='25' x2='230' y2='175' stroke='#2563eb' stroke-width='3'/><path d='M 230 20 L 224 32 L 236 32 Z M 230 180 L 224 168 L 236 168 Z' fill='#2563eb'/><circle cx='140' cy='100' r='4' fill='#dc2626'/><circle cx='230' cy='100' r='4' fill='#111827'/><circle cx='320' cy='100' r='4' fill='#dc2626'/><text x='130' y='123' font-size='16'>F</text><text x='220' y='123' font-size='16'>O</text><text x='310' y='123' font-size='16'>F'</text><line x1='40' y1='55' x2='230' y2='55' stroke='#16a34a' stroke-width='2'/><line x1='230' y1='55' x2='320' y2='100' stroke='#16a34a' stroke-width='2'/><path d='M 195 55 L 183 49 L 183 61 Z' fill='#16a34a'/><path d='M 305 92 L 293 80 L 289 89 Z' fill='#16a34a'/><text x='55' y='35' font-size='15'>Rayon incident parallèle</text></svg>",
            legende: "Un rayon parallèle à l’axe émerge en passant par F'. La lumière se propage ici de gauche à droite."
          },
          {
            type: "exemple",
            titre: "Calculer une vergence",
            texte: "Une lentille convergente a une distance focale f' = +20 cm = +0,20 m. Sa vergence vaut V = 1/f' = +5,0 δ."
          }
        ]
      },

      {
        id: "tle-sp-ch22-l2",
        titre: "Leçon 2 : Construire une image",
        blocs: [
          {
            type: "introduction",
            titre: "Les rayons particuliers",
            texte: "Pour construire l’image d’un point B situé hors de l’axe, on trace au moins deux rayons issus de B. Leur intersection après la lentille donne le point image B'. Dans une construction géométrique, le dessin reste schématique et doit respecter les positions des foyers."
          },
          {
            type: "texte",
            titre: "Trois rayons utiles pour une lentille convergente",
            texte: "1. Un rayon incident parallèle à l’axe émerge en passant par F'.\n2. Un rayon passant par O n’est pas dévié dans le modèle mince.\n3. Un rayon incident passant par F émerge parallèlement à l’axe."
          },
          {
            type: "schema",
            titre: "Objet au-delà du foyer d’une lentille convergente",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 260'><line x1='20' y1='130' x2='480' y2='130' stroke='#374151' stroke-width='2'/><line x1='250' y1='25' x2='250' y2='235' stroke='#2563eb' stroke-width='3'/><path d='M 250 20 L 244 32 L 256 32 Z M 250 240 L 244 228 L 256 228 Z' fill='#2563eb'/><line x1='100' y1='130' x2='100' y2='65' stroke='#dc2626' stroke-width='3'/><path d='M 100 58 L 94 70 L 106 70 Z' fill='#dc2626'/><line x1='400' y1='130' x2='400' y2='195' stroke='#16a34a' stroke-width='3'/><path d='M 400 202 L 394 190 L 406 190 Z' fill='#16a34a'/><line x1='100' y1='65' x2='250' y2='65' stroke='#f59e0b' stroke-width='2'/><line x1='250' y1='65' x2='400' y2='195' stroke='#f59e0b' stroke-width='2'/><line x1='100' y1='65' x2='400' y2='195' stroke='#7c3aed' stroke-width='2'/><circle cx='175' cy='130' r='4' fill='#111827'/><circle cx='250' cy='130' r='4' fill='#111827'/><circle cx='325' cy='130' r='4' fill='#111827'/><text x='88' y='150' font-size='15'>A</text><text x='84' y='55' font-size='15'>B</text><text x='165' y='150' font-size='15'>F</text><text x='240' y='150' font-size='15'>O</text><text x='315' y='150' font-size='15'>F'</text><text x='402' y='150' font-size='15'>A'</text><text x='405' y='205' font-size='15'>B'</text></svg>",
            legende: "L’objet AB est placé à deux distances focales de O. Son image A'B' est réelle, renversée et de même taille. Le rayon passant par O et le rayon parallèle permettent de placer B'."
          },
          {
            type: "definition",
            titre: "Image réelle ou virtuelle",
            texte: "Une image réelle est formée par la rencontre effective des rayons émergents : elle peut être reçue sur un écran placé dans le plan de l’image. Une image virtuelle est formée par l’intersection des prolongements des rayons émergents : elle ne peut pas être reçue directement sur un écran à cet emplacement."
          },
          {
            type: "texte",
            titre: "Objet réel devant une lentille convergente",
            texte: "Si l’objet est au-delà du foyer objet F, son image est réelle et renversée. Si l’objet est entre F et O, son image est virtuelle, droite et agrandie : c’est le principe de la loupe. Si l’objet est dans le plan focal objet, les rayons émergents correspondants sont parallèles et l’image est à l’infini dans le modèle."
          },
          {
            type: "methode",
            titre: "Construire une image",
            texte: "1. Tracer l’axe optique, la lentille, O et les foyers F et F'.\n2. Placer l’objet AB perpendiculairement à l’axe, avec A sur l’axe.\n3. Depuis B, tracer un rayon passant par O et un rayon parallèle à l’axe.\n4. Après la lentille convergente, faire passer le second rayon par F'. Si les rayons émergents divergent, prolonger leurs directions en pointillés vers l’arrière.\n5. Leur intersection, ou celle de leurs prolongements, donne B'. Placer A' sur l’axe, à la verticale de B'."
          },
          {
            type: "remarque",
            titre: "Lentille divergente",
            texte: "Pour une lentille divergente dans l’air, un rayon incident parallèle à l’axe émerge en divergeant : son prolongement vers l’arrière passe par F'. Pour un objet réel, l’image est virtuelle, droite et réduite."
          }
        ]
      },

      {
        id: "tle-sp-ch22-l3",
        titre: "Leçon 3 : Relation de conjugaison et grandissement",
        blocs: [
          {
            type: "introduction",
            titre: "Des distances algébriques",
            texte: "Pour calculer la position et la taille d’une image, on utilise des distances algébriques. L’axe optique est orienté de gauche à droite, dans le sens de propagation de la lumière incidente. Une position à droite de O est positive ; une position à gauche de O est négative."
          },
          {
            type: "definition",
            titre: "Relation de conjugaison",
            texte: "Pour une lentille mince, avec A sur l’axe et A' son image : 1/OA' − 1/OA = 1/OF' = 1/f'. Les longueurs OA, OA' et OF' sont algébriques et doivent être exprimées dans la même unité. Cette relation s’applique dans les conditions du modèle de Gauss."
          },
          {
            type: "definition",
            titre: "Grandissement",
            texte: "Le grandissement algébrique est γ = A'B'/AB = OA'/OA. Les hauteurs sont également orientées : on choisit le sens positif vers le haut. Si γ > 0, l’image est droite par rapport à l’objet ; si γ < 0, elle est renversée. La valeur |γ| indique le rapport des tailles."
          },
          {
            type: "exemple",
            titre: "Image réelle d’un objet",
            texte: "Une lentille convergente a f' = +10 cm. Un objet est placé à OA = −30 cm. La relation donne 1/OA' − 1/(−30) = 1/10, donc 1/OA' = 1/10 − 1/30 = 1/15. Ainsi OA' = +15 cm : l’image est réelle. Le grandissement est γ = 15/(−30) = −0,50 : elle est renversée et deux fois plus petite."
          },
          {
            type: "methode",
            titre: "Calculer une image",
            texte: "1. Orienter l’axe dans le sens de la lumière et attribuer les signes à OA et f'.\n2. Écrire 1/OA' − 1/OA = 1/f', puis isoler 1/OA'.\n3. Inverser le résultat pour trouver OA' et interpréter son signe.\n4. Calculer γ = OA'/OA, puis A'B' = γ × AB si la taille est demandée.\n5. Vérifier la cohérence avec la construction et conserver des unités identiques."
          },
          {
            type: "remarque",
            titre: "Cas du foyer objet",
            texte: "Si OA = −f' pour une lentille convergente, le calcul donne 1/OA' = 0. Il n’existe pas alors de position image finie dans le modèle : l’image est à l’infini. On ne doit pas effectuer une division par zéro."
          }
        ]
      },

      {
        id: "tle-sp-ch22-l4",
        titre: "Leçon 4 : Applications et démarche",
        blocs: [
          {
            type: "texte",
            titre: "La loupe",
            texte: "Une loupe est modélisée par une lentille convergente. Lorsque l’objet réel est placé entre O et F, elle donne une image virtuelle, droite et agrandie. L’œil reçoit les rayons émergents et les interprète comme provenant de cette image virtuelle."
          },
          {
            type: "texte",
            titre: "Appareil photographique et œil",
            texte: "Dans un modèle simple d’appareil photographique, une lentille convergente forme une image réelle sur un capteur. Dans un modèle simplifié de l’œil, le système optique forme une image réelle sur la rétine. Les systèmes réels sont plus complexes qu’une lentille mince unique."
          },
          {
            type: "tableau",
            titre: "Cas d’une lentille convergente",
            entetes: ["Position de l’objet réel", "Image dans le modèle"],
            lignes: [
              ["Au-delà de F", "Réelle et renversée ; sa taille dépend de la position."],
              ["Dans le plan focal objet", "À l’infini ; les rayons émergents correspondants sont parallèles."],
              ["Entre F et O", "Virtuelle, droite et agrandie."]
            ]
          },
          {
            type: "exemple",
            titre: "Objet placé entre O et F",
            texte: "Pour f' = +10 cm et OA = −5,0 cm : 1/OA' = 1/10 + 1/(−5,0) = −1/10, donc OA' = −10 cm. L’image est virtuelle, du côté de l’objet. γ = (−10)/(−5,0) = +2,0 : elle est droite et deux fois plus grande."
          },
          {
            type: "methode",
            titre: "Rédiger une réponse complète",
            texte: "Après le calcul, préciser la position de l’image par rapport à O, sa nature réelle ou virtuelle, son orientation droite ou renversée et sa taille par rapport à l’objet. Indiquer les unités et les conventions de signe utilisées."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Ne jamais observer le Soleil directement à travers une lentille, une loupe ou un instrument optique. Une lentille convergente peut concentrer la lumière et provoquer des brûlures ou un incendie. Les expériences d’optique doivent être encadrées."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle est l’unité de la vergence d’une lentille ?",
        correction: "La vergence s’exprime en dioptries, de symbole δ. On calcule V = 1/f' avec f' en mètres."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une lentille convergente a une distance focale image de +0,25 m. Calculer sa vergence.",
        correction: "V = 1/f' = 1/0,25 = +4,0 δ."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une lentille a une vergence de −2,0 δ. Calculer sa distance focale image et indiquer son type.",
        correction: "f' = 1/V = 1/(−2,0) = −0,50 m. Sa distance focale étant négative, la lentille est divergente dans la convention du chapitre."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que devient un rayon incident parallèle à l’axe après une lentille convergente ?",
        correction: "Dans le modèle de Gauss, il émerge en passant par le foyer image F'."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une image virtuelle peut-elle être reçue directement sur un écran placé à sa position ?",
        correction: "Non. Les rayons émergents ne se rencontrent pas effectivement à la position de l’image virtuelle : ce sont leurs prolongements qui s’y coupent."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Le grandissement d’une lentille vaut γ = −0,50. Décrire l’image par rapport à l’objet.",
        correction: "Le signe négatif indique une image renversée. Comme |γ| = 0,50, sa taille est la moitié de celle de l’objet."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une lentille convergente a f' = +10 cm. Un objet réel est placé à OA = −20 cm. Calculer OA' et le grandissement.",
        correction: "La relation donne 1/OA' = 1/f' + 1/OA = 1/10 − 1/20 = 1/20. Donc OA' = +20 cm. Le grandissement vaut γ = OA'/OA = 20/(−20) = −1. L’image est réelle, renversée et de même taille."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une image réelle est située à OA' = +30 cm et l’objet à OA = −15 cm. Calculer le grandissement. Si AB = +2,0 cm, donner A'B'.",
        correction: "γ = OA'/OA = 30/(−15) = −2,0. Donc A'B' = γ × AB = −2,0 × 2,0 = −4,0 cm. L’image est renversée et mesure 4,0 cm en valeur absolue."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une lentille convergente de focale +12 cm est utilisée comme loupe. Où doit-on placer un objet réel pour obtenir une image droite et agrandie ?",
        correction: "Il faut placer l’objet entre le foyer objet F et le centre optique O. Avec l’axe orienté dans le sens de la lumière, cela correspond à −12 cm < OA < 0."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une lentille convergente a f' = +15 cm et un objet réel est placé à OA = −45 cm. Calculer la position de l’image.",
        correction: "1/OA' = 1/f' + 1/OA = 1/15 − 1/45 = 2/45 cm⁻¹. Donc OA' = +22,5 cm. L’image est réelle et située à droite de la lentille."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une lentille divergente forme l’image d’un objet réel. Décrire qualitativement cette image.",
        correction: "Dans le modèle étudié, l’image est virtuelle, droite et réduite. Elle se situe du côté de l’objet."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un objet est placé dans le plan focal objet d’une lentille convergente. Où se trouve son image dans le modèle ?",
        correction: "Les rayons émergents issus d’un même point de l’objet sont parallèles. L’image est à l’infini : il n’existe pas de position image finie dans ce modèle."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une lentille convergente a f' = +10 cm. Un objet de hauteur AB = +1,5 cm est placé à OA = −5,0 cm. Calculer la position et la taille algébrique de l’image, puis la décrire.",
        correction: "1/OA' = 1/10 − 1/5,0 = −1/10 cm⁻¹, donc OA' = −10 cm. L’image est virtuelle, du côté de l’objet.\nγ = OA'/OA = (−10)/(−5,0) = +2,0. Ainsi A'B' = γAB = +2,0 × 1,5 = +3,0 cm. L’image est droite et deux fois plus grande que l’objet."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un objet AB de hauteur +2,0 cm est placé à 30 cm devant une lentille convergente de distance focale image +12 cm. La lumière se propage de gauche à droite. Calculer la vergence, la position de l’image, le grandissement et la taille algébrique de l’image. Préciser si elle peut être reçue sur un écran.",
        correction: "La distance focale est f' = +0,12 m. La vergence vaut V = 1/f' = +8,3 δ environ.\nAvec l’axe orienté dans le sens de la lumière, OA = −30 cm et f' = +12 cm. La relation de conjugaison donne 1/OA' = 1/12 − 1/30 = 3/60 = 1/20 cm⁻¹. Donc OA' = +20 cm.\nLe grandissement est γ = OA'/OA = 20/(−30) = −2/3. La taille algébrique vaut A'B' = γAB = (−2/3) × 2,0 ≈ −1,33 cm.\nL’image est réelle, renversée et réduite. Elle peut être reçue sur un écran placé dans son plan, à 20 cm derrière la lentille."
      }
    ]
  }
]);
