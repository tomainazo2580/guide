enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch17",
    titre: "Chapitre 17 : Hérédité liée aux chromosomes sexuels",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch17-l1",
        titre: "Leçon 1 : Chromosomes sexuels et transmission",
        blocs: [
          {
            type: "introduction",
            titre: "Un cas particulier de transmission",
            texte: "Les chapitres précédents ont étudié des gènes autosomiques, portés par des chromosomes autres que les chromosomes sexuels. Certains gènes sont situés sur un chromosome sexuel : leur transmission dépend alors du chromosome qui les porte."
          },
          {
            type: "texte",
            titre: "Le modèle humain habituel",
            texte: "Chez l’être humain, les cellules possèdent généralement 22 paires d’autosomes et une paire de chromosomes sexuels. Dans le modèle habituel étudié ici, les personnes XX produisent des gamètes portant X ; les personnes XY produisent des gamètes portant X ou Y."
          },
          {
            type: "schema",
            titre: "Transmission habituelle des chromosomes X et Y",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 280' role='img' aria-label='Croisement entre une personne XX et une personne XY'><text x='360' y='28' text-anchor='middle' font-size='17'>Gamètes du parent XY</text><text x='345' y='65' text-anchor='middle' font-size='18'>X</text><text x='485' y='65' text-anchor='middle' font-size='18'>Y</text><text x='115' y='125' text-anchor='middle' font-size='15'>Gamètes du</text><text x='115' y='145' text-anchor='middle' font-size='15'>parent XX</text><text x='230' y='145' text-anchor='middle' font-size='18'>X</text><rect x='275' y='90' width='140' height='100' fill='#dbeafe' stroke='#374151'/><rect x='415' y='90' width='140' height='100' fill='#fce7f3' stroke='#374151'/><text x='345' y='147' text-anchor='middle' font-size='24'>XX</text><text x='485' y='147' text-anchor='middle' font-size='24'>XY</text><text x='360' y='230' text-anchor='middle' font-size='14'>Dans le modèle : 1/2 XX et 1/2 XY.</text><text x='360' y='255' text-anchor='middle' font-size='13'>Le parent XY transmet X ou Y ; le parent XX transmet X.</text></svg>",
            legende: "Ce tableau représente une transmission simplifiée des chromosomes sexuels. Les probabilités supposent des gamètes X et Y équiprobables et leur rencontre aléatoire."
          },
          {
            type: "remarque",
            titre: "Un modèle simplifié",
            texte: "Il existe des variations des chromosomes sexuels et du développement sexuel. Les exercices de ce chapitre utilisent le modèle XX et XY précisé dans les énoncés ; il ne décrit pas toutes les situations biologiques."
          },
          {
            type: "texte",
            titre: "Transmission du parent XY",
            texte: "Dans ce modèle, un parent XY transmet son chromosome X à ses descendants XX et son chromosome Y à ses descendants XY. Un parent XX transmet un chromosome X à chacun de ses descendants."
          }
        ]
      },

      {
        id: "tle-svt-ch17-l2",
        titre: "Leçon 2 : Un gène porté par le chromosome X",
        blocs: [
          {
            type: "definition",
            titre: "Noter les allèles sur le chromosome",
            texte: "Pour un gène situé sur une région du chromosome X sans copie correspondante sur Y dans le modèle étudié, on écrit par exemple X^A et X^a. Une personne XX peut avoir X^A X^A, X^A X^a ou X^a X^a. Une personne XY peut avoir X^A Y ou X^a Y."
          },
          {
            type: "definition",
            titre: "Hémizygote",
            texte: "Une personne XY possède généralement une seule copie des gènes situés dans les régions du chromosome X sans copie correspondante sur Y. On dit qu’elle est hémizygote pour ces gènes. L’allèle présent sur son X peut donc s’exprimer même s’il est récessif dans le modèle XX."
          },
          {
            type: "tableau",
            titre: "Exemple : allèle a récessif, caractère étudié lié à X",
            entetes: ["Génotype", "Phénotype prévu dans le modèle"],
            lignes: [
              ["X^A X^A", "Non atteint pour le caractère étudié."],
              ["X^A X^a", "Non atteint ; personne porteuse de l’allèle a."],
              ["X^a X^a", "Atteint."],
              ["X^A Y", "Non atteint."],
              ["X^a Y", "Atteint."]
            ]
          },
          {
            type: "remarque",
            titre: "Hypothèses du tableau",
            texte: "Le tableau suppose une dominance complète de A sur a, une expression conforme au modèle et un chromosome Y ne portant pas de copie correspondante du gène étudié. Certaines régions de X et Y possèdent au contraire des gènes correspondants. L’expression réelle peut aussi varier selon le gène et les personnes."
          },
          {
            type: "exemple",
            titre: "Une personne porteuse",
            texte: "Dans ce modèle, une personne X^A X^a n’exprime pas le phénotype récessif, mais peut transmettre X^a. Son génotype ne se déduit pas toujours de son seul phénotype."
          },
          {
            type: "methode",
            titre: "Écrire les gamètes",
            texte: "1. Écrire les allèles directement sur les chromosomes X.\n2. Séparer les deux chromosomes sexuels dans le modèle d’une méiose normale.\n3. Pour X^A X^a, les gamètes possibles sont X^A et X^a, chacun avec une probabilité théorique de 1/2.\n4. Pour X^A Y, les gamètes possibles sont X^A et Y, chacun avec une probabilité théorique de 1/2."
          }
        ]
      },

      {
        id: "tle-svt-ch17-l3",
        titre: "Leçon 3 : Résoudre un croisement lié à X",
        blocs: [
          {
            type: "introduction",
            titre: "Exemple : mère porteuse et père non atteint",
            texte: "On étudie un caractère récessif lié à X. La mère est X^A X^a et le père est X^A Y. On suppose que les gamètes sont équiprobables et que leur rencontre est aléatoire."
          },
          {
            type: "tableau",
            titre: "Tableau du croisement X^A X^a × X^A Y",
            entetes: ["Gamètes maternels", "Gamète paternel X^A", "Gamète paternel Y"],
            lignes: [
              ["X^A", "X^A X^A : fille non atteinte", "X^A Y : garçon non atteint"],
              ["X^a", "X^A X^a : fille porteuse, non atteinte", "X^a Y : garçon atteint"]
            ]
          },
          {
            type: "texte",
            titre: "Lire correctement les probabilités",
            texte: "Les quatre cases sont équiprobables : chacune a une probabilité de 1/4 parmi tous les descendants. La probabilité d’un descendant atteint est donc 1/4. Parmi les seuls garçons, la probabilité d’être atteint est 1/2. Parmi les seules filles, la probabilité d’être porteuse de l’allèle a est 1/2 dans ce croisement."
          },
          {
            type: "schema",
            titre: "Probabilité globale et probabilité parmi les garçons",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 740 250' role='img' aria-label='Une case atteinte sur quatre descendants ; une case atteinte sur deux garçons'><text x='370' y='28' text-anchor='middle' font-size='16'>Mère X^A X^a et père X^A Y</text><rect x='30' y='60' width='150' height='70' rx='8' fill='#dbeafe' stroke='#2563eb'/><text x='105' y='90' text-anchor='middle' font-size='15'>Fille</text><text x='105' y='112' text-anchor='middle' font-size='14'>X^A X^A</text><rect x='205' y='60' width='150' height='70' rx='8' fill='#dbeafe' stroke='#2563eb'/><text x='280' y='90' text-anchor='middle' font-size='15'>Fille</text><text x='280' y='112' text-anchor='middle' font-size='14'>X^A X^a</text><rect x='380' y='60' width='150' height='70' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='455' y='90' text-anchor='middle' font-size='15'>Garçon</text><text x='455' y='112' text-anchor='middle' font-size='14'>X^A Y</text><rect x='555' y='60' width='150' height='70' rx='8' fill='#fee2e2' stroke='#dc2626'/><text x='630' y='90' text-anchor='middle' font-size='15'>Garçon atteint</text><text x='630' y='112' text-anchor='middle' font-size='14'>X^a Y</text><text x='370' y='180' text-anchor='middle' font-size='15'>Parmi tous les descendants : 1 case atteinte sur 4.</text><text x='370' y='210' text-anchor='middle' font-size='15'>Parmi les garçons : 1 case atteinte sur 2.</text></svg>",
            legende: "Les cases sont équiprobables dans le modèle. « Parmi les garçons » signifie que l’on ne considère que les deux cases correspondant aux garçons."
          },
          {
            type: "exemple",
            titre: "Père atteint et mère homozygote non atteinte",
            texte: "Croisement X^A X^A × X^a Y : toutes les filles sont X^A X^a, donc porteuses et non atteintes dans le modèle. Tous les garçons sont X^A Y et non atteints. Le père transmet son X^a à ses filles et son Y à ses garçons."
          },
          {
            type: "methode",
            titre: "Résoudre et rédiger",
            texte: "1. Définir les allèles et leur relation de dominance.\n2. Écrire les génotypes avec les allèles sur les chromosomes X.\n3. Déterminer les gamètes possibles et leurs probabilités.\n4. Construire le tableau en associant un gamète de chaque parent.\n5. Identifier les génotypes et les phénotypes.\n6. Vérifier si la probabilité demandée concerne tous les descendants ou seulement les filles ou les garçons."
          }
        ]
      },

      {
        id: "tle-svt-ch17-l4",
        titre: "Leçon 4 : Interpréter une transmission",
        blocs: [
          {
            type: "texte",
            titre: "Des indices, pas des preuves isolées",
            texte: "Pour un caractère récessif lié à X, un garçon XY atteint a reçu son X porteur de l’allèle étudié de sa mère dans le modèle habituel. Son père lui a transmis Y. L’absence de transmission directe du X paternel à un fils est donc un indice utile, mais un arbre familial limité ne prouve pas à lui seul qu’un caractère est lié à X."
          },
          {
            type: "texte",
            titre: "Un gène porté par Y",
            texte: "Pour un gène situé sur une région du Y sans copie correspondante sur X, un parent XY transmet normalement son chromosome Y à ses descendants XY. Ce type de transmission est différent d’une transmission liée à X. Les conséquences observables dépendent du gène et de la variante étudiés."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre",
            texte: "Un caractère peut être plus fréquent chez les personnes XY sans que le gène soit porté par Y. C’est notamment possible pour un allèle récessif lié à X, car une personne XY ne possède généralement qu’une copie du gène étudié."
          },
          {
            type: "methode",
            titre: "Examiner une hypothèse sur un arbre familial",
            texte: "1. Relever les personnes atteintes et les liens de parenté.\n2. Écrire les génotypes possibles selon l’hypothèse proposée.\n3. Vérifier, pour chaque enfant, les chromosomes et allèles qu’il peut recevoir de ses parents.\n4. Chercher les incompatibilités éventuelles, en respectant les hypothèses de l’exercice.\n5. Conclure qu’une hypothèse est compatible ou incompatible avec les données ; un petit arbre peut être compatible avec plusieurs hypothèses."
          },
          {
            type: "exemple",
            titre: "Une hypothèse compatible",
            texte: "Dans le modèle récessif lié à X, une mère non atteinte X^A X^a et un père non atteint X^A Y peuvent avoir un fils atteint X^a Y. Ce résultat est compatible avec le modèle, mais ne démontre pas à lui seul que le gène est lié à X."
          },
          {
            type: "remarque",
            titre: "Portée des calculs",
            texte: "Les exercices suivants supposent une méiose normale, des proportions de gamètes égales, une rencontre aléatoire et le modèle XX ou XY indiqué. Les probabilités sont des prévisions pour chaque descendant, pas des garanties pour une famille."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Dans le modèle humain habituel, quels chromosomes sexuels sont présents chez une personne XX ? Et chez une personne XY ?",
        correction: "Une personne XX possède deux chromosomes X. Une personne XY possède un chromosome X et un chromosome Y."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans le modèle XX et XY, quel chromosome sexuel un père XY transmet-il normalement à un fils XY ? À une fille XX ?",
        correction: "Il transmet Y à un fils XY et X à une fille XX."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que signifie être hémizygote pour un gène lié à X ?",
        correction: "Dans le modèle étudié, une personne XY possède une seule copie du gène situé sur X, car Y ne porte pas de copie correspondante. Elle est dite hémizygote pour ce gène."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pour un gène lié à X, quels gamètes une personne X^A X^a peut-elle produire dans le modèle usuel ?",
        correction: "Elle produit des gamètes X^A et X^a, chacun avec une probabilité théorique de 1/2."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quels gamètes une personne X^a Y produit-elle dans le modèle usuel ?",
        correction: "Elle produit des gamètes X^a et des gamètes Y, chacun avec une probabilité théorique de 1/2."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un caractère lié à X est récessif : A est dominant sur a. Une personne X^a Y est-elle atteinte dans le modèle étudié ?",
        correction: "Oui. Elle possède l’allèle a sur son unique chromosome X et Y ne porte pas de copie correspondante dans ce modèle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans le même modèle récessif lié à X, indique le phénotype d’une personne X^A X^a et précise si elle peut transmettre a.",
        correction: "Elle est non atteinte dans le modèle à dominance complète, mais elle porte l’allèle a. Elle peut transmettre X^a à un descendant."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On croise une mère X^A X^a avec un père X^A Y. Donne les quatre génotypes possibles des descendants et leur probabilité.",
        correction: "Les gamètes maternels sont X^A et X^a ; les gamètes paternels sont X^A et Y. Les génotypes possibles sont X^A X^A, X^A X^a, X^A Y et X^a Y, chacun avec une probabilité de 1/4 dans le modèle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans le croisement précédent, a est récessif et associé au caractère étudié. Quelle est la probabilité d’un garçon atteint parmi tous les descendants ? Et parmi les seuls garçons ?",
        correction: "La case X^a Y représente 1/4 de tous les descendants. Parmi les garçons, les deux possibilités équiprobables sont X^A Y et X^a Y : la probabilité d’être atteint est donc 1/2."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une mère X^A X^A et un père X^a Y ont des enfants. L’allèle a est récessif. Quels sont les génotypes et phénotypes prévus des filles et des garçons ?",
        correction: "Toutes les filles reçoivent X^A de leur mère et X^a de leur père : elles sont X^A X^a, porteuses et non atteintes dans le modèle. Tous les garçons reçoivent X^A de leur mère et Y de leur père : ils sont X^A Y et non atteints."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une mère X^a X^a et un père X^A Y ont des enfants. L’allèle a est récessif. Quels sont les phénotypes prévus ?",
        correction: "Toutes les filles sont X^A X^a : elles sont porteuses et non atteintes dans le modèle. Tous les garçons sont X^a Y : ils sont atteints."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un élève affirme : « Un caractère plus fréquent chez les garçons est forcément porté par Y. » Explique pourquoi cette conclusion est incorrecte.",
        correction: "Un allèle récessif lié à X peut aussi s’exprimer plus souvent chez les personnes XY, qui ne possèdent généralement qu’une copie du gène considéré. La fréquence seule ne permet donc pas d’affirmer que le gène est porté par Y."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une mère non atteinte a un fils atteint pour un caractère récessif lié à X. Le père est non atteint. Dans le modèle sans mutation nouvelle et avec une transmission normale, détermine les génotypes de la mère, du père et du fils.",
        correction: "Le fils atteint est X^a Y. Il a reçu Y de son père et X^a de sa mère. La mère est non atteinte mais porte a : elle est donc X^A X^a. Le père non atteint est X^A Y. Cette conclusion dépend des hypothèses précisées."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un caractère récessif est lié à une région de X sans copie correspondante sur Y. L’allèle A est dominant sur a. Une mère est X^A X^a et un père est X^a Y. Les gamètes sont équiprobables et les rencontres aléatoires.\n1. Donne les gamètes de chaque parent.\n2. Détermine les quatre génotypes possibles des descendants et leurs probabilités.\n3. Donne la probabilité d’un descendant atteint parmi tous les descendants.\n4. Donne la probabilité d’être atteinte parmi les filles, puis celle d’être atteint parmi les garçons.\n5. Le père transmet-il son chromosome X à ses fils dans ce modèle ?",
        correction: "1. La mère produit X^A et X^a ; le père produit X^a et Y. Chaque type de gamète a une probabilité de 1/2.\n2. Les descendants possibles sont X^A X^a, X^a X^a, X^A Y et X^a Y, chacun avec une probabilité de 1/4.\n3. Les génotypes atteints sont X^a X^a et X^a Y : la probabilité globale est 1/4 + 1/4 = 1/2.\n4. Parmi les filles, une sur deux est X^a X^a : la probabilité d’être atteinte est 1/2. Parmi les garçons, un sur deux est X^a Y : la probabilité d’être atteint est aussi 1/2.\n5. Non. Le père transmet son Y à ses fils XY et son X à ses filles XX dans ce modèle."
      }
    ]
  }
]);
