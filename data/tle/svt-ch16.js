enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch16",
    titre: "Chapitre 16 : Transmission de deux caractères",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch16-l1",
        titre: "Leçon 1 : Étudier deux gènes",
        blocs: [
          {
            type: "introduction",
            titre: "Du croisement simple au croisement double",
            texte: "Dans un croisement simple, on étudie un gène. Dans ce chapitre, on suit deux gènes et les caractères associés. Il faut déterminer les allèles transmis ensemble dans chaque gamète avant de construire les génotypes des descendants."
          },
          {
            type: "texte",
            titre: "Un modèle à deux gènes",
            texte: "On considère deux gènes autosomiques : le premier possède les allèles A et a ; le second possède les allèles B et b. Un individu AaBb est hétérozygote pour les deux gènes. Dans ce modèle diploïde, chaque gamète normal reçoit un allèle de chaque gène."
          },
          {
            type: "definition",
            titre: "Gènes indépendants",
            texte: "Deux gènes sont dits indépendants dans le modèle étudié lorsque la transmission des allèles de l’un est indépendante de celle des allèles de l’autre. C’est notamment le cas pour deux gènes situés sur deux paires différentes de chromosomes homologues, dans une méiose normale."
          },
          {
            type: "schema",
            titre: "Deux paires de chromosomes et quatre gamètes possibles",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 270' role='img' aria-label='Deux paires de chromosomes portent A et a, B et b ; les gamètes possibles sont AB, Ab, aB et ab'><text x='185' y='30' text-anchor='middle' font-size='17'>Individu AaBb</text><rect x='65' y='55' width='30' height='100' rx='15' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><rect x='125' y='55' width='30' height='100' rx='15' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='80' y='115' text-anchor='middle' font-size='19'>A</text><text x='140' y='115' text-anchor='middle' font-size='19'>a</text><rect x='220' y='65' width='30' height='80' rx='15' fill='#fce7f3' stroke='#db2777' stroke-width='2'/><rect x='280' y='65' width='30' height='80' rx='15' fill='#fce7f3' stroke='#db2777' stroke-width='2'/><text x='235' y='112' text-anchor='middle' font-size='19'>B</text><text x='295' y='112' text-anchor='middle' font-size='19'>b</text><path d='M335 105 H425' stroke='#374151' stroke-width='3'/><path d='M415 99 L425 105 L415 111' fill='none' stroke='#374151' stroke-width='3'/><text x='380' y='90' text-anchor='middle' font-size='14'>méiose</text><text x='570' y='40' text-anchor='middle' font-size='16'>Gamètes possibles</text><rect x='455' y='60' width='90' height='50' rx='8' fill='#dcfce7' stroke='#16a34a'/><rect x='565' y='60' width='90' height='50' rx='8' fill='#dcfce7' stroke='#16a34a'/><rect x='455' y='130' width='90' height='50' rx='8' fill='#dcfce7' stroke='#16a34a'/><rect x='565' y='130' width='90' height='50' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='500' y='92' text-anchor='middle' font-size='19'>AB</text><text x='610' y='92' text-anchor='middle' font-size='19'>Ab</text><text x='500' y='162' text-anchor='middle' font-size='19'>aB</text><text x='610' y='162' text-anchor='middle' font-size='19'>ab</text><text x='380' y='225' text-anchor='middle' font-size='14'>Dans l’ensemble des gamètes : 1/4 pour chaque type dans ce modèle.</text></svg>",
            legende: "Les deux gènes sont ici situés sur des paires différentes. Une seule méiose ne produit pas nécessairement les quatre types ; les proportions indiquées concernent l’ensemble des gamètes dans le modèle."
          },
          {
            type: "remarque",
            titre: "Indépendance à vérifier",
            texte: "La notation AaBb ne suffit pas à garantir que les quatre types de gamètes sont équiprobables. Si les gènes sont liés sur un même chromosome, leurs proportions peuvent être différentes. Il faut utiliser les hypothèses ou les données de l’énoncé."
          }
        ]
      },

      {
        id: "tle-svt-ch16-l2",
        titre: "Leçon 2 : Déterminer les gamètes",
        blocs: [
          {
            type: "texte",
            titre: "Combiner les allèles",
            texte: "Pour un individu AaBb dont les deux gènes se transmettent indépendamment, la probabilité de transmettre A est 1/2 et celle de transmettre B est 1/2. La probabilité du gamète AB est donc 1/2 × 1/2 = 1/4. Le même raisonnement donne 1/4 pour Ab, aB et ab."
          },
          {
            type: "tableau",
            titre: "Gamètes dans le modèle indépendant",
            entetes: ["Génotype parental", "Gamètes possibles et probabilités"],
            lignes: [
              ["AABB", "AB : 1"],
              ["AABb", "AB : 1/2 ; Ab : 1/2"],
              ["AaBB", "AB : 1/2 ; aB : 1/2"],
              ["AaBb", "AB, Ab, aB et ab : 1/4 chacun"],
              ["aabb", "ab : 1"]
            ]
          },
          {
            type: "methode",
            titre: "Écrire les gamètes sans en oublier",
            texte: "1. Pour chaque gène, écrire les allèles que le parent peut transmettre.\n2. Associer un allèle du premier gène à un allèle du second.\n3. Vérifier que chaque gamète comporte un seul allèle de chaque gène.\n4. Si l’indépendance est donnée, multiplier les probabilités des allèles associés.\n5. Vérifier que la somme des probabilités des gamètes vaut 1."
          },
          {
            type: "exemple",
            titre: "Parent Aabb",
            texte: "Pour le premier gène, le parent transmet A ou a avec une probabilité de 1/2. Pour le second, il transmet toujours b. Ses gamètes sont donc Ab et ab, chacun avec une probabilité de 1/2."
          },
          {
            type: "remarque",
            titre: "Une cellule, deux allèles différents",
            texte: "Un gamète AB contient l’allèle A du premier gène et l’allèle B du second. Il ne contient pas les deux allèles A et a du premier gène dans le modèle d’une méiose normale."
          }
        ]
      },

      {
        id: "tle-svt-ch16-l3",
        titre: "Leçon 3 : Croisements à deux caractères",
        blocs: [
          {
            type: "texte",
            titre: "Croisement de deux doubles hétérozygotes",
            texte: "Dans le croisement AaBb × AaBb, chaque parent produit les gamètes AB, Ab, aB et ab à raison de 1/4 chacun si les deux gènes sont indépendants. Leur association aléatoire donne 16 cases équiprobables dans un tableau de croisement."
          },
          {
            type: "tableau",
            titre: "Tableau de croisement AaBb × AaBb",
            entetes: ["Gamètes", "AB", "Ab", "aB", "ab"],
            lignes: [
              ["AB", "AABB", "AABb", "AaBB", "AaBb"],
              ["Ab", "AABb", "AAbb", "AaBb", "Aabb"],
              ["aB", "AaBB", "AaBb", "aaBB", "aaBb"],
              ["ab", "AaBb", "Aabb", "aaBb", "aabb"]
            ]
          },
          {
            type: "texte",
            titre: "Les proportions phénotypiques",
            texte: "Supposons que A soit complètement dominant sur a et B complètement dominant sur b, et que chaque gène détermine le caractère étudié sans modifier l’expression de l’autre. On note A– un génotype AA ou Aa, et B– un génotype BB ou Bb. Les quatre catégories phénotypiques attendues sont alors : A–B– : 9/16 ; A–bb : 3/16 ; aaB– : 3/16 ; aabb : 1/16."
          },
          {
            type: "schema",
            titre: "Retrouver la proportion 9/16",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 200' role='img' aria-label='Trois quarts de phénotype A multipliés par trois quarts de phénotype B donnent neuf seizièmes'><rect x='20' y='45' width='190' height='65' rx='9' fill='#dbeafe' stroke='#2563eb'/><text x='115' y='72' text-anchor='middle' font-size='15'>Phénotype A</text><text x='115' y='96' text-anchor='middle' font-size='17'>3/4</text><text x='240' y='86' text-anchor='middle' font-size='24'>×</text><rect x='270' y='45' width='190' height='65' rx='9' fill='#fce7f3' stroke='#db2777'/><text x='365' y='72' text-anchor='middle' font-size='15'>Phénotype B</text><text x='365' y='96' text-anchor='middle' font-size='17'>3/4</text><text x='490' y='86' text-anchor='middle' font-size='24'>=</text><rect x='520' y='45' width='175' height='65' rx='9' fill='#dcfce7' stroke='#16a34a'/><text x='607' y='72' text-anchor='middle' font-size='15'>A et B</text><text x='607' y='96' text-anchor='middle' font-size='17'>9/16</text><text x='360' y='160' text-anchor='middle' font-size='14'>Cette multiplication suppose l’indépendance des deux transmissions.</text></svg>",
            legende: "Pour AaBb × AaBb dans le modèle indépendant : P(A–) = 3/4 et P(B–) = 3/4, donc P(A–B–) = 9/16."
          },
          {
            type: "methode",
            titre: "Utiliser le produit de deux probabilités",
            texte: "Si l’indépendance des deux transmissions est justifiée, on peut étudier séparément Aa × Aa et Bb × Bb. Pour obtenir une combinaison, multiplier les probabilités correspondantes : par exemple P(A–bb) = 3/4 × 1/4 = 3/16. Cette méthode ne remplace pas la vérification des hypothèses."
          },
          {
            type: "remarque",
            titre: "Le rapport 9 : 3 : 3 : 1 n’est pas universel",
            texte: "Il dépend ici de deux gènes indépendants, d’une dominance complète pour chacun, de gamètes aux proportions prévues et d’une rencontre aléatoire. Des gènes liés ou d’autres relations entre gènes et caractères peuvent conduire à d’autres proportions."
          }
        ]
      },

      {
        id: "tle-svt-ch16-l4",
        titre: "Leçon 4 : Croisement-test et interprétation",
        blocs: [
          {
            type: "definition",
            titre: "Croisement-test à deux gènes",
            texte: "Dans le modèle étudié, un croisement-test associe l’individu étudié à un individu double homozygote récessif aabb. Celui-ci ne produit que des gamètes ab. Les génotypes des descendants révèlent alors les allèles apportés par l’autre parent."
          },
          {
            type: "tableau",
            titre: "Croisement-test AaBb × aabb : gènes indépendants",
            entetes: ["Gamète du parent AaBb", "Gamète du parent aabb", "Génotype descendant", "Probabilité"],
            lignes: [
              ["AB", "ab", "AaBb", "1/4"],
              ["Ab", "ab", "Aabb", "1/4"],
              ["aB", "ab", "aaBb", "1/4"],
              ["ab", "ab", "aabb", "1/4"]
            ]
          },
          {
            type: "texte",
            titre: "Interpréter les résultats",
            texte: "Si A et B sont complètement dominants et si les deux caractères sont reconnaissables, les quatre génotypes du tableau correspondent à quatre phénotypes. Dans le modèle indépendant, ils sont attendus dans les proportions 1/4, 1/4, 1/4 et 1/4."
          },
          {
            type: "exemple",
            titre: "Prévision d’effectifs",
            texte: "Pour 200 descendants, le modèle prévoit en moyenne 200 × 1/4 = 50 descendants dans chaque catégorie. Les effectifs réellement observés peuvent varier autour de ces valeurs."
          },
          {
            type: "methode",
            titre: "Résoudre et rédiger",
            texte: "1. Définir les deux gènes, les allèles et les relations de dominance.\n2. Écrire les génotypes parentaux.\n3. Vérifier si l’indépendance est donnée ou justifiée.\n4. Déterminer les gamètes et leurs probabilités.\n5. Construire un tableau ou utiliser des produits de probabilités si l’indépendance le permet.\n6. Traduire les génotypes en phénotypes et conclure avec les hypothèses."
          },
          {
            type: "remarque",
            titre: "Comparer aux observations",
            texte: "Un écart entre effectifs observés et prévus peut être dû au hasard, surtout sur un petit échantillon, ou à des hypothèses inadaptées. Un écart seul ne suffit pas à identifier sa cause ; l’étude des gènes liés sera approfondie au chapitre 18."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Que signifie le génotype AaBb pour les deux gènes étudiés ?",
        correction: "L’individu possède les allèles A et a pour le premier gène, et B et b pour le second. Il est hétérozygote pour chacun des deux gènes."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans le modèle diploïde étudié, combien d’allèles de chaque gène un gamète normal reçoit-il ?",
        correction: "Il reçoit un allèle de chaque gène : par exemple A pour le premier et b pour le second, ce qui donne le gamète Ab."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel type de gamète un individu aabb produit-il pour les deux gènes étudiés ?",
        correction: "Il produit uniquement des gamètes ab dans le modèle d’une méiose normale."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que signifie la notation A– dans un modèle à dominance complète de A sur a ?",
        correction: "Elle désigne un génotype contenant au moins un allèle A : AA ou Aa. Les deux présentent le phénotype associé à A dans ce modèle."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Deux gènes situés sur deux paires différentes de chromosomes se transmettent-ils indépendamment dans le modèle d’une méiose normale ?",
        correction: "Oui. L’orientation des deux paires est indépendante dans ce modèle, ce qui permet une transmission indépendante des allèles des deux gènes."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Le génotype AaBb suffit-il à affirmer que les gamètes AB, Ab, aB et ab sont équiprobables ?",
        correction: "Non. Il faut notamment savoir si les deux gènes se transmettent indépendamment. S’ils sont liés, les proportions peuvent être différentes."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un individu AABb produit ses gamètes dans le modèle usuel. Quels sont leurs types et leurs probabilités ?",
        correction: "Il transmet toujours A pour le premier gène et B ou b avec une probabilité de 1/2 pour le second. Ses gamètes sont AB et Ab, chacun avec une probabilité de 1/2."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Les deux gènes d’un individu AaBb sont indépendants. Donne les types de gamètes et leurs probabilités.",
        correction: "Les gamètes sont AB, Ab, aB et ab. Chaque type a une probabilité de 1/2 × 1/2 = 1/4."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On croise AABB avec aabb. Quel est le génotype des descendants dans le modèle simple ?",
        correction: "Le premier parent produit des gamètes AB et le second des gamètes ab. Tous les descendants sont théoriquement AaBb."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour AaBb × aabb, les gènes sont indépendants. Quels sont les génotypes possibles des descendants et leurs probabilités ?",
        correction: "Le parent AaBb produit AB, Ab, aB et ab à raison de 1/4 chacun ; le parent aabb produit ab. Les descendants sont donc AaBb, Aabb, aaBb et aabb, chacun avec une probabilité de 1/4."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans le croisement AaBb × AaBb, les gènes sont indépendants et A et B sont complètement dominants. Calcule la probabilité du phénotype A–B–.",
        correction: "Pour Aa × Aa, P(A–) = 3/4. Pour Bb × Bb, P(B–) = 3/4. Les transmissions étant indépendantes, P(A–B–) = 3/4 × 3/4 = 9/16."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Avec les mêmes hypothèses pour AaBb × AaBb, calcule la probabilité d’un descendant aabb.",
        correction: "P(aa) = 1/4 et P(bb) = 1/4. Par indépendance, P(aabb) = 1/4 × 1/4 = 1/16."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans un croisement-test AaBb × aabb, les deux gènes sont indépendants et chaque catégorie est attendue avec une probabilité de 1/4. Sur 160 descendants, quel effectif théorique attend-on dans chaque catégorie ? Doit-on forcément observer exactement cet effectif ?",
        correction: "L’effectif théorique est 160 × 1/4 = 40 dans chaque catégorie. Non : les observations peuvent varier autour de ces valeurs à cause du hasard."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : chez une plante, deux caractères sont étudiés. Le gène A/a détermine la forme des graines et le gène B/b leur couleur. A et B sont complètement dominants sur a et b. Les deux gènes sont situés sur des paires de chromosomes différentes et on suppose une méiose normale et une rencontre aléatoire des gamètes. On croise deux plantes AaBb.\n1. Donne les gamètes possibles de chaque parent et leurs probabilités.\n2. Détermine la probabilité du génotype aabb.\n3. Détermine les probabilités des quatre catégories phénotypiques A–B–, A–bb, aaB– et aabb.\n4. Sur 320 descendants, donne l’effectif théorique de chaque catégorie.\n5. Explique pourquoi les effectifs observés peuvent être différents.",
        correction: "1. Chaque parent produit AB, Ab, aB et ab avec une probabilité de 1/4 chacun.\n2. P(aa) = 1/4 et P(bb) = 1/4. Les transmissions étant indépendantes, P(aabb) = 1/16.\n3. P(A–B–) = 3/4 × 3/4 = 9/16 ; P(A–bb) = 3/4 × 1/4 = 3/16 ; P(aaB–) = 1/4 × 3/4 = 3/16 ; P(aabb) = 1/16.\n4. Sur 320 descendants, les effectifs théoriques sont respectivement 180, 60, 60 et 20.\n5. Ces valeurs sont des prévisions fondées sur des probabilités. Les effectifs observés peuvent s’en écarter par hasard ; il faut aussi vérifier que les hypothèses du modèle conviennent."
      }
    ]
  }
]);
