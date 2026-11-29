enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch15",
    titre: "Chapitre 15 : Transmission d’un caractère : croisements simples",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch15-l1",
        titre: "Leçon 1 : Lire un énoncé de croisement",
        blocs: [
          {
            type: "introduction",
            titre: "Un caractère, plusieurs possibilités",
            texte: "Un croisement simple étudie la transmission d’un caractère dans un modèle faisant intervenir un seul gène. On cherche à relier les génotypes des parents aux gamètes qu’ils produisent, puis aux génotypes et aux phénotypes possibles des descendants."
          },
          {
            type: "texte",
            titre: "Le vocabulaire des générations",
            texte: "On note souvent P la génération parentale, F1 la première génération issue du croisement et F2 la génération obtenue en croisant des individus F1 entre eux. Ces symboles décrivent les générations ; ils ne remplacent pas la description des génotypes."
          },
          {
            type: "definition",
            titre: "Lignée pure dans un modèle simple",
            texte: "Dans les exercices, une lignée dite pure pour un caractère est généralement supposée homozygote pour le gène étudié. Sous cette hypothèse, elle produit un seul type de gamète pour ce gène. Il faut lire les données de l’énoncé : l’uniformité observée d’une descendance ne prouve pas toujours, à elle seule, qu’une lignée est pure."
          },
          {
            type: "tableau",
            titre: "Données à relever",
            entetes: ["Élément", "Question à se poser"],
            lignes: [
              ["Caractère", "Quel caractère est étudié et quels phénotypes sont observés ?"],
              ["Allèles", "Quelles lettres les représentent ?"],
              ["Dominance", "La relation entre les allèles est-elle donnée ou doit-elle être discutée ?"],
              ["Parents", "Leurs génotypes sont-ils connus ou seulement leurs phénotypes ?"],
              ["Descendants", "Demande-t-on des génotypes, des phénotypes, des proportions ou une interprétation ?"]
            ]
          },
          {
            type: "methode",
            titre: "Commencer sans se précipiter",
            texte: "1. Identifier le caractère et les phénotypes.\n2. Relever ou choisir une notation claire pour les allèles.\n3. Vérifier les hypothèses : gène autosomique, dominance, génotypes parentaux et proportions de gamètes.\n4. Distinguer ce qui est donné de ce qui doit être déduit.\n5. Ne pas attribuer un génotype unique à un phénotype dominant sans justification."
          }
        ]
      },

      {
        id: "tle-svt-ch15-l2",
        titre: "Leçon 2 : Construire un tableau de croisement",
        blocs: [
          {
            type: "texte",
            titre: "Des génotypes aux gamètes",
            texte: "Dans le modèle diploïde simple d’un gène autosomique, chaque gamète reçoit un allèle. Un parent AA produit des gamètes A ; un parent aa produit des gamètes a. Un parent Aa produit théoriquement autant de gamètes A que de gamètes a."
          },
          {
            type: "schema",
            titre: "Tableau du croisement Aa × Aa",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 285' role='img' aria-label='Tableau de croisement donnant AA, Aa, Aa et aa'><text x='325' y='25' text-anchor='middle' font-size='16'>Gamètes du parent 2</text><text x='325' y='58' text-anchor='middle' font-size='18'>A : 1/2</text><text x='455' y='58' text-anchor='middle' font-size='18'>a : 1/2</text><text x='120' y='135' text-anchor='middle' font-size='15'>Gamètes du</text><text x='120' y='155' text-anchor='middle' font-size='15'>parent 1</text><text x='225' y='120' text-anchor='middle' font-size='16'>A : 1/2</text><text x='225' y='200' text-anchor='middle' font-size='16'>a : 1/2</text><rect x='265' y='75' width='130' height='80' fill='#dbeafe' stroke='#374151'/><rect x='395' y='75' width='130' height='80' fill='#dcfce7' stroke='#374151'/><rect x='265' y='155' width='130' height='80' fill='#dcfce7' stroke='#374151'/><rect x='395' y='155' width='130' height='80' fill='#fce7f3' stroke='#374151'/><text x='330' y='122' text-anchor='middle' font-size='22'>AA</text><text x='460' y='122' text-anchor='middle' font-size='22'>Aa</text><text x='330' y='202' text-anchor='middle' font-size='22'>Aa</text><text x='460' y='202' text-anchor='middle' font-size='22'>aa</text><text x='395' y='265' text-anchor='middle' font-size='14'>Chaque case a une probabilité de 1/2 × 1/2 = 1/4.</text></svg>",
            legende: "Les deux cases Aa sont additionnées : 1/4 + 1/4 = 1/2. Le tableau suppose des proportions de gamètes égales et leur rencontre aléatoire."
          },
          {
            type: "methode",
            titre: "Construire et exploiter le tableau",
            texte: "1. Écrire les génotypes parentaux.\n2. Écrire les gamètes possibles de chaque parent avec leurs probabilités.\n3. Placer les gamètes d’un parent en lignes et ceux de l’autre en colonnes.\n4. Associer les allèles dans chaque case.\n5. Multiplier les probabilités des deux gamètes pour obtenir celle de chaque case, sous l’hypothèse de rencontres indépendantes.\n6. Regrouper les génotypes identiques, puis déterminer les phénotypes si la relation entre allèles est connue."
          },
          {
            type: "exemple",
            titre: "Croisement AA × aa",
            texte: "Le parent AA produit uniquement des gamètes A ; le parent aa produit uniquement des gamètes a. Tous les descendants sont théoriquement Aa. Si A est complètement dominant sur a, tous présentent le phénotype associé à A."
          },
          {
            type: "exemple",
            titre: "Croisement Aa × Aa",
            texte: "Les associations possibles sont AA, Aa, aA et aa. Les écritures Aa et aA représentent ici le même génotype. On obtient 1/4 AA, 1/2 Aa et 1/4 aa. Si A est complètement dominant, les phénotypes sont attendus dans les proportions 3/4 associés à A et 1/4 associés à a."
          },
          {
            type: "remarque",
            titre: "Toutes les cases ne sont pas toujours équiprobables",
            texte: "Si les types de gamètes n’ont pas les mêmes probabilités, les cases du tableau ne sont pas toutes équiprobables. Il faut multiplier les probabilités des gamètes associés, puis additionner les résultats correspondants."
          }
        ]
      },

      {
        id: "tle-svt-ch15-l3",
        titre: "Leçon 3 : Déduire les génotypes et vérifier une hypothèse",
        blocs: [
          {
            type: "texte",
            titre: "Un phénotype récessif",
            texte: "Dans un modèle autosomique à dominance complète de A sur a, un individu présentant le phénotype récessif est aa. Un individu présentant le phénotype dominant peut être AA ou Aa."
          },
          {
            type: "exemple",
            titre: "Deux parents au phénotype dominant",
            texte: "Dans ce modèle, deux parents au phénotype dominant ont un descendant aa. Chacun a nécessairement transmis un allèle a. Puisqu’ils présentent tous deux le phénotype dominant, leurs génotypes sont donc Aa et Aa, sous les hypothèses données et sans autre mécanisme."
          },
          {
            type: "definition",
            titre: "Croisement-test",
            texte: "Dans un modèle à dominance complète, un croisement-test associe un individu au phénotype dominant, dont le génotype est inconnu, à un individu homozygote récessif. Les phénotypes des descendants peuvent aider à distinguer les génotypes possibles du premier individu."
          },
          {
            type: "tableau",
            titre: "Résultats théoriques d’un croisement-test",
            entetes: ["Génotype inconnu croisé avec aa", "Descendants prévus"],
            lignes: [
              ["AA × aa", "Tous Aa : phénotype dominant."],
              ["Aa × aa", "1/2 Aa de phénotype dominant et 1/2 aa de phénotype récessif."]
            ]
          },
          {
            type: "remarque",
            titre: "Interpréter un effectif limité",
            texte: "Dans ce modèle, l’observation d’un descendant récessif lors du croisement-test montre que le parent de phénotype dominant a transmis a : il est donc Aa. En revanche, n’observer que des descendants dominants dans un petit échantillon ne prouve pas que le parent est AA : un parent Aa pourrait produire par hasard uniquement des descendants dominants."
          },
          {
            type: "methode",
            titre: "Comparer prévision et observation",
            texte: "1. Formuler clairement l’hypothèse de croisement.\n2. Calculer les proportions attendues.\n3. Comparer aux effectifs observés sans exiger une égalité parfaite.\n4. Rechercher si un résultat est impossible dans le modèle ou seulement peu probable.\n5. Conclure que les données sont compatibles ou non avec l’hypothèse, sans affirmer qu’elles la prouvent à elles seules."
          }
        ]
      },

      {
        id: "tle-svt-ch15-l4",
        titre: "Leçon 4 : Probabilités et rédaction",
        blocs: [
          {
            type: "texte",
            titre: "Un descendant puis plusieurs",
            texte: "Les proportions théoriques issues d’un tableau de croisement donnent une probabilité pour chaque descendant dans les conditions du modèle. Pour plusieurs descendants, on peut multiplier les probabilités d’événements successifs si les naissances sont supposées indépendantes."
          },
          {
            type: "exemple",
            titre: "Deux descendants récessifs",
            texte: "Pour Aa × Aa, la probabilité d’un descendant aa est 1/4. Si deux naissances sont indépendantes, la probabilité que les deux descendants soient aa est 1/4 × 1/4 = 1/16."
          },
          {
            type: "exemple",
            titre: "Au moins un descendant récessif",
            texte: "Dans le même modèle, la probabilité qu’un descendant ne soit pas aa est 3/4. Pour deux naissances indépendantes, la probabilité qu’aucun ne soit aa est (3/4)² = 9/16. La probabilité d’au moins un descendant aa est donc 1 − 9/16 = 7/16."
          },
          {
            type: "methode",
            titre: "Présenter une résolution complète",
            texte: "1. Définir les allèles et leur relation.\n2. Écrire les génotypes parentaux.\n3. Donner les gamètes et leurs probabilités.\n4. Présenter les associations ou le tableau de croisement.\n5. Regrouper les génotypes et calculer les phénotypes demandés.\n6. Conclure en rappelant que les proportions sont théoriques et dépendent des hypothèses."
          },
          {
            type: "remarque",
            titre: "D’autres relations sont possibles",
            texte: "Les proportions phénotypiques 3/4 et 1/4 supposent ici une dominance complète. Avec une dominance incomplète ou une codominance, les trois génotypes AA, Aa et aa peuvent présenter trois phénotypes distincts, dans les proportions théoriques 1/4, 1/2 et 1/4."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Que désignent les symboles P, F1 et F2 dans un exercice de croisement ?",
        correction: "P désigne généralement la génération parentale ; F1, la première génération issue du croisement ; F2, la génération obtenue en croisant des individus F1 entre eux."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quels gamètes un parent AA produit-il pour le gène étudié ? Et un parent aa ?",
        correction: "Un parent AA produit des gamètes A. Un parent aa produit des gamètes a."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quels gamètes un parent Aa produit-il dans le modèle usuel et avec quelles probabilités ?",
        correction: "Il produit des gamètes A et a, chacun avec une probabilité théorique de 1/2."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans un modèle où A est complètement dominant sur a, quels génotypes peuvent correspondre au phénotype dominant ?",
        correction: "Les génotypes AA et Aa correspondent au phénotype dominant."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans ce même modèle, quel génotype correspond au phénotype récessif ?",
        correction: "Le phénotype récessif correspond au génotype aa."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’est-ce qu’un croisement-test dans le modèle étudié ?",
        correction: "C’est le croisement d’un individu au phénotype dominant et de génotype inconnu avec un individu homozygote récessif. Il peut aider à déterminer le génotype du premier."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Détermine les génotypes des descendants du croisement AA × aa.",
        correction: "Le premier parent produit des gamètes A et le second des gamètes a. Tous les descendants sont théoriquement Aa."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Détermine les probabilités des génotypes issus de Aa × Aa.",
        correction: "Chaque parent produit 1/2 de gamètes A et 1/2 de gamètes a. Les associations équiprobables sont AA, Aa, aA et aa. On obtient 1/4 AA, 1/2 Aa et 1/4 aa."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "A est complètement dominant sur a. Quels phénotypes sont attendus et avec quelles probabilités dans le croisement Aa × aa ?",
        correction: "Le croisement donne 1/2 Aa et 1/2 aa. Les phénotypes attendus sont donc 1/2 associés à A et 1/2 associés à a."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux parents présentent le phénotype dominant et ont un descendant aa. Dans le modèle autosomique à dominance complète, détermine leurs génotypes.",
        correction: "Le descendant aa a reçu un allèle a de chacun de ses parents. Comme ceux-ci présentent le phénotype dominant, ils possèdent aussi A. Ils sont donc tous les deux Aa."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Lors d’un croisement-test, un individu au phénotype dominant produit un descendant récessif avec un partenaire aa. Quel est son génotype dans le modèle simple ?",
        correction: "Le descendant récessif est aa. Le parent étudié lui a donc transmis a. Comme il présente le phénotype dominant, il possède aussi A : son génotype est Aa."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un croisement-test donne seulement trois descendants de phénotype dominant. Peut-on conclure avec certitude que le parent étudié est AA ?",
        correction: "Non. S’il était Aa, chaque descendant aurait une probabilité de 1/2 d’avoir le phénotype dominant. Trois descendants dominants restent possibles par hasard : leur probabilité est (1/2)³ = 1/8 si les naissances sont indépendantes."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans le croisement Aa × Aa, calcule la probabilité qu’au moins un de deux descendants soit aa. On suppose les naissances indépendantes.",
        correction: "La probabilité qu’un descendant ne soit pas aa est 3/4. Celle qu’aucun des deux ne soit aa est (3/4)² = 9/16. Par complément, la probabilité d’au moins un descendant aa est 1 − 9/16 = 7/16."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : chez une plante, le caractère étudié dépend d’un gène autosomique à deux allèles. L’allèle L, associé à des feuilles longues, est complètement dominant sur l’allèle l, associé à des feuilles courtes. Deux plantes à feuilles longues produisent une plante à feuilles courtes.\n1. Détermine le génotype de la plante à feuilles courtes.\n2. Déduis les génotypes des deux parents dans ce modèle.\n3. Donne les gamètes possibles de chaque parent et leurs proportions théoriques.\n4. Calcule les probabilités des génotypes et des phénotypes des descendants.\n5. Deux descendants successifs sont supposés indépendants : quelle est la probabilité qu’ils aient tous deux des feuilles courtes ?",
        correction: "1. La plante à feuilles courtes est ll.\n2. Elle a reçu l de chaque parent. Les parents ayant des feuilles longues, ils sont tous deux Ll.\n3. Chaque parent produit théoriquement 1/2 de gamètes L et 1/2 de gamètes l.\n4. Ll × Ll donne 1/4 LL, 1/2 Ll et 1/4 ll. Les phénotypes sont attendus avec les probabilités 3/4 feuilles longues et 1/4 feuilles courtes.\n5. La probabilité est 1/4 × 1/4 = 1/16."
      }
    ]
  }
]);
