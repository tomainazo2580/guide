enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch8",
    titre: "Chapitre 8 : Fécondation et diversité des descendants",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch8-l1",
        titre: "Leçon 1 : La rencontre des gamètes",
        blocs: [
          {
            type: "introduction",
            titre: "Le rôle de la fécondation",
            texte: "La reproduction sexuée associe généralement deux cellules reproductrices, les gamètes. La fécondation réunit leur information génétique et forme une cellule-œuf, ou zygote. Chez l’être humain, les gamètes sont le spermatozoïde et l’ovocyte."
          },
          {
            type: "definition",
            titre: "Fécondation et cellule-œuf",
            texte: "La fécondation comprend la fusion des gamètes et la réunion de leurs patrimoines génétiques. La cellule-œuf qui en résulte est la première cellule du nouvel individu. Elle peut ensuite se diviser par mitoses et participer au développement embryonnaire."
          },
          {
            type: "texte",
            titre: "Chez l’être humain",
            texte: "La rencontre entre un spermatozoïde et un ovocyte a lieu généralement dans une trompe utérine. La fusion avec le spermatozoïde déclenche des modifications qui empêchent normalement l’entrée d’autres spermatozoïdes. L’ovocyte achève alors sa seconde division de méiose ; les patrimoines génétiques maternel et paternel sont ensuite réunis."
          },
          {
            type: "schema",
            titre: "Fécondation et première division",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 220' role='img' aria-label='Deux gamètes haploïdes donnent une cellule-œuf diploïde, puis deux cellules par mitose'><circle cx='100' cy='100' r='52' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='100' y='96' text-anchor='middle' font-size='15'>Gamète 1</text><text x='100' y='119' text-anchor='middle' font-size='16'>n</text><circle cx='245' cy='100' r='52' fill='#fce7f3' stroke='#db2777' stroke-width='2'/><text x='245' y='96' text-anchor='middle' font-size='15'>Gamète 2</text><text x='245' y='119' text-anchor='middle' font-size='16'>n</text><text x='172' y='106' text-anchor='middle' font-size='24'>+</text><path d='M305 100 H380' stroke='#374151' stroke-width='3'/><path d='M370 94 L380 100 L370 106' fill='none' stroke='#374151' stroke-width='3'/><circle cx='445' cy='100' r='58' fill='#dcfce7' stroke='#16a34a' stroke-width='2'/><text x='445' y='96' text-anchor='middle' font-size='15'>Cellule-œuf</text><text x='445' y='119' text-anchor='middle' font-size='16'>2n</text><path d='M510 100 H575' stroke='#374151' stroke-width='3'/><path d='M565 94 L575 100 L565 106' fill='none' stroke='#374151' stroke-width='3'/><circle cx='620' cy='78' r='35' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><circle cx='690' cy='125' r='35' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='620' y='84' text-anchor='middle' font-size='16'>2n</text><text x='690' y='131' text-anchor='middle' font-size='16'>2n</text><text x='342' y='76' text-anchor='middle' font-size='13'>Fécondation</text><text x='545' y='76' text-anchor='middle' font-size='13'>Mitose</text><text x='380' y='200' text-anchor='middle' font-size='14'>Modèle simplifié d’une reproduction sexuée</text></svg>",
            legende: "Dans ce modèle, deux gamètes haploïdes contribuent chacun à un jeu de chromosomes. La cellule-œuf est diploïde ; sa mitose conserve normalement ce nombre dans chaque cellule fille."
          },
          {
            type: "remarque",
            titre: "Un modèle général",
            texte: "Les modalités de rencontre des gamètes varient selon les espèces. Les étapes détaillées de la reproduction humaine seront étudiées dans les chapitres suivants."
          }
        ]
      },

      {
        id: "tle-svt-ch8-l2",
        titre: "Leçon 2 : Rétablissement du nombre de chromosomes",
        blocs: [
          {
            type: "texte",
            titre: "L’alternance de la méiose et de la fécondation",
            texte: "Dans le modèle étudié, la méiose réduit le nombre de jeux de chromosomes de deux à un. La fécondation réunit ensuite deux gamètes haploïdes et rétablit deux jeux dans la cellule-œuf. Cette alternance contribue à maintenir le nombre chromosomique caractéristique de l’espèce d’une génération à l’autre."
          },
          {
            type: "tableau",
            titre: "Exemples de comptage",
            entetes: ["Cellule diploïde de l’espèce", "Gamète normal", "Cellule-œuf normale"],
            lignes: [
              ["2n = 4", "n = 2", "2 + 2 = 4 chromosomes"],
              ["2n = 10", "n = 5", "5 + 5 = 10 chromosomes"],
              ["2n = 46 chez l’être humain", "n = 23", "23 + 23 = 46 chromosomes"]
            ]
          },
          {
            type: "exemple",
            titre: "Les chromosomes humains",
            texte: "Un gamète humain normal apporte 23 chromosomes. La cellule-œuf reçoit normalement 23 chromosomes de chacun des deux parents : elle en possède donc 46, organisés en 23 paires. Dans chaque paire, un chromosome provient du gamète maternel et l’autre du gamète paternel."
          },
          {
            type: "remarque",
            titre: "Chromosomes homologues et allèles",
            texte: "Les chromosomes homologues d’une paire portent les mêmes gènes aux mêmes loci, mais pas nécessairement les mêmes allèles. La fécondation associe donc, pour chaque gène autosomique considéré dans le modèle diploïde, un allèle apporté par chaque parent."
          },
          {
            type: "methode",
            titre: "Résoudre un comptage",
            texte: "1. Relever le nombre diploïde 2n de l’espèce.\n2. Diviser par deux pour obtenir n, le nombre normal de chromosomes dans un gamète.\n3. Additionner les apports des deux gamètes : n + n = 2n.\n4. Préciser que le résultat suppose une méiose et une fécondation normales."
          },
          {
            type: "remarque",
            titre: "Des exceptions existent",
            texte: "Une erreur de séparation pendant la méiose peut conduire à un gamète possédant un nombre inhabituel de chromosomes. La fécondation par un tel gamète peut produire une cellule-œuf dont le nombre de chromosomes diffère du nombre habituel."
          }
        ]
      },

      {
        id: "tle-svt-ch8-l3",
        titre: "Leçon 3 : Fécondation et combinaisons d’allèles",
        blocs: [
          {
            type: "introduction",
            titre: "Une nouvelle association",
            texte: "Les gamètes issus de la méiose peuvent porter différentes associations d’allèles. La fécondation réunit deux gamètes : elle forme ainsi une nouvelle combinaison d’allèles dans la cellule-œuf. Elle ne crée pas nécessairement de nouveaux allèles ; elle associe ceux apportés par les parents."
          },
          {
            type: "definition",
            titre: "Génotype",
            texte: "Le génotype est la constitution génétique d’un individu. Pour un gène donné, dans un modèle diploïde simple, on l’écrit à l’aide des deux allèles reçus : par exemple AA, Aa ou aa."
          },
          {
            type: "schema",
            titre: "Croisement simplifié : Aa × Aa",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 290' role='img' aria-label='Tableau de croisement entre deux parents Aa donnant AA, Aa, Aa et aa'><text x='325' y='28' text-anchor='middle' font-size='17'>Gamètes du parent 2</text><text x='325' y='58' text-anchor='middle' font-size='18'>A</text><text x='445' y='58' text-anchor='middle' font-size='18'>a</text><text x='95' y='135' text-anchor='middle' font-size='15'>Gamètes</text><text x='95' y='155' text-anchor='middle' font-size='15'>du parent 1</text><text x='210' y='123' text-anchor='middle' font-size='18'>A</text><text x='210' y='203' text-anchor='middle' font-size='18'>a</text><rect x='265' y='75' width='120' height='80' fill='#dbeafe' stroke='#374151'/><rect x='385' y='75' width='120' height='80' fill='#dcfce7' stroke='#374151'/><rect x='265' y='155' width='120' height='80' fill='#dcfce7' stroke='#374151'/><rect x='385' y='155' width='120' height='80' fill='#fce7f3' stroke='#374151'/><text x='325' y='123' text-anchor='middle' font-size='23'>AA</text><text x='445' y='123' text-anchor='middle' font-size='23'>Aa</text><text x='325' y='203' text-anchor='middle' font-size='23'>Aa</text><text x='445' y='203' text-anchor='middle' font-size='23'>aa</text><text x='325' y='270' text-anchor='middle' font-size='14'>Une case associe un gamète de chaque parent.</text></svg>",
            legende: "Si chaque parent produit autant de gamètes A que de gamètes a et si leur rencontre est aléatoire, les quatre cases sont équiprobables : 1/4 AA, 1/2 Aa et 1/4 aa."
          },
          {
            type: "texte",
            titre: "Génotype et phénotype",
            texte: "Le phénotype est l’ensemble des caractères observables à une échelle donnée. On ne peut pas déduire le phénotype de AA, Aa ou aa sans connaître la relation entre les allèles et le caractère étudié. Dans un modèle simple où A est dominant sur a, AA et Aa expriment le phénotype associé à A, tandis que aa exprime celui associé à a."
          },
          {
            type: "methode",
            titre: "Construire un tableau de croisement",
            texte: "1. Relever les génotypes des parents et les hypothèses de l’énoncé.\n2. Déterminer les types de gamètes possibles pour chaque parent et leurs proportions si elles sont connues.\n3. Placer les gamètes d’un parent en lignes et ceux de l’autre en colonnes.\n4. Réunir les allèles dans chaque case pour obtenir les génotypes possibles.\n5. Calculer les probabilités en tenant compte des proportions de gamètes ; déduire les phénotypes seulement si les relations entre allèles sont données."
          },
          {
            type: "exemple",
            titre: "Croisement Aa × aa",
            texte: "On suppose que le parent Aa produit 1/2 de gamètes A et 1/2 de gamètes a, tandis que le parent aa produit uniquement des gamètes a. La rencontre donne 1/2 de descendants Aa et 1/2 de descendants aa. Ces proportions sont des probabilités pour chaque descendant, pas une garantie pour une petite famille."
          }
        ]
      },

      {
        id: "tle-svt-ch8-l4",
        titre: "Leçon 4 : Diversité et probabilités",
        blocs: [
          {
            type: "texte",
            titre: "Pourquoi les descendants diffèrent-ils ?",
            texte: "La méiose peut produire des gamètes différents grâce à la répartition des chromosomes homologues et aux crossing-over. La rencontre d’un gamète de chaque parent associe ensuite leurs patrimoines génétiques. Des frères et sœurs peuvent donc avoir des génotypes différents, même s’ils ont les mêmes parents."
          },
          {
            type: "remarque",
            titre: "Combien de gamètes possibles ?",
            texte: "Dans un modèle simplifié sans crossing-over, une cellule à 2n chromosomes peut théoriquement produire jusqu’à 2ⁿ associations de chromosomes d’origine parentale, si les paires s’orientent indépendamment. Ce nombre décrit des possibilités dans l’ensemble des méioses, non le nombre de types produits par une seule méiose. Les crossing-over augmentent encore la diversité des associations d’allèles."
          },
          {
            type: "exemple",
            titre: "Trois paires de chromosomes",
            texte: "Pour 2n = 6, on a n = 3 paires. Dans le modèle sans crossing-over et avec orientation indépendante, le nombre théorique d’associations chromosomiques possibles est 2³ = 8. Une seule méiose produit généralement quatre cellules : elle ne peut donc pas produire à elle seule les huit associations."
          },
          {
            type: "methode",
            titre: "Interpréter une probabilité",
            texte: "Une probabilité de 1/4 signifie qu’un événement a une chance sur quatre de se produire dans les conditions du modèle. Elle ne garantit pas qu’il apparaîtra exactement une fois parmi quatre descendants. Pour calculer la probabilité de deux naissances successives, on multiplie les probabilités uniquement si l’on suppose les événements indépendants."
          },
          {
            type: "exemple",
            titre: "Deux descendants successifs",
            texte: "Dans le modèle Aa × Aa, la probabilité d’un descendant aa est 1/4. Si les génotypes de deux descendants successifs sont considérés indépendants, la probabilité qu’ils soient tous les deux aa est 1/4 × 1/4 = 1/16."
          },
          {
            type: "remarque",
            titre: "Limites des modèles",
            texte: "Les calculs simples supposent notamment des proportions de gamètes précisées, une rencontre aléatoire et l’absence de sélection modifiant les proportions étudiées. Dans la réalité, les caractères peuvent dépendre de plusieurs gènes et de l’environnement ; les probabilités d’un modèle doivent donc être interprétées avec ses hypothèses."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis la fécondation et la cellule-œuf.",
        correction: "La fécondation réunit deux gamètes et leurs patrimoines génétiques. La cellule-œuf, ou zygote, est la cellule qui en résulte."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Où la rencontre entre spermatozoïde et ovocyte a-t-elle généralement lieu chez l’être humain ?",
        correction: "Elle a généralement lieu dans une trompe utérine."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pourquoi dit-on que la fécondation rétablit normalement l’état diploïde ?",
        correction: "Chaque gamète apporte un jeu haploïde de chromosomes. La réunion des deux jeux donne normalement une cellule-œuf diploïde."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une espèce possède 2n = 12 chromosomes. Combien un gamète normal en possède-t-il ?",
        correction: "Le gamète possède n = 12 / 2 = 6 chromosomes."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Combien de chromosomes un gamète humain normal apporte-t-il à la cellule-œuf ? Combien celle-ci en possède-t-elle normalement ?",
        correction: "Chaque gamète apporte 23 chromosomes. La cellule-œuf en possède normalement 23 + 23 = 46."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "La fécondation crée-t-elle nécessairement de nouveaux allèles ?",
        correction: "Non. Elle associe des allèles apportés par les deux gamètes. Les mutations peuvent, quant à elles, créer de nouveaux allèles."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans une espèce, un gamète normal possède 7 chromosomes. Quel est le nombre habituel de chromosomes de la cellule-œuf ?",
        correction: "Chaque gamète apporte n = 7 chromosomes. La cellule-œuf possède normalement 7 + 7 = 14 chromosomes, donc 2n = 14."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule-œuf normale possède 20 chromosomes. Elle se divise par mitose. Combien de chromosomes chaque cellule fille possède-t-elle normalement ?",
        correction: "La mitose conserve normalement le nombre de chromosomes : chaque cellule fille en possède 20."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour un gène, un gamète porte l’allèle A et l’autre l’allèle a. Quel est le génotype de la cellule-œuf ? Peut-on déduire son phénotype sans autre information ?",
        correction: "La cellule-œuf est de génotype Aa. On ne peut pas déduire son phénotype sans connaître notamment la relation entre les allèles et le caractère étudié."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un modèle simple, deux parents sont de génotype Aa. Chacun produit autant de gamètes A que de gamètes a. Quelles sont les probabilités des génotypes AA, Aa et aa chez un descendant, si la rencontre des gamètes est aléatoire ?",
        correction: "Les quatre associations équiprobables sont AA, Aa, Aa et aa. Les probabilités sont donc : 1/4 AA, 1/2 Aa et 1/4 aa."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On croise Aa avec aa. Le parent Aa produit autant de gamètes A que de gamètes a ; l’autre produit uniquement des gamètes a. Quelles sont les probabilités des génotypes descendants ?",
        correction: "Un gamète A associé à a donne Aa ; un gamète a associé à a donne aa. On obtient 1/2 Aa et 1/2 aa."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule possède 2n = 8 chromosomes. Dans le modèle sans crossing-over et avec orientation indépendante des paires, combien d’associations chromosomiques sont théoriquement possibles dans l’ensemble des gamètes produits ?",
        correction: "Il y a n = 4 paires. Le nombre théorique d’associations est 2⁴ = 16. Une seule méiose ne produit généralement que quatre cellules et ne peut donc pas fournir à elle seule les 16 associations."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans le modèle Aa × Aa, la probabilité d’un descendant aa est 1/4. En supposant indépendants les génotypes de deux descendants successifs, calcule la probabilité qu’ils soient tous deux aa. Ce résultat garantit-il que cela arrivera une fois parmi 16 familles de deux enfants ?",
        correction: "La probabilité est 1/4 × 1/4 = 1/16. Elle ne garantit pas un résultat exact parmi 16 familles : elle décrit une chance théorique pour chaque paire de descendants dans les conditions du modèle."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une espèce animale possède 2n = 6 chromosomes. Pour un gène autosomique, deux parents sont Aa. On suppose que chacun produit autant de gamètes A que de gamètes a, que leur rencontre est aléatoire et que A est dominant sur a.\n1. Combien de chromosomes possède chaque gamète normal ? Combien la cellule-œuf en possède-t-elle normalement ?\n2. Quels sont les génotypes possibles des descendants et leurs probabilités ?\n3. Quelles sont les probabilités des deux phénotypes dans ce modèle ?\n4. Cite deux mécanismes expliquant que les descendants puissent être génétiquement différents.",
        correction: "1. Chaque gamète normal possède n = 3 chromosomes. La cellule-œuf en possède normalement 3 + 3 = 6.\n2. Le tableau Aa × Aa donne 1/4 AA, 1/2 Aa et 1/4 aa.\n3. Puisque A est dominant, AA et Aa présentent le phénotype associé à A : sa probabilité est 1/4 + 1/2 = 3/4. Le phénotype associé à a correspond à aa : sa probabilité est 1/4.\n4. La répartition des chromosomes homologues et les crossing-over pendant la méiose diversifient les gamètes. La rencontre des gamètes à la fécondation produit ensuite de nouvelles associations d’allèles."
      }
    ]
  }
]);
