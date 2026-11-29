enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch36",
    titre: "Chapitre 36 : Grandes classes de réactions organiques",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch36-l1",
        titre: "Leçon 1 : Reconnaître les transformations organiques",
        blocs: [
          {
            type: "introduction",
            titre: "Comparer les structures",
            texte: "Une transformation organique modifie les liaisons d’une ou plusieurs molécules. Pour la classer, on compare les structures des réactifs et des produits : quels groupes ont été ajoutés, remplacés ou éliminés ? Une même transformation peut aussi être décrite du point de vue de l’oxydoréduction."
          },
          {
            type: "definition",
            titre: "Addition",
            texte: "Dans une réaction d’addition, des atomes ou des groupes se fixent sur une molécule possédant généralement une liaison multiple. Une liaison double C=C peut ainsi devenir une liaison simple C–C."
          },
          {
            type: "definition",
            titre: "Substitution",
            texte: "Dans une substitution, un atome ou un groupe d’atomes d’une molécule est remplacé par un autre."
          },
          {
            type: "definition",
            titre: "Élimination",
            texte: "Dans une élimination, des atomes ou groupes sont retirés d’une molécule. Cette transformation conduit souvent à la formation d’une liaison multiple."
          },
          {
            type: "tableau",
            titre: "Trois classes à distinguer",
            entetes: ["Classe", "Modification caractéristique", "Exemple de bilan"],
            lignes: [
              ["Addition", "Fixation de groupes sur une liaison multiple", "Éthène + H₂ → éthane"],
              ["Substitution", "Remplacement d’un groupe par un autre", "Bromoéthane + HO⁻ → éthanol + Br⁻"],
              ["Élimination", "Retrait de groupes et formation possible d’une liaison multiple", "Éthanol → éthène + eau"]
            ]
          },
          {
            type: "methode",
            titre: "Classer une réaction",
            texte: "1. Comparer la formule de départ et celle du produit organique.\n2. Repérer les liaisons multiples et les groupes qui apparaissent ou disparaissent.\n3. Chercher si des groupes ont été ajoutés, remplacés ou éliminés.\n4. Vérifier que les autres produits indiqués permettent un bilan cohérent des atomes et des charges."
          },
          {
            type: "remarque",
            titre: "Une classification ne donne pas tout",
            texte: "Dire qu’une réaction est une addition, une substitution ou une élimination ne suffit pas à préciser sa vitesse, son mécanisme ou son rendement. Ces éléments dépendent des réactifs et des conditions."
          }
        ]
      },

      {
        id: "tle-sp-ch36-l2",
        titre: "Leçon 2 : Réactions d’addition",
        blocs: [
          {
            type: "introduction",
            titre: "Réagir sur une double liaison",
            texte: "Les alcènes possèdent une liaison double C=C. Dans les exemples étudiés ici, une addition transforme cette double liaison en liaison simple et fixe un groupe sur chacun des deux carbones concernés."
          },
          {
            type: "schema",
            titre: "Principe d’une addition sur C=C",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 185' role='img' aria-label='Une double liaison devient simple après addition de deux groupes'><rect width='650' height='185' fill='white'/><text x='35' y='85' font-size='24'>C=C</text><text x='145' y='85' font-size='22'>+</text><text x='190' y='85' font-size='24'>A–B</text><path d='M290 78 L385 78' stroke='#333' stroke-width='3'/><path d='M375 71 L387 78 L375 85' fill='none' stroke='#333' stroke-width='3'/><text x='420' y='85' font-size='24'>A–C–C–B</text><text x='25' y='135' font-size='15'>liaison double</text><text x='415' y='135' font-size='15'>liaison simple</text></svg>",
            legende: "Bilan schématique : les autres groupes liés aux carbones ne sont pas représentés."
          },
          {
            type: "exemple",
            titre: "Hydrogénation",
            texte: "L’addition de dihydrogène sur l’éthène donne l’éthane :\nCH₂=CH₂ + H₂ → CH₃–CH₃.\nCette transformation nécessite des conditions adaptées, notamment un catalyseur approprié."
          },
          {
            type: "exemple",
            titre: "Hydratation",
            texte: "L’addition d’eau sur l’éthène peut donner l’éthanol :\nCH₂=CH₂ + H₂O → CH₃–CH₂–OH.\nIl s’agit d’une hydratation de l’alcène. La transformation nécessite des conditions adaptées ; l’équation seule ne précise pas le protocole."
          },
          {
            type: "exemple",
            titre: "Addition d’un dihalogène",
            texte: "Dans des conditions adaptées, le dibrome peut s’additionner sur l’éthène :\nCH₂=CH₂ + Br₂ → CH₂Br–CH₂Br.\nUne liaison double est remplacée par une liaison simple et un atome de brome se fixe sur chacun des deux carbones."
          },
          {
            type: "remarque",
            titre: "Plusieurs produits possibles",
            texte: "Pour un alcène dissymétrique ou un réactif dissymétrique, plusieurs dispositions des groupes ajoutés peuvent être envisagées. La proportion des produits dépend des conditions. On ne peut pas toujours choisir un produit unique à partir de la seule formule globale."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Le dibrome et de nombreux réactifs organiques sont dangereux. Les transformations sont étudiées ici comme des bilans ; leur réalisation exige un laboratoire adapté et un protocole encadré."
          }
        ]
      },

      {
        id: "tle-sp-ch36-l3",
        titre: "Leçon 3 : Substitutions et éliminations",
        blocs: [
          {
            type: "definition",
            titre: "Substitution : un groupe en remplace un autre",
            texte: "Exemple de bilan en solution aqueuse, dans des conditions adaptées :\nCH₃–CH₂–Br + HO⁻ → CH₃–CH₂–OH + Br⁻.\nLe groupe –Br du bromoéthane est remplacé par –OH. La chaîne carbonée est conservée."
          },
          {
            type: "schema",
            titre: "Comparer substitution et élimination",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 190' role='img' aria-label='Une substitution remplace un groupe ; une élimination forme une double liaison'><rect width='700' height='190' fill='white'/><text x='20' y='40' font-size='17'>Substitution</text><text x='20' y='72' font-size='18'>CH₃–CH₂–Br</text><path d='M190 65 L275 65' stroke='#333' stroke-width='2'/><path d='M265 59 L277 65 L265 71' fill='none' stroke='#333' stroke-width='2'/><text x='295' y='72' font-size='18'>CH₃–CH₂–OH</text><text x='500' y='72' font-size='15'>Br remplacé par OH</text><text x='20' y='125' font-size='17'>Élimination</text><text x='20' y='157' font-size='18'>CH₃–CH₂–OH</text><path d='M190 150 L275 150' stroke='#333' stroke-width='2'/><path d='M265 144 L277 150 L265 156' fill='none' stroke='#333' stroke-width='2'/><text x='295' y='157' font-size='18'>CH₂=CH₂ + H₂O</text></svg>",
            legende: "Les réactifs supplémentaires et les conditions ne sont pas tous représentés. Le schéma met en évidence les modifications du composé organique."
          },
          {
            type: "definition",
            titre: "Élimination : formation d’une liaison multiple",
            texte: "La déshydratation de l’éthanol peut conduire à l’éthène :\nCH₃–CH₂–OH → CH₂=CH₂ + H₂O.\nUn groupe –OH et un H sont retirés du squelette organique ; une double liaison C=C se forme. La réaction nécessite des conditions adaptées."
          },
          {
            type: "exemple",
            titre: "Élimination à partir d’un dérivé halogéné",
            texte: "Dans des conditions adaptées, un dérivé halogéné peut perdre un atome d’hydrogène et un atome d’halogène portés par des carbones voisins. Une double liaison peut alors se former. Les produits et leur proportion dépendent de la structure et des conditions."
          },
          {
            type: "remarque",
            titre: "Réactions concurrentes",
            texte: "Selon le substrat, le réactif et les conditions, une substitution et une élimination peuvent être concurrentes. La formule du réactif organique ne suffit pas toujours à prédire le produit majoritaire."
          }
        ]
      },

      {
        id: "tle-sp-ch36-l4",
        titre: "Leçon 4 : Oxydation, réduction et stratégie de synthèse",
        blocs: [
          {
            type: "texte",
            titre: "Oxydation et réduction en chimie organique",
            texte: "Une transformation organique peut être étudiée comme une oxydation ou une réduction. Dans les exemples usuels, une oxydation du carbone correspond souvent à davantage de liaisons du carbone avec l’oxygène ou à moins de liaisons avec l’hydrogène. Une réduction correspond souvent à l’évolution inverse.\nCes repères ne remplacent pas un bilan redox complet lorsque celui-ci est demandé."
          },
          {
            type: "exemple",
            titre: "Oxydation d’un alcool",
            texte: "L’oxydation ménagée de l’éthanol peut donner l’éthanal :\nCH₃–CH₂OH → CH₃–CHO.\nLe squelette à deux carbones est conservé. Dans un bilan complet, il faut aussi tenir compte de l’oxydant et de ses produits."
          },
          {
            type: "exemple",
            titre: "Réduction d’un composé carbonylé",
            texte: "Dans des conditions adaptées, la réduction de l’éthanal peut donner l’éthanol :\nCH₃–CHO → CH₃–CH₂OH.\nCette écriture résume la transformation du composé organique ; elle ne représente pas le bilan complet du réducteur."
          },
          {
            type: "definition",
            titre: "Stratégie de synthèse",
            texte: "Une synthèse organique consiste à obtenir une espèce cible à partir de réactifs choisis. Elle peut comporter plusieurs transformations, suivies d’opérations de séparation, de purification et d’identification."
          },
          {
            type: "methode",
            titre: "Analyser une suite de transformations",
            texte: "1. Identifier la fonction présente dans chaque espèce.\n2. Comparer deux étapes successives et reconnaître la modification du squelette ou du groupe caractéristique.\n3. Classer la transformation si les informations le permettent.\n4. Vérifier la cohérence des atomes et des fonctions, sans inventer de conditions non fournies.\n5. Distinguer le produit formé dans le mélange du produit finalement isolé et purifié."
          },
          {
            type: "exemple",
            titre: "D’un alcène à un acide",
            texte: "Une suite théorique possible est :\nCH₂=CH₂ → CH₃–CH₂OH → CH₃–CHO → CH₃–COOH.\nLa première étape peut être une hydratation. Les suivantes sont des oxydations ménagées successives. Chaque étape exige des conditions adaptées et peut avoir un rendement inférieur à 100 %."
          },
          {
            type: "remarque",
            titre: "Sécurité et déchets",
            texte: "Une équation ne constitue pas un protocole expérimental. Certaines synthèses utilisent des réactifs inflammables, toxiques ou corrosifs. Les manipulations et l’élimination des déchets doivent suivre les consignes d’un laboratoire encadré."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définir une réaction d’addition.",
        correction: "Une addition fixe des atomes ou des groupes sur une molécule, généralement au niveau d’une liaison multiple. Une double liaison peut devenir simple."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans une substitution, que devient un groupe de la molécule de départ ?",
        correction: "Un atome ou un groupe d’atomes est remplacé par un autre."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Classer la réaction CH₂=CH₂ + H₂ → CH₃–CH₃.",
        correction: "C’est une addition de dihydrogène, appelée hydrogénation. La double liaison C=C devient simple et un hydrogène se fixe sur chaque carbone."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Classer la transformation CH₃–CH₂–OH → CH₂=CH₂ + H₂O.",
        correction: "C’est une élimination, plus précisément une déshydratation de l’éthanol : de l’eau est formée et une double liaison apparaît."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "L’oxydation ménagée de l’éthanol peut donner l’éthanal. La chaîne carbonée est-elle conservée ?",
        correction: "Oui. CH₃–CH₂OH et CH₃–CHO possèdent tous deux deux carbones ; dans cette oxydation ménagée, le squelette carboné est conservé."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Compléter et classer le bilan : CH₂=CH₂ + Br₂ → ...",
        correction: "CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br. C’est une addition de dibrome sur la double liaison."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Classer la réaction CH₃–CH₂–Br + HO⁻ → CH₃–CH₂–OH + Br⁻. Quel groupe est remplacé ?",
        correction: "C’est une substitution : le groupe –Br du bromoéthane est remplacé par –OH pour former l’éthanol."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Écrire le bilan de l’hydratation de l’éthène donnant l’éthanol et classer cette réaction.",
        correction: "CH₂=CH₂ + H₂O → CH₃–CH₂–OH. C’est une addition d’eau sur la double liaison de l’éthène, appelée hydratation."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On transforme CH₃–CHO en CH₃–CH₂OH dans des conditions adaptées. S’agit-il d’une oxydation ou d’une réduction ? Nommer les deux composés.",
        correction: "CH₃–CHO est l’éthanal et CH₃–CH₂OH l’éthanol. La transformation est une réduction de l’aldéhyde en alcool primaire."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi la classification d’une réaction comme substitution ne permet-elle pas à elle seule de connaître son rendement ?",
        correction: "La classification décrit le type de modification structurale. Le rendement dépend aussi des conditions, de la conversion, d’éventuelles réactions concurrentes et des pertes lors de l’isolement."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On obtient CH₂=CH₂ à partir de CH₃–CH₂OH avec formation d’eau. Quelle liaison apparaît entre les deux carbones ? Quelle classe de réaction reconnaît-on ?",
        correction: "Une double liaison C=C apparaît. Il s’agit d’une élimination, ici une déshydratation."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On considère la suite CH₂=CH₂ → CH₃–CH₂OH → CH₃–CHO. Nommer les trois espèces et identifier chaque transformation.",
        correction: "CH₂=CH₂ est l’éthène ; CH₃–CH₂OH est l’éthanol ; CH₃–CHO est l’éthanal.\nLa première étape peut être une hydratation, donc une addition d’eau. La seconde est une oxydation ménagée de l’alcool primaire en aldéhyde."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On étudie le bilan CH₂=CH₂ + H₂O → CH₃–CH₂OH. Vérifier la conservation des atomes de carbone, d’hydrogène et d’oxygène.",
        correction: "À gauche : 2 C, 4 + 2 = 6 H et 1 O. À droite, l’éthanol contient 2 C, 6 H et 1 O. Les nombres d’atomes sont conservés."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : on étudie la suite A → B → C → D, avec A : CH₂=CH₂ ; B : CH₃–CH₂OH ; C : CH₃–CHO ; D : CH₃–COOH. 1. Nommer les quatre espèces et indiquer leur famille. 2. Identifier le type de transformation permettant de passer de A à B. 3. Identifier les transformations de B à C puis de C à D. 4. Expliquer pourquoi cette suite de formules ne suffit pas à réaliser la synthèse au laboratoire.",
        correction: "1. A est l’éthène, un alcène ; B est l’éthanol, un alcool primaire ; C est l’éthanal, un aldéhyde ; D est l’acide éthanoïque, un acide carboxylique.\n2. A → B peut être une hydratation : une addition d’eau sur la double liaison.\n3. B → C est une oxydation ménagée d’un alcool primaire en aldéhyde. C → D est une oxydation de l’aldéhyde en acide carboxylique.\n4. Les formules ne précisent ni les réactifs complets, ni les conditions, ni les opérations de séparation ou de purification. Un protocole adapté, des protections et un laboratoire encadré sont nécessaires."
      }
    ]
  }
]);
