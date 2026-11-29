enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch35",
    titre: "Chapitre 35 : Acides carboxyliques, esters et synthèses",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch35-l1",
        titre: "Leçon 1 : Acides carboxyliques",
        blocs: [
          {
            type: "introduction",
            titre: "Une famille de composés organiques",
            texte: "Les acides carboxyliques interviennent dans de nombreux domaines : alimentation, industrie, synthèse de médicaments et chimie du vivant. Leur groupe caractéristique leur donne notamment un comportement acide en solution aqueuse."
          },
          {
            type: "definition",
            titre: "Groupe carboxyle",
            texte: "Un acide carboxylique possède le groupe carboxyle –COOH, qui associe un groupe carbonyle C=O et un groupe hydroxyle –OH sur le même carbone.\nPour un acide monocarboxylique simple, on écrit souvent R–COOH. R désigne un groupe carboné ; l’acide méthanoïque H–COOH est un cas particulier."
          },
          {
            type: "methode",
            titre: "Nommer un acide carboxylique simple",
            texte: "1. Choisir la chaîne principale contenant le carbone du groupe –COOH.\n2. Ce carbone porte le numéro 1.\n3. Nommer les éventuelles ramifications avec leurs indices.\n4. Utiliser le nom de l’alcane correspondant, précédé de « acide » et terminé par « -oïque »."
          },
          {
            type: "tableau",
            titre: "Exemples",
            entetes: ["Formule semi-développée", "Nom"],
            lignes: [
              ["H–COOH", "Acide méthanoïque"],
              ["CH₃–COOH", "Acide éthanoïque"],
              ["CH₃–CH₂–COOH", "Acide propanoïque"],
              ["CH₃–CH₂–CH₂–COOH", "Acide butanoïque"]
            ]
          },
          {
            type: "texte",
            titre: "Comportement dans l’eau",
            texte: "Un acide carboxylique R–COOH peut céder un proton à l’eau :\nR–COOH + H₂O ⇌ R–COO⁻ + H₃O⁺.\nLe couple acide/base est R–COOH / R–COO⁻. Les acides carboxyliques simples étudiés ici sont des acides faibles dans l’eau : leur réaction avec l’eau est limitée."
          },
          {
            type: "exemple",
            titre: "Acide éthanoïque",
            texte: "CH₃–COOH est l’acide éthanoïque. Sa base conjuguée est l’ion éthanoate CH₃–COO⁻.\nLa réaction avec l’eau s’écrit :\nCH₃–COOH + H₂O ⇌ CH₃–COO⁻ + H₃O⁺."
          },
          {
            type: "remarque",
            titre: "Propriétés et sécurité",
            texte: "Le groupe carboxyle permet notamment des liaisons hydrogène. La solubilité dans l’eau dépend aussi de la chaîne carbonée. Certains acides carboxyliques, surtout concentrés, sont irritants ou corrosifs : leurs manipulations doivent être encadrées."
          }
        ]
      },

      {
        id: "tle-sp-ch35-l2",
        titre: "Leçon 2 : Structure et nomenclature des esters",
        blocs: [
          {
            type: "definition",
            titre: "Groupe ester",
            texte: "Un ester carboxylique possède le groupe –COO–. On peut écrire sa structure générale R–COO–R′ : le groupe R′ est lié à l’oxygène situé après le carbonyle.\nR′ est un groupe carboné. Dans le cas du méthanoate, R est H."
          },
          {
            type: "schema",
            titre: "Deux parties dans un ester",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 185' role='img' aria-label='Formule générale d’un ester et repérage des deux parties'><rect width='650' height='185' fill='white'/><text x='190' y='90' font-size='28'>R–C–O–R′</text><line x1='240' y1='65' x2='240' y2='40' stroke='#333' stroke-width='2'/><line x1='246' y1='65' x2='246' y2='40' stroke='#333' stroke-width='2'/><text x='233' y='34' font-size='22'>O</text><path d='M175 110 L175 125 L280 125 L280 110' fill='none' stroke='#a43' stroke-width='2'/><text x='115' y='155' font-size='16'>partie issue de l’acide</text><path d='M300 110 L300 125 L385 125 L385 110' fill='none' stroke='#367' stroke-width='2'/><text x='315' y='155' font-size='16'>partie liée à l’alcool</text></svg>",
            legende: "Dans l’estérification d’un acide carboxylique par un alcool, la partie R–COO provient de l’acide et le groupe R′ provient de l’alcool R′–OH."
          },
          {
            type: "methode",
            titre: "Nommer un ester simple",
            texte: "Le nom comporte deux parties :\n1. La partie issue de l’acide se termine en « -oate » : éthanoate pour l’acide éthanoïque, propanoate pour l’acide propanoïque.\n2. Après « de », on nomme le groupe R′ lié à l’oxygène : méthyle, éthyle, propyle, etc.\nExemple : CH₃–COO–CH₂–CH₃ est l’éthanoate d’éthyle."
          },
          {
            type: "tableau",
            titre: "Quelques exemples",
            entetes: ["Formule", "Nom", "Acide et alcool associés"],
            lignes: [
              ["H–COO–CH₃", "Méthanoate de méthyle", "Acide méthanoïque et méthanol"],
              ["CH₃–COO–CH₃", "Éthanoate de méthyle", "Acide éthanoïque et méthanol"],
              ["CH₃–COO–CH₂–CH₃", "Éthanoate d’éthyle", "Acide éthanoïque et éthanol"],
              ["CH₃–CH₂–COO–CH₃", "Propanoate de méthyle", "Acide propanoïque et méthanol"]
            ]
          },
          {
            type: "exemple",
            titre: "Retrouver les réactifs",
            texte: "Pour CH₃–CH₂–COO–CH₃, la partie CH₃–CH₂–COO provient de l’acide propanoïque CH₃–CH₂–COOH. Le groupe CH₃ lié à l’oxygène provient du méthanol CH₃–OH. L’ester est le propanoate de méthyle."
          },
          {
            type: "remarque",
            titre: "Odeurs et sécurité",
            texte: "Certains esters ont des odeurs fruitées, mais une odeur ne suffit pas à identifier une substance et ne garantit pas son innocuité. Ne jamais sentir directement ni goûter un produit de laboratoire."
          }
        ]
      },

      {
        id: "tle-sp-ch35-l3",
        titre: "Leçon 3 : Estérification et hydrolyse",
        blocs: [
          {
            type: "definition",
            titre: "Estérification",
            texte: "Dans le modèle étudié, un acide carboxylique et un alcool réagissent pour former un ester et de l’eau :\nR–COOH + R′–OH ⇌ R–COO–R′ + H₂O.\nLa réaction est généralement lente et limitée dans les conditions usuelles. La double flèche indique qu’un équilibre peut s’établir."
          },
          {
            type: "definition",
            titre: "Hydrolyse d’un ester",
            texte: "L’hydrolyse d’un ester par l’eau est la transformation inverse de l’estérification dans ce modèle :\nR–COO–R′ + H₂O ⇌ R–COOH + R′–OH.\nElle conduit à un acide carboxylique et à un alcool."
          },
          {
            type: "schema",
            titre: "Estérification et transformation inverse",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 150' role='img' aria-label='Acide et alcool en équilibre avec ester et eau'><rect width='720' height='150' fill='white'/><rect x='20' y='45' width='230' height='55' rx='8' fill='#fff0dd' stroke='#a65'/><text x='42' y='78' font-size='18'>Acide + alcool</text><line x1='270' y1='60' x2='445' y2='60' stroke='#333' stroke-width='2'/><path d='M435 54 L447 60 L435 66' fill='none' stroke='#333' stroke-width='2'/><line x1='445' y1='85' x2='270' y2='85' stroke='#333' stroke-width='2'/><path d='M280 79 L268 85 L280 91' fill='none' stroke='#333' stroke-width='2'/><text x='292' y='42' font-size='14'>estérification</text><text x='310' y='113' font-size='14'>hydrolyse</text><rect x='465' y='45' width='230' height='55' rx='8' fill='#e2f2ff' stroke='#467'/><text x='495' y='78' font-size='18'>Ester + eau</text></svg>",
            legende: "Les deux transformations sont inverses. À l’équilibre, elles se poursuivent à la même vitesse : les quantités macroscopiques restent constantes."
          },
          {
            type: "exemple",
            titre: "Synthèse de l’éthanoate d’éthyle",
            texte: "L’acide éthanoïque réagit avec l’éthanol :\nCH₃–COOH + CH₃–CH₂–OH ⇌ CH₃–COO–CH₂–CH₃ + H₂O.\nL’ester formé est l’éthanoate d’éthyle. Les coefficients stœchiométriques de cette équation valent tous 1."
          },
          {
            type: "texte",
            titre: "Rôle d’un catalyseur et du chauffage",
            texte: "Un catalyseur adapté accélère l’atteinte de l’équilibre sans modifier sa composition à température fixée. Le chauffage peut accélérer la transformation ; une variation de température peut aussi modifier la composition de l’équilibre.\nNi le catalyseur ni le chauffage ne permettent, à eux seuls, d’affirmer que la transformation devient totale."
          },
          {
            type: "texte",
            titre: "Favoriser la formation de l’ester",
            texte: "Dans des conditions adaptées, un excès de l’un des réactifs ou l’élimination d’un produit au cours de la transformation peut déplacer l’équilibre vers la formation de davantage d’ester. L’effet précis dépend du système et du protocole."
          },
          {
            type: "remarque",
            titre: "Hydrolyse basique",
            texte: "L’hydrolyse d’un ester par une base forte conduit notamment à un ion carboxylate et à un alcool. Elle est généralement considérée comme pratiquement totale dans les conditions usuelles. Il ne faut pas la confondre avec l’hydrolyse par l’eau décrite par l’équilibre ci-dessus."
          }
        ]
      },

      {
        id: "tle-sp-ch35-l4",
        titre: "Leçon 4 : Bilan de matière et rendement",
        blocs: [
          {
            type: "introduction",
            titre: "Du bilan théorique à la synthèse",
            texte: "Une équation chimique permet de prévoir les quantités maximales de produits à partir des réactifs. En pratique, une transformation limitée, des réactions concurrentes ou des pertes lors de l’isolement peuvent réduire la quantité d’ester recueillie."
          },
          {
            type: "methode",
            titre: "Déterminer la quantité maximale théorique",
            texte: "Pour l’équation acide + alcool ⇌ ester + eau, dont les coefficients valent 1 :\n1. Calculer les quantités initiales d’acide et d’alcool.\n2. Identifier le réactif limitant en comparant ces quantités, si aucun produit n’est présent initialement.\n3. La quantité maximale théorique d’ester est égale à la quantité initiale du réactif limitant, si la transformation allait jusqu’à sa consommation complète.\n4. Comparer cette valeur à la quantité effectivement obtenue."
          },
          {
            type: "definition",
            titre: "Rendement",
            texte: "Le rendement d’une synthèse s’écrit :\nη = n(ester obtenu) / n(ester maximal théorique).\nOn multiplie η par 100 pour l’exprimer en pourcentage. Pour une même espèce, on peut aussi utiliser le rapport des masses obtenue et maximale théorique."
          },
          {
            type: "exemple",
            titre: "Calculer un rendement",
            texte: "On introduit 0,20 mol d’acide et 0,30 mol d’alcool. Aucun produit n’est présent initialement. L’équation est 1:1 : l’acide est limitant et la quantité maximale théorique d’ester est 0,20 mol.\nOn récupère 0,12 mol d’ester : η = 0,12 / 0,20 = 0,60, soit 60 %."
          },
          {
            type: "remarque",
            titre: "Équilibre et produit isolé",
            texte: "La quantité d’ester formée dans le mélange à l’équilibre n’est pas nécessairement égale à la quantité d’ester pur isolée après séparation. Le rendement doit être calculé avec la quantité précisée dans l’énoncé."
          },
          {
            type: "texte",
            titre: "Une synthèse au laboratoire",
            texte: "Une synthèse comprend généralement la transformation chimique, la séparation du produit, sa purification éventuelle et son identification. Le choix du matériel et des conditions dépend des substances et du protocole.\nLes solvants, acides et produits organiques peuvent être inflammables, irritants ou toxiques. Les manipulations se font dans un laboratoire adapté, sous encadrement et avec les protections prescrites."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quel est le groupe caractéristique d’un acide carboxylique ?",
        correction: "Un acide carboxylique possède le groupe carboxyle –COOH."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Nommer CH₃–CH₂–COOH.",
        correction: "La chaîne contenant le carbone du groupe carboxyle compte trois carbones. La molécule est l’acide propanoïque."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Donner la base conjuguée de l’acide éthanoïque CH₃–COOH.",
        correction: "Après perte de H⁺, l’acide éthanoïque donne l’ion éthanoate CH₃–COO⁻."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Nommer l’ester CH₃–COO–CH₃.",
        correction: "La partie CH₃–COO provient de l’acide éthanoïque et le groupe lié à l’oxygène est méthyle. L’ester est l’éthanoate de méthyle."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quels produits forme-t-on lors de l’estérification d’un acide carboxylique par un alcool ?",
        correction: "On forme un ester et de l’eau. Dans le modèle usuel, la transformation peut être limitée par la réaction inverse."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Écrire l’équation de l’estérification de l’acide éthanoïque par le méthanol et nommer l’ester.",
        correction: "CH₃–COOH + CH₃–OH ⇌ CH₃–COO–CH₃ + H₂O.\nL’ester formé est l’éthanoate de méthyle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quels acide carboxylique et alcool sont associés à l’ester CH₃–CH₂–COO–CH₃ ? Nommer cet ester.",
        correction: "La partie CH₃–CH₂–COO provient de l’acide propanoïque CH₃–CH₂–COOH. Le groupe CH₃ lié à l’oxygène provient du méthanol CH₃–OH. L’ester est le propanoate de méthyle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Écrire l’équation de l’hydrolyse par l’eau de l’éthanoate d’éthyle.",
        correction: "CH₃–COO–CH₂–CH₃ + H₂O ⇌ CH₃–COOH + CH₃–CH₂–OH.\nLes produits sont l’acide éthanoïque et l’éthanol."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quel est le rôle d’un catalyseur dans une estérification ? Modifie-t-il la composition de l’équilibre à température fixée ?",
        correction: "Un catalyseur adapté accélère l’atteinte de l’équilibre. Il ne modifie pas la composition de cet équilibre à température fixée."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On introduit 0,15 mol d’acide et 0,10 mol d’alcool, sans produit initial. L’équation d’estérification est 1:1. Déterminer le réactif limitant et la quantité maximale théorique d’ester.",
        correction: "Une mole d’acide réagit avec une mole d’alcool. L’alcool, présent en plus petite quantité, est le réactif limitant. La quantité maximale théorique d’ester est 0,10 mol."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "La quantité maximale théorique d’un ester est 0,25 mol. On en isole 0,15 mol. Calculer le rendement.",
        correction: "η = n(obtenu) / n(maximal théorique) = 0,15 / 0,25 = 0,60. Le rendement est donc de 60 %."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On fait réagir de l’acide propanoïque avec l’éthanol. Écrire l’équation de la réaction et nommer l’ester formé.",
        correction: "CH₃–CH₂–COOH + CH₃–CH₂–OH ⇌ CH₃–CH₂–COO–CH₂–CH₃ + H₂O.\nLa partie acide donne « propanoate » et le groupe issu de l’alcool est éthyle. L’ester est le propanoate d’éthyle."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On introduit 0,30 mol d’acide et 0,20 mol d’alcool. Aucun produit n’est présent initialement. À l’équilibre, 0,12 mol d’ester est présente dans le mélange. Calculer les quantités d’acide et d’alcool restantes, puis le rapport entre la quantité d’ester formée et sa quantité maximale théorique.",
        correction: "La réaction est 1:1:1:1. La formation de 0,12 mol d’ester correspond à la consommation de 0,12 mol de chaque réactif.\nn(acide restant) = 0,30 − 0,12 = 0,18 mol.\nn(alcool restant) = 0,20 − 0,12 = 0,08 mol.\nL’alcool est le réactif limitant et nmax(ester) = 0,20 mol. Le rapport vaut 0,12 / 0,20 = 0,60, soit 60 %. Il concerne l’ester présent à l’équilibre, pas nécessairement l’ester isolé."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : on fait réagir 0,20 mol d’acide éthanoïque avec 0,30 mol d’éthanol, sans produit initial. On isole finalement 13,2 g d’éthanoate d’éthyle pur. Donnée : M(éthanoate d’éthyle) = 88,0 g·mol⁻¹. 1. Écrire l’équation. 2. Identifier le réactif limitant et calculer la quantité maximale théorique d’ester. 3. Calculer la quantité d’ester isolé et le rendement. 4. Citer deux raisons possibles pour lesquelles le rendement n’atteint pas 100 %.",
        correction: "1. CH₃–COOH + CH₃–CH₂–OH ⇌ CH₃–COO–CH₂–CH₃ + H₂O.\n2. Les coefficients des réactifs valent 1. L’acide, introduit à 0,20 mol, est limitant devant 0,30 mol d’éthanol. La quantité maximale théorique d’ester est 0,20 mol.\n3. n(ester isolé) = m / M = 13,2 / 88,0 = 0,150 mol. Le rendement vaut η = 0,150 / 0,20 = 0,75, soit 75 %.\n4. La réaction peut être limitée par l’équilibre ; une partie du produit peut aussi être perdue lors de la séparation ou de la purification. Des réactions concurrentes peuvent également réduire la quantité recueillie."
      }
    ]
  }
]);
