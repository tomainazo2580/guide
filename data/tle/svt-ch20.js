enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch20",
    titre: "Chapitre 20 : Méthodes et exercices de synthèse en génétique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch20-l1",
        titre: "Leçon 1 : Choisir une démarche",
        blocs: [
          {
            type: "introduction",
            titre: "Avant de calculer",
            texte: "Un exercice de génétique peut demander de prévoir une descendance, de retrouver des génotypes ou de comparer plusieurs hypothèses. La première étape consiste à identifier les informations fournies et les hypothèses du modèle."
          },
          {
            type: "tableau",
            titre: "Questions à se poser",
            entetes: ["Question", "Conséquence pour la résolution"],
            lignes: [
              ["Combien de gènes sont étudiés ?", "Pour deux gènes, déterminer les associations d’allèles dans les gamètes."],
              ["Le gène est-il autosomique ou lié à X ?", "Pour un gène lié à X, noter les allèles sur les chromosomes X."],
              ["Quelle relation existe entre les allèles ?", "La dominance complète permet notamment d’associer AA et Aa au même phénotype."],
              ["Les gènes sont-ils indépendants ou liés ?", "La notation AaBb ne suffit pas à fixer les proportions des gamètes."],
              ["Que demande-t-on ?", "Distinguer génotype, phénotype, effectif et probabilité."]
            ]
          },
          {
            type: "schema",
            titre: "Démarche générale",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 230' role='img' aria-label='Données, hypothèses, gamètes, descendants et conclusion'><rect x='15' y='50' width='130' height='65' rx='8' fill='#dbeafe' stroke='#2563eb'/><text x='80' y='89' text-anchor='middle' font-size='15'>Données</text><rect x='165' y='50' width='130' height='65' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='230' y='89' text-anchor='middle' font-size='15'>Hypothèses</text><rect x='315' y='50' width='130' height='65' rx='8' fill='#fef3c7' stroke='#d97706'/><text x='380' y='89' text-anchor='middle' font-size='15'>Gamètes</text><rect x='465' y='50' width='130' height='65' rx='8' fill='#fce7f3' stroke='#db2777'/><text x='530' y='89' text-anchor='middle' font-size='15'>Descendants</text><rect x='615' y='50' width='130' height='65' rx='8' fill='#e0e7ff' stroke='#4f46e5'/><text x='680' y='89' text-anchor='middle' font-size='15'>Conclusion</text><path d='M145 82 H160 M295 82 H310 M445 82 H460 M595 82 H610' stroke='#374151' stroke-width='3'/><text x='380' y='165' text-anchor='middle' font-size='14'>Vérifier les hypothèses et répondre à la question posée.</text></svg>",
            legende: "La démarche peut être parcourue dans l’autre sens lorsqu’on utilise des descendants pour retrouver des génotypes parentaux."
          },
          {
            type: "methode",
            titre: "Organiser sa copie",
            texte: "1. Définir les allèles et les phénotypes associés.\n2. Écrire les génotypes connus ou possibles.\n3. Déterminer les gamètes et leurs probabilités.\n4. Construire les associations possibles.\n5. Calculer les probabilités ou les effectifs demandés.\n6. Conclure en rappelant les hypothèses et les limites."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre possibilité et probabilité",
            texte: "Un génotype possible n’est pas nécessairement certain. De même, un résultat théorique de 1/4 ne garantit pas exactement un individu sur quatre dans un petit échantillon."
          }
        ]
      },

      {
        id: "tle-svt-ch20-l2",
        titre: "Leçon 2 : Un gène, un arbre et des probabilités",
        blocs: [
          {
            type: "texte",
            titre: "Déduire avant de croiser",
            texte: "Dans un modèle autosomique où A est complètement dominant sur a, un individu de phénotype récessif est aa. Un individu de phénotype dominant peut être AA ou Aa. Si deux parents dominants ont un enfant aa, chacun lui a transmis a : les deux parents sont Aa, sous les hypothèses du modèle."
          },
          {
            type: "exemple",
            titre: "Probabilité pour un enfant non atteint",
            texte: "Deux parents Aa ont un enfant pour un caractère autosomique récessif. Les génotypes possibles sont 1/4 AA, 1/2 Aa et 1/4 aa. Si l’enfant est connu comme non atteint, seuls AA et Aa restent possibles. La probabilité qu’il soit porteur Aa est alors (1/2) / (3/4) = 2/3."
          },
          {
            type: "texte",
            titre: "Dans un modèle récessif lié à X",
            texte: "Si le gène étudié est sur une région de X sans copie correspondante sur Y, un fils XY reçoit son X de sa mère et son Y de son père. Pour le croisement X^A X^a × X^A Y, la probabilité d’un fils atteint X^a Y est 1/4 parmi tous les enfants, mais 1/2 parmi les seuls fils."
          },
          {
            type: "methode",
            titre: "Traiter une probabilité conditionnelle",
            texte: "1. Identifier la population considérée : tous les enfants, les seuls enfants non atteints ou les seuls garçons, par exemple.\n2. Retenir les cas répondant à cette condition.\n3. Diviser la probabilité des cas recherchés par celle de l’ensemble retenu.\n4. Vérifier que les cas sont équiprobables avant de les compter directement."
          },
          {
            type: "remarque",
            titre: "Compatibilité d’un arbre",
            texte: "Deux parents non atteints ayant un fils atteint peuvent être compatibles avec plusieurs modèles, notamment autosomique récessif ou récessif lié à X. Il faut examiner tout l’arbre et ne pas présenter une hypothèse compatible comme une preuve."
          }
        ]
      },

      {
        id: "tle-svt-ch20-l3",
        titre: "Leçon 3 : Deux gènes et croisement-test",
        blocs: [
          {
            type: "texte",
            titre: "Lorsque les gènes sont indépendants",
            texte: "Pour AaBb × aabb, si les deux gènes se transmettent indépendamment, le parent AaBb produit AB, Ab, aB et ab avec une probabilité de 1/4 chacun. Le parent aabb ne produit que ab. Les quatre génotypes descendants sont donc AaBb, Aabb, aaBb et aabb, avec une probabilité de 1/4 chacun."
          },
          {
            type: "texte",
            titre: "Lorsque les gènes sont liés",
            texte: "Pour un parent AB/ab, les associations parentales sont AB et ab ; les associations recombinées sont Ab et aB. Dans un croisement-test informatif avec ab/ab, les descendants permettent d’estimer les proportions des gamètes du parent étudié."
          },
          {
            type: "tableau",
            titre: "Exemple inventé de croisement-test",
            entetes: ["Gamète identifié", "Effectif observé", "Catégorie pour AB/ab"],
            lignes: [
              ["AB", "180", "Parentale"],
              ["ab", "170", "Parentale"],
              ["Ab", "25", "Recombinée"],
              ["aB", "25", "Recombinée"]
            ]
          },
          {
            type: "exemple",
            titre: "Calcul de la fréquence",
            texte: "Effectif total : 180 + 170 + 25 + 25 = 400. Effectif recombiné : 25 + 25 = 50. Fréquence observée : 50 / 400 = 0,125, soit 12,5 %. Dans l’approximation simple, cela donne environ 12,5 cM."
          },
          {
            type: "remarque",
            titre: "Limites du calcul",
            texte: "Le calcul suppose que les descendants identifient correctement les gamètes et que leur survie ne modifie pas sensiblement les proportions. La distance estimée à partir de deux loci peut sous-estimer la distance génétique, notamment si des échanges multiples ne sont pas détectés."
          },
          {
            type: "methode",
            titre: "Vérifier la disposition",
            texte: "Pour classer les descendants, commencer par retrouver les associations présentes sur les chromosomes du parent étudié. Pour Ab/aB, les classes parentales sont Ab et aB : ce ne sont pas les mêmes que pour AB/ab."
          }
        ]
      },

      {
        id: "tle-svt-ch20-l4",
        titre: "Leçon 4 : Exploiter des séquences et rédiger",
        blocs: [
          {
            type: "texte",
            titre: "Relier ADN, ARN et chaîne protéique",
            texte: "Dans un exercice simplifié, le brin modèle d’ADN est lu de 3′ vers 5′ pour produire un ARN complémentaire de 5′ vers 3′. L’ARN messager mature est ensuite lu par codons à partir du début de traduction indiqué. Le code génétique fourni permet de déterminer la chaîne."
          },
          {
            type: "exemple",
            titre: "Du brin modèle à la chaîne",
            texte: "Brin modèle : 3′–TAC CGA AAA ATT–5′.\nARNm supposé directement mature : 5′–AUG GCU UUU UAA–3′.\nAvec AUG = méthionine, GCU = alanine, UUU = phénylalanine et UAA = stop, la chaîne obtenue est méthionine–alanine–phénylalanine."
          },
          {
            type: "texte",
            titre: "Comparer deux séquences",
            texte: "Une substitution peut modifier un codon sans changer l’acide aminé, changer un acide aminé ou produire un stop prématuré. Une insertion ou une délétion d’un nombre de nucléotides non multiple de trois dans la partie traduite décale le cadre de lecture à partir de la modification."
          },
          {
            type: "methode",
            titre: "Vérifier sa réponse",
            texte: "1. Les séquences sont-elles écrites dans le sens demandé ?\n2. Le brin fourni est-il le brin modèle ou le brin codant ?\n3. L’ARN à traduire est-il mature ?\n4. Les codons sont-ils découpés à partir du début indiqué ?\n5. La lecture s’arrête-t-elle au premier stop dans ce cadre ?\n6. Les données permettent-elles réellement de conclure à un effet sur le phénotype ?"
          },
          {
            type: "remarque",
            titre: "S’entraîner en conditions d’examen",
            texte: "Les situations suivantes sont inventées pour l’entraînement : ce ne sont pas des sujets officiels. Une bonne rédaction distingue les données observées, les calculs, les connaissances utilisées et la conclusion."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Dans un modèle à dominance complète de A sur a, quels génotypes présentent le phénotype associé à A ?",
        correction: "Les génotypes AA et Aa présentent le phénotype associé à A."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un parent Aa produit quels types de gamètes pour ce gène et dans quelles proportions théoriques ?",
        correction: "Il produit des gamètes A et a avec une probabilité de 1/2 pour chacun dans le modèle d’une méiose normale."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans le modèle XX et XY, quel chromosome sexuel un fils XY reçoit-il de son père ?",
        correction: "Il reçoit le chromosome Y de son père et le chromosome X de sa mère."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pour un individu AB/ab, quelles sont les associations parentales ?",
        correction: "Les associations parentales sont AB et ab. Les associations recombinées sont Ab et aB."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une probabilité de 1/4 garantit-elle exactement un descendant concerné parmi quatre ?",
        correction: "Non. Elle décrit une probabilité pour chaque descendant dans le modèle. Les résultats observés peuvent varier, en particulier dans un petit échantillon."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux parents Aa ont des descendants. Le caractère est autosomique récessif et correspond à aa. Quelle est la probabilité d’un descendant atteint ?",
        correction: "Le croisement Aa × Aa donne 1/4 AA, 1/2 Aa et 1/4 aa. La probabilité d’un descendant atteint est donc 1/4."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour le croisement Aa × Aa, quelle est la probabilité qu’un enfant soit Aa sachant qu’il est non atteint ? Le caractère aa est récessif.",
        correction: "Les enfants non atteints sont AA ou Aa, de probabilité totale 1/4 + 1/2 = 3/4. La probabilité cherchée est P(Aa) / P(non atteint) = (1/2) / (3/4) = 2/3."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un modèle récessif lié à X, on croise X^A X^a avec X^A Y. Quelle est la probabilité d’un fils atteint parmi tous les descendants ? Et parmi les fils ?",
        correction: "Les quatre génotypes possibles sont équiprobables : X^A X^A, X^A X^a, X^A Y et X^a Y. Le fils atteint X^a Y représente 1/4 de tous les descendants et 1/2 des seuls fils."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un parent AaBb possède deux gènes indépendants. Quels gamètes produit-il et avec quelles probabilités ?",
        correction: "Les gamètes sont AB, Ab, aB et ab. Chacun a une probabilité de 1/2 × 1/2 = 1/4."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un croisement-test informatif, on compte 120 descendants recombinés sur 600. Calcule la fréquence observée de recombinaison.",
        correction: "La fréquence est 120 / 600 = 0,20, soit 20 %. Dans l’approximation simple, elle correspond à environ 20 cM."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le brin modèle d’ADN est 3′–TAC CGA ATT–5′. Écris l’ARN complémentaire de 5′ vers 3′.",
        correction: "Par complémentarité et antiparallélisme, l’ARN est 5′–AUG GCU UAA–3′."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un ARNm initial est 5′–AUG GCU UAA–3′ ; un ARNm modifié est 5′–AUG GCC UAA–3′. La lecture commence à AUG. Données : AUG = méthionine ; GCU et GCC = alanine ; UAA = stop. Compare les chaînes.",
        correction: "Le codon GCU a été remplacé par GCC. Les deux codent l’alanine. Les deux chaînes sont donc méthionine–alanine avant le stop. Le changement est synonyme pour cette chaîne, sans prouver l’absence de tout autre effet."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Synthèse inventée : chez une plante, A est complètement dominant sur a et le caractère dépend d’un gène autosomique. Deux parents de phénotype dominant produisent un descendant de phénotype récessif. On exclut les mutations nouvelles et les erreurs de transmission.\n1. Détermine le génotype du descendant récessif et celui des parents.\n2. Calcule les probabilités des génotypes des futurs descendants.\n3. Calcule la probabilité que deux descendants successifs soient tous deux récessifs, si leurs génotypes sont indépendants.\n4. Un descendant dominant est-il forcément AA ?",
        correction: "1. Le descendant récessif est aa. Il a reçu a de chaque parent ; les parents étant dominants, ils sont tous deux Aa.\n2. Aa × Aa donne 1/4 AA, 1/2 Aa et 1/4 aa.\n3. La probabilité est 1/4 × 1/4 = 1/16.\n4. Non. Un descendant dominant peut être AA ou Aa."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Synthèse inventée : un individu de génotype AB/ab est croisé avec un individu ab/ab. Les descendants permettent d’identifier les gamètes du premier parent. On observe : AB = 320, ab = 300, Ab = 90 et aB = 90.\n1. Classe les types en parentaux et recombinés.\n2. Calcule le total et la fréquence observée de recombinaison.\n3. Donne une estimation simple de la distance en cM.\n4. Cite une hypothèse nécessaire pour interpréter les effectifs et une limite de l’estimation.",
        correction: "1. Pour AB/ab, AB et ab sont parentaux ; Ab et aB sont recombinés.\n2. Total : 320 + 300 + 90 + 90 = 800. Recombinés : 90 + 90 = 180. La fréquence est 180 / 800 = 0,225, soit 22,5 %.\n3. L’estimation simple est d’environ 22,5 cM.\n4. On suppose notamment que les classes de descendants identifient les gamètes et que leur survie ne modifie pas sensiblement les proportions. Des échanges multiples peuvent ne pas être détectés et conduire à sous-estimer la distance."
      }
    ]
  }
]);
