enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch14",
    titre: "Chapitre 14 : Rappels : allèles, génotype et phénotype",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch14-l1",
        titre: "Leçon 1 : Gènes, chromosomes et allèles",
        blocs: [
          {
            type: "introduction",
            titre: "Les bases de l’hérédité",
            texte: "Les caractères d’un individu résultent du fonctionnement de son organisme. Les gènes y contribuent, en interaction avec d’autres gènes et avec l’environnement. Pour étudier leur transmission, il faut distinguer le gène, ses versions et les chromosomes qui les portent."
          },
          {
            type: "definition",
            titre: "Gène, locus et allèle",
            texte: "Un gène est une portion d’ADN dont l’information permet la production d’un ARN fonctionnel ou, pour de nombreux gènes, d’une protéine. Son locus est son emplacement sur un chromosome. Un allèle est une version de ce gène."
          },
          {
            type: "texte",
            titre: "Chromosomes homologues",
            texte: "Dans une cellule diploïde, les chromosomes homologues d’une paire portent généralement les mêmes gènes aux mêmes loci. Un chromosome de chaque paire provient du parent maternel et l’autre du parent paternel. Ils peuvent porter des allèles identiques ou différents d’un même gène."
          },
          {
            type: "schema",
            titre: "Deux allèles au même locus",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 250' role='img' aria-label='Deux chromosomes homologues portant les allèles A et a au même locus'><text x='360' y='30' text-anchor='middle' font-size='17'>Paire de chromosomes homologues</text><rect x='195' y='55' width='40' height='140' rx='20' fill='#dbeafe' stroke='#2563eb' stroke-width='3'/><rect x='485' y='55' width='40' height='140' rx='20' fill='#fce7f3' stroke='#db2777' stroke-width='3'/><rect x='190' y='110' width='50' height='24' fill='#2563eb'/><rect x='480' y='110' width='50' height='24' fill='#db2777'/><text x='165' y='128' text-anchor='middle' font-size='20'>A</text><text x='555' y='128' text-anchor='middle' font-size='20'>a</text><path d='M240 122 H480' stroke='#6b7280' stroke-dasharray='5 5'/><text x='360' y='225' text-anchor='middle' font-size='14'>Même locus ; allèles éventuellement différents</text></svg>",
            legende: "Chaque chromosome est représenté ici à une chromatide. Les deux homologues portent le même gène au locus indiqué, mais l’un porte A et l’autre a."
          },
          {
            type: "remarque",
            titre: "Un individu et une population",
            texte: "Dans le modèle diploïde simple d’un gène autosomique, un individu possède habituellement deux copies du gène, donc au plus deux allèles différents à ce locus. Dans une population, il peut exister plus de deux allèles pour ce même gène."
          },
          {
            type: "remarque",
            titre: "Limites du modèle",
            texte: "Le nombre de copies d’un gène peut varier dans certaines situations. Les gènes des chromosomes sexuels ne suivent pas toujours le modèle de deux copies : leur étude sera précisée plus loin."
          }
        ]
      },

      {
        id: "tle-svt-ch14-l2",
        titre: "Leçon 2 : Génotype et phénotype",
        blocs: [
          {
            type: "definition",
            titre: "Génotype",
            texte: "Le génotype désigne la constitution génétique d’un individu. Pour un gène autosomique étudié dans un modèle diploïde simple, on peut le noter par les deux allèles présents : AA, Aa ou aa."
          },
          {
            type: "definition",
            titre: "Homozygote et hétérozygote",
            texte: "Un individu est homozygote pour un gène lorsqu’il possède deux allèles identiques, par exemple AA ou aa. Il est hétérozygote lorsqu’il possède deux allèles différents, par exemple Aa."
          },
          {
            type: "definition",
            titre: "Phénotype",
            texte: "Le phénotype est l’ensemble des caractères observables d’un individu à une échelle donnée : moléculaire, cellulaire ou à l’échelle de l’organisme. Il dépend de l’expression des gènes et peut aussi être influencé par l’environnement."
          },
          {
            type: "tableau",
            titre: "Différentes échelles de phénotype",
            entetes: ["Échelle", "Exemple"],
            lignes: [
              ["Moléculaire", "Présence ou propriété d’une protéine donnée."],
              ["Cellulaire", "Forme ou fonctionnement d’une cellule."],
              ["Organisme", "Caractère observable à l’échelle de l’individu."]
            ]
          },
          {
            type: "exemple",
            titre: "Deux individus, un même caractère observable",
            texte: "Dans un modèle où l’allèle A est complètement dominant sur a pour un caractère précis, les individus AA et Aa présentent le même phénotype associé à A. Leur génotype est cependant différent. Il est donc impossible de distinguer AA de Aa à partir de ce seul phénotype."
          },
          {
            type: "remarque",
            titre: "Un caractère n’est pas toujours monogénique",
            texte: "Les exercices à un gène sont des modèles utiles, mais de nombreux caractères dépendent de plusieurs gènes et de l’environnement. On ne peut pas toujours associer un caractère observable à un seul gène."
          }
        ]
      },

      {
        id: "tle-svt-ch14-l3",
        titre: "Leçon 3 : Relations entre allèles",
        blocs: [
          {
            type: "definition",
            titre: "Dominance complète",
            texte: "Pour un caractère donné, on parle de dominance complète lorsque l’hétérozygote Aa présente le même phénotype que l’un des deux homozygotes, ici AA. Dans ce modèle, A est dominant sur a et a est récessif par rapport à A."
          },
          {
            type: "tableau",
            titre: "Exemple de dominance complète de A sur a",
            entetes: ["Génotype", "Phénotype dans ce modèle"],
            lignes: [
              ["AA", "Phénotype associé à A"],
              ["Aa", "Phénotype associé à A"],
              ["aa", "Phénotype associé à a"]
            ]
          },
          {
            type: "texte",
            titre: "Dominance incomplète et codominance",
            texte: "La dominance n’est pas toujours complète. Dans un exemple de dominance incomplète, le phénotype de l’hétérozygote est intermédiaire entre ceux des deux homozygotes. En codominance, les contributions des deux allèles sont observables chez l’hétérozygote, comme pour les antigènes A et B du groupe sanguin AB."
          },
          {
            type: "exemple",
            titre: "Un exemple fictif de dominance incomplète",
            texte: "Dans une plante fictive, RR donne des fleurs rouges, BB des fleurs blanches et RB des fleurs roses. Le phénotype de RB est intermédiaire : il s’agit du modèle de dominance incomplète proposé dans cet exemple."
          },
          {
            type: "remarque",
            titre: "Dominant ne signifie pas fréquent",
            texte: "Un allèle dominant n’est pas nécessairement le plus fréquent, le plus avantageux ou le plus fort. La dominance décrit une relation entre allèles pour un caractère et dans un contexte donnés."
          },
          {
            type: "methode",
            titre: "Déduire un phénotype",
            texte: "1. Relever le génotype.\n2. Lire la relation entre les allèles donnée dans l’énoncé.\n3. Associer chaque génotype au phénotype prévu par ce modèle.\n4. Si la relation entre allèles n’est pas connue, ne pas inventer le phénotype."
          }
        ]
      },

      {
        id: "tle-svt-ch14-l4",
        titre: "Leçon 4 : Transmission des allèles",
        blocs: [
          {
            type: "texte",
            titre: "Séparation pendant la méiose",
            texte: "Dans le modèle d’un gène autosomique possédé en deux copies, les chromosomes homologues se séparent pendant la méiose I. Chaque gamète normal reçoit généralement un seul allèle du gène étudié. Un parent AA produit des gamètes portant A ; un parent aa produit des gamètes portant a."
          },
          {
            type: "exemple",
            titre: "Gamètes d’un parent hétérozygote",
            texte: "Dans le modèle usuel d’une méiose normale, un parent Aa produit des gamètes A et des gamètes a en proportions égales : 1/2 A et 1/2 a. Ces proportions sont des probabilités ; les nombres observés sur un petit échantillon peuvent différer."
          },
          {
            type: "schema",
            titre: "Méiose puis fécondation : exemple Aa × aa",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='Gamètes A et a d’un parent Aa associés aux gamètes a d’un parent aa'><rect x='25' y='35' width='170' height='65' rx='8' fill='#dbeafe' stroke='#2563eb'/><text x='110' y='61' text-anchor='middle' font-size='16'>Parent Aa</text><text x='110' y='84' text-anchor='middle' font-size='14'>gamètes A ou a</text><rect x='25' y='145' width='170' height='65' rx='8' fill='#fce7f3' stroke='#db2777'/><text x='110' y='171' text-anchor='middle' font-size='16'>Parent aa</text><text x='110' y='194' text-anchor='middle' font-size='14'>gamètes a</text><path d='M195 67 H300 M195 177 H300' stroke='#374151' stroke-width='3'/><rect x='305' y='35' width='190' height='65' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='400' y='74' text-anchor='middle' font-size='16'>A + a donne Aa</text><rect x='305' y='145' width='190' height='65' rx='8' fill='#fef3c7' stroke='#d97706'/><text x='400' y='184' text-anchor='middle' font-size='16'>a + a donne aa</text><text x='615' y='75' text-anchor='middle' font-size='15'>Probabilité : 1/2</text><text x='615' y='185' text-anchor='middle' font-size='15'>Probabilité : 1/2</text></svg>",
            legende: "Si les gamètes A et a du parent Aa sont équiprobables et si leur rencontre est aléatoire, les génotypes descendants Aa et aa ont chacun une probabilité de 1/2."
          },
          {
            type: "methode",
            titre: "Passer des parents aux descendants",
            texte: "1. Écrire le génotype de chaque parent.\n2. Déterminer les gamètes possibles et leurs proportions selon les hypothèses.\n3. Associer un gamète de chaque parent dans un tableau de croisement.\n4. Additionner les probabilités des cases donnant le même génotype.\n5. Déduire les phénotypes si la relation entre allèles est connue."
          },
          {
            type: "remarque",
            titre: "Probabilité et observation",
            texte: "Une probabilité prévue ne garantit pas une proportion exacte dans un petit nombre de descendants. Il faut également vérifier les hypothèses du modèle avant de comparer les résultats attendus aux observations."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis un allèle et un locus.",
        correction: "Un allèle est une version d’un gène. Le locus est l’emplacement de ce gène sur un chromosome."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Les chromosomes homologues portent-ils nécessairement les mêmes allèles d’un gène ?",
        correction: "Non. Ils portent généralement le même gène au même locus, mais peuvent porter des allèles identiques ou différents."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un individu AA est-il homozygote ou hétérozygote pour ce gène ?",
        correction: "Il est homozygote : il possède deux allèles identiques A."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un individu Aa est-il homozygote ou hétérozygote ?",
        correction: "Il est hétérozygote : il possède deux allèles différents, A et a."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Distingue génotype et phénotype.",
        correction: "Le génotype est la constitution génétique de l’individu. Le phénotype correspond aux caractères observables à une échelle donnée et dépend notamment de l’expression des gènes et de l’environnement."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un allèle dominant est-il nécessairement le plus fréquent dans une population ?",
        correction: "Non. La dominance décrit une relation entre allèles pour un caractère donné ; elle ne détermine pas nécessairement la fréquence de l’allèle dans la population."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un modèle où A est complètement dominant sur a, indique les phénotypes associés aux génotypes AA, Aa et aa.",
        correction: "AA et Aa présentent le phénotype associé à A. L’individu aa présente le phénotype associé à a."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans ce même modèle, un individu présente le phénotype associé à A. Peut-on savoir avec certitude s’il est AA ou Aa ?",
        correction: "Non. Les deux génotypes AA et Aa donnent ce phénotype dans le modèle. Une information supplémentaire est nécessaire pour les distinguer."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quels gamètes un parent Aa produit-il dans le modèle usuel ? Indique leurs proportions.",
        correction: "Il produit des gamètes A et des gamètes a, chacun avec une proportion théorique de 1/2, dans le modèle d’une méiose normale."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un parent AA et un parent aa produisent un descendant. Quel génotype possède-t-il dans le modèle simple ?",
        correction: "Le parent AA apporte A et le parent aa apporte a. Le descendant est donc Aa."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans une plante fictive, RR donne des fleurs rouges, BB des fleurs blanches et RB des fleurs roses. Quelle relation entre allèles cet exemple illustre-t-il ?",
        correction: "Il illustre une dominance incomplète : le phénotype rose de l’hétérozygote RB est intermédiaire entre les phénotypes des deux homozygotes."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi ne peut-on pas toujours expliquer un caractère observable par un seul gène ?",
        correction: "De nombreux caractères dépendent de plusieurs gènes et de l’environnement. Le modèle à un seul gène ne convient donc pas à toutes les situations."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On croise un parent Aa avec un parent aa. Le parent Aa produit autant de gamètes A que de gamètes a ; l’autre produit uniquement des gamètes a. A est complètement dominant sur a. Donne les probabilités des génotypes et des phénotypes des descendants.",
        correction: "Les descendants sont Aa avec une probabilité de 1/2 et aa avec une probabilité de 1/2. Puisque A est dominant, 1/2 présentent le phénotype associé à A et 1/2 celui associé à a."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : chez une espèce diploïde, un gène autosomique possède deux allèles étudiés, B et b. L’allèle B est complètement dominant sur b. Deux parents sont hétérozygotes.\n1. Écris leur génotype.\n2. Quels gamètes chacun peut-il produire et dans quelles proportions théoriques ?\n3. Détermine les probabilités des génotypes des descendants.\n4. Détermine les probabilités des phénotypes.\n5. Un descendant présentant le phénotype dominant est-il forcément homozygote ?",
        correction: "1. Les deux parents sont Bb.\n2. Chacun produit théoriquement 1/2 de gamètes B et 1/2 de gamètes b.\n3. Le croisement Bb × Bb donne 1/4 BB, 1/2 Bb et 1/4 bb.\n4. BB et Bb présentent le phénotype associé à B : probabilité 3/4. Le phénotype associé à b correspond à bb : probabilité 1/4.\n5. Non. Un individu présentant le phénotype dominant peut être BB ou Bb."
      }
    ]
  }
]);
