enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch26",
    titre: "Chapitre 26 : Rappels : quantité de matière et réactions chimiques",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch26-l1",
        titre: "Leçon 1 : La quantité de matière",
        blocs: [
          {
            type: "introduction",
            titre: "Compter les entités chimiques",
            texte: "Un échantillon contient généralement un très grand nombre d’atomes, de molécules ou d’ions. Pour les compter à une échelle pratique, le chimiste utilise la quantité de matière, notée n et exprimée en moles (mol). Il faut toujours préciser les entités considérées."
          },
          {
            type: "definition",
            titre: "La mole",
            texte: "Une mole contient exactement 6,02214076 × 10²³ entités. Cette valeur est la constante d’Avogadro NA, en mol⁻¹. Si un échantillon contient N entités identiques, sa quantité de matière est n = N/NA. Inversement, N = nNA."
          },
          {
            type: "exemple",
            titre: "Nombre de molécules",
            texte: "Dans 0,50 mol de molécules d’eau, le nombre de molécules est N = nNA ≈ 0,50 × 6,02 × 10²³ = 3,01 × 10²³ molécules."
          },
          {
            type: "remarque",
            titre: "Préciser ce que l’on compte",
            texte: "Une molécule d’eau H₂O contient deux atomes d’hydrogène et un atome d’oxygène. Ainsi, 1 mol de molécules H₂O contient 2 mol d’atomes H et 1 mol d’atomes O."
          },
          {
            type: "definition",
            titre: "Masse molaire",
            texte: "La masse molaire M d’une espèce est la masse d’une mole de ses entités. Elle s’exprime souvent en g/mol. Pour une masse m de cette espèce, n = m/M et m = nM. Les unités de masse utilisées pour m et M doivent être compatibles."
          },
          {
            type: "methode",
            titre: "Calculer une masse molaire",
            texte: "1. Lire la formule chimique et compter les atomes de chaque élément.\n2. Multiplier chaque masse molaire atomique par le nombre d’atomes correspondant.\n3. Additionner les résultats.\n4. Exprimer la masse molaire obtenue en g/mol."
          },
          {
            type: "exemple",
            titre: "Masse molaire de l’eau",
            texte: "Avec M(H) = 1,0 g/mol et M(O) = 16,0 g/mol, M(H₂O) = 2 × 1,0 + 16,0 = 18,0 g/mol. Une masse de 36,0 g d’eau représente n = 36,0/18,0 = 2,00 mol de molécules H₂O."
          }
        ]
      },

      {
        id: "tle-sp-ch26-l2",
        titre: "Leçon 2 : Masses, volumes et solutions",
        blocs: [
          {
            type: "definition",
            titre: "Masse volumique",
            texte: "La masse volumique ρ d’un corps homogène est le rapport de sa masse à son volume : ρ = m/V. Donc m = ρV. Les unités doivent être compatibles : par exemple, si ρ est en g/mL et V en mL, m est obtenue en g."
          },
          {
            type: "texte",
            titre: "Quantité de matière d’un gaz",
            texte: "Pour un gaz, si le volume molaire Vm est connu dans les conditions de température et de pression étudiées, n = V/Vm. Le volume molaire dépend de ces conditions : il ne faut pas utiliser une valeur sans vérifier qu’elle convient."
          },
          {
            type: "remarque",
            titre: "Gaz parfait",
            texte: "Dans le modèle du gaz parfait, PV = nRT avec P en pascals, V en m³, T en kelvins et R ≈ 8,31 J·mol⁻¹·K⁻¹. Cette relation est un modèle ; elle peut être approximative pour un gaz réel."
          },
          {
            type: "definition",
            titre: "Concentrations d’une solution",
            texte: "La concentration molaire d’un soluté est c = n/Vsolution, en mol/L si le volume de solution est exprimé en litres. La concentration massique est cm = m/Vsolution, en g/L si la masse est en grammes. Pour un même soluté : cm = cM, avec M en g/mol."
          },
          {
            type: "schema",
            titre: "Volume de solution",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 220'><path d='M 180 25 L 180 75 C 180 90 135 115 135 165 C 135 195 165 205 220 205 C 275 205 305 195 305 165 C 305 115 260 90 260 75 L 260 25' fill='none' stroke='#374151' stroke-width='3'/><path d='M 138 155 C 145 180 160 202 220 202 C 280 202 295 180 302 155 Z' fill='#bfdbfe'/><line x1='180' y1='55' x2='260' y2='55' stroke='#dc2626' stroke-width='3'/><text x='275' y='60' font-size='15'>Trait de jauge</text><text x='145' y='150' font-size='15'>Solution</text><text x='25' y='110' font-size='15'>Le volume utilisé dans</text><text x='25' y='130' font-size='15'>c = n/V est celui de</text><text x='25' y='150' font-size='15'>la solution finale.</text></svg>",
            legende: "La concentration dépend du volume total de solution. Le dessin est schématique : pour une préparation jaugée, le liquide est ajusté au trait de jauge."
          },
          {
            type: "exemple",
            titre: "Quantité de soluté",
            texte: "Une solution de volume 250 mL contient un soluté à la concentration c = 0,20 mol/L. Avec V = 0,250 L, la quantité de matière dissoute est n = cV = 0,20 × 0,250 = 0,050 mol."
          },
          {
            type: "remarque",
            titre: "Dissolution et dilution",
            texte: "Lors d’une dilution sans perte ni réaction du soluté, sa quantité de matière se conserve : ciVi = cfVf. La concentration diminue lorsque le volume final augmente. Les solutions seront étudiées plus en détail au chapitre suivant."
          }
        ]
      },

      {
        id: "tle-sp-ch26-l3",
        titre: "Leçon 3 : Équation d’une réaction chimique",
        blocs: [
          {
            type: "introduction",
            titre: "Réactifs et produits",
            texte: "Au cours d’une transformation chimique, des espèces appelées réactifs sont consommées et des espèces appelées produits se forment. L’équation de réaction décrit le bilan des espèces. Elle utilise leurs formules et des coefficients stœchiométriques."
          },
          {
            type: "definition",
            titre: "Ajuster une équation",
            texte: "Une équation chimique ajustée conserve le nombre d’atomes de chaque élément et la charge électrique totale. Les coefficients placés devant les formules indiquent les proportions des quantités de matière échangées par la réaction. On ne change pas les indices dans les formules des espèces pour ajuster une équation."
          },
          {
            type: "exemple",
            titre: "Formation de l’eau",
            texte: "L’équation ajustée est 2 H₂ + O₂ → 2 H₂O. À gauche, il y a 4 atomes H et 2 atomes O dans le bilan représenté ; à droite, il y a aussi 4 atomes H et 2 atomes O. Deux moles de H₂ réagissent avec une mole de O₂ pour former deux moles de H₂O, si la réaction suit cette équation."
          },
          {
            type: "schema",
            titre: "Lecture des coefficients",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 190'><text x='65' y='65' font-size='25'>2 H₂</text><text x='160' y='65' font-size='25'>+</text><text x='200' y='65' font-size='25'>O₂</text><text x='270' y='65' font-size='25'>→</text><text x='335' y='65' font-size='25'>2 H₂O</text><text x='45' y='115' font-size='15'>2 mol de H₂</text><text x='185' y='115' font-size='15'>1 mol de O₂</text><text x='320' y='115' font-size='15'>2 mol de H₂O</text><text x='70' y='160' font-size='15'>Les coefficients indiquent les proportions de réaction.</text></svg>",
            legende: "Les coefficients donnent les rapports entre quantités de matière consommées et formées ; ils ne sont pas des rapports de masses."
          },
          {
            type: "methode",
            titre: "Ajuster une équation simple",
            texte: "1. Écrire les bonnes formules des réactifs et des produits.\n2. Compter les atomes de chaque élément de chaque côté.\n3. Ajouter des coefficients devant les formules pour égaliser les nombres d’atomes.\n4. Vérifier aussi la conservation de la charge si des ions interviennent.\n5. Réduire si possible les coefficients entiers à leur plus petite proportion."
          },
          {
            type: "remarque",
            titre: "Une équation ne dit pas tout",
            texte: "Une équation ajustée donne un bilan stœchiométrique. Elle n’indique pas à elle seule la vitesse de la transformation, son caractère total ou les conditions expérimentales nécessaires."
          }
        ]
      },

      {
        id: "tle-sp-ch26-l4",
        titre: "Leçon 4 : Avancement et réactif limitant",
        blocs: [
          {
            type: "definition",
            titre: "Avancement",
            texte: "Pour une réaction a A + b B → c C + d D, l’avancement x, en mol, permet de suivre les variations des quantités de matière : n(A) = n₀(A) − ax, n(B) = n₀(B) − bx, n(C) = n₀(C) + cx et n(D) = n₀(D) + dx. Les quantités doivent rester positives ou nulles."
          },
          {
            type: "tableau",
            titre: "Tableau d’avancement général",
            entetes: ["État", "A", "B", "C", "D"],
            lignes: [
              ["Initial : x = 0", "n₀(A)", "n₀(B)", "n₀(C)", "n₀(D)"],
              ["En cours : x", "n₀(A) − ax", "n₀(B) − bx", "n₀(C) + cx", "n₀(D) + dx"]
            ]
          },
          {
            type: "definition",
            titre: "Avancement maximal",
            texte: "Si A et B sont les seuls réactifs, l’avancement maximal compatible avec leurs quantités initiales est xmax = min[n₀(A)/a ; n₀(B)/b]. Le réactif correspondant à la plus petite valeur est limitant. Si les deux valeurs sont égales, les réactifs sont introduits dans les proportions stœchiométriques."
          },
          {
            type: "remarque",
            titre: "Transformation totale ou limitée",
            texte: "Si la transformation est supposée totale et suit l’équation étudiée, l’avancement final vaut xmax. Pour une transformation limitée, l’avancement final peut être inférieur à xmax : les deux réactifs peuvent alors rester présents."
          },
          {
            type: "exemple",
            titre: "Déterminer le réactif limitant",
            texte: "Pour 2 H₂ + O₂ → 2 H₂O, on introduit 3,0 mol de H₂ et 2,0 mol de O₂, sans eau initiale. On compare 3,0/2 = 1,5 mol et 2,0/1 = 2,0 mol : H₂ est limitant et xmax = 1,5 mol. Si la transformation est totale, il reste 2,0 − 1,5 = 0,5 mol de O₂ et il se forme 2 × 1,5 = 3,0 mol de H₂O."
          },
          {
            type: "methode",
            titre: "Résoudre un bilan de matière",
            texte: "1. Ajuster l’équation de réaction.\n2. Convertir les données initiales en quantités de matière.\n3. Construire le tableau d’avancement en tenant compte des éventuels produits initiaux.\n4. Comparer n₀/coefficient pour chaque réactif et déterminer xmax.\n5. Utiliser xf = xmax seulement si la transformation est supposée totale.\n6. Calculer les quantités finales, puis les masses ou volumes demandés."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Les équations et les données numériques servent à l’apprentissage et ne constituent pas des consignes de manipulation. Certaines réactions peuvent être dangereuses. Les expériences chimiques nécessitent un cadre adapté, une supervision et des protections appropriées."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle est l’unité de la quantité de matière ? Combien d’entités contient une mole ?",
        correction: "L’unité est la mole, notée mol. Une mole contient exactement 6,02214076 × 10²³ entités."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Calculer la quantité de matière correspondant à 12,0 g de carbone. On donne M(C) = 12,0 g/mol.",
        correction: "n = m/M = 12,0/12,0 = 1,00 mol d’atomes de carbone."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Calculer la masse molaire de CO₂. On donne M(C) = 12,0 g/mol et M(O) = 16,0 g/mol.",
        correction: "M(CO₂) = M(C) + 2M(O) = 12,0 + 2 × 16,0 = 44,0 g/mol."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Combien de moles d’atomes d’hydrogène contient 0,30 mol de molécules H₂O ?",
        correction: "Chaque molécule H₂O contient deux atomes H. La quantité d’atomes H est donc 2 × 0,30 = 0,60 mol."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une solution contient 0,10 mol de soluté dans 0,50 L de solution. Calculer sa concentration molaire.",
        correction: "c = n/V = 0,10/0,50 = 0,20 mol/L."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Ajuster l’équation H₂ + O₂ → H₂O.",
        correction: "L’équation ajustée est 2 H₂ + O₂ → 2 H₂O. Elle conserve 4 atomes H et 2 atomes O de chaque côté."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Calculer le nombre de molécules dans 0,20 mol de dioxyde de carbone. Prendre NA = 6,02 × 10²³ mol⁻¹.",
        correction: "N = nNA = 0,20 × 6,02 × 10²³ = 1,20 × 10²³ molécules environ."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Calculer la quantité de matière contenue dans 8,8 g de CO₂. On donne M(CO₂) = 44 g/mol.",
        correction: "n = m/M = 8,8/44 = 0,20 mol de molécules CO₂."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un gaz occupe 4,8 L dans des conditions où son volume molaire est 24 L/mol. Calculer sa quantité de matière.",
        correction: "n = V/Vm = 4,8/24 = 0,20 mol. La valeur de Vm s’applique aux conditions données."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un liquide homogène de masse volumique 0,80 g/mL occupe un volume de 25 mL. Calculer sa masse.",
        correction: "m = ρV = 0,80 × 25 = 20 g."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Ajuster l’équation de combustion complète du méthane : CH₄ + O₂ → CO₂ + H₂O.",
        correction: "L’équation ajustée est CH₄ + 2 O₂ → CO₂ + 2 H₂O. On compte de chaque côté 1 atome C, 4 atomes H et 4 atomes O."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans la réaction 2 H₂ + O₂ → 2 H₂O, on introduit 4,0 mol de H₂ et 1,0 mol de O₂. Déterminer le réactif limitant et xmax.",
        correction: "On compare n₀(H₂)/2 = 4,0/2 = 2,0 mol et n₀(O₂)/1 = 1,0 mol. La plus petite valeur est 1,0 mol : O₂ est limitant et xmax = 1,0 mol."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On fait réagir 2,0 mol de H₂ avec 2,0 mol de O₂ selon 2 H₂ + O₂ → 2 H₂O. Il n’y a pas d’eau initialement. La transformation est supposée totale. Calculer les quantités finales de chaque espèce.",
        correction: "On compare 2,0/2 = 1,0 mol pour H₂ et 2,0/1 = 2,0 mol pour O₂. H₂ est limitant et xmax = 1,0 mol. La transformation étant supposée totale, xf = 1,0 mol.\nIl reste n(H₂) = 2,0 − 2 × 1,0 = 0 mol et n(O₂) = 2,0 − 1,0 = 1,0 mol. Il se forme n(H₂O) = 2 × 1,0 = 2,0 mol."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : on étudie le bilan de la combustion complète du méthane, CH₄ + 2 O₂ → CO₂ + 2 H₂O. On dispose initialement de 8,0 g de CH₄ et de 24,0 g de O₂, sans produits initiaux. La transformation est supposée totale selon cette équation. Déterminer le réactif limitant, puis les masses de CO₂ formé et de CH₄ restant. Données : M(CH₄) = 16,0 g/mol, M(O₂) = 32,0 g/mol et M(CO₂) = 44,0 g/mol.",
        correction: "Les quantités initiales sont n₀(CH₄) = 8,0/16,0 = 0,50 mol et n₀(O₂) = 24,0/32,0 = 0,75 mol.\nOn compare n₀(CH₄)/1 = 0,50 mol et n₀(O₂)/2 = 0,375 mol. Le dioxygène est limitant et xmax = 0,375 mol. La transformation étant supposée totale, xf = 0,375 mol.\nLa quantité de CO₂ formée est n(CO₂) = xf = 0,375 mol, donc m(CO₂) = 0,375 × 44,0 = 16,5 g.\nLa quantité de méthane restante est n(CH₄) = 0,50 − 0,375 = 0,125 mol. Sa masse vaut 0,125 × 16,0 = 2,0 g."
      }
    ]
  }
]);
