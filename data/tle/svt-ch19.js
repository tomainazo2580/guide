enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch19",
    titre: "Chapitre 19 : Hérédité humaine et arbres généalogiques",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch19-l1",
        titre: "Leçon 1 : Lire un arbre généalogique",
        blocs: [
          {
            type: "introduction",
            titre: "Étudier une famille",
            texte: "Un arbre généalogique représente des liens de parenté et la présence ou l’absence d’un caractère chez plusieurs membres d’une famille. Il aide à formuler des hypothèses sur la transmission, mais un arbre limité ne permet pas toujours de choisir une seule hypothèse."
          },
          {
            type: "tableau",
            titre: "Symboles utilisés dans ce chapitre",
            entetes: ["Symbole", "Signification"],
            lignes: [
              ["Carré", "Homme dans la convention utilisée ici."],
              ["Cercle", "Femme dans la convention utilisée ici."],
              ["Symbole rempli", "Personne présentant le caractère étudié."],
              ["Symbole vide", "Personne ne présentant pas le caractère étudié."],
              ["Trait horizontal entre deux personnes", "Couple ou union représentée."],
              ["Trait vertical vers une ligne horizontale", "Lien avec les descendants représentés."]
            ]
          },
          {
            type: "schema",
            titre: "Exemple d’arbre familial",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 310' role='img' aria-label='Un père et une mère non atteints ont deux enfants : un fils atteint et une fille non atteinte'><text x='30' y='65' font-size='18'>I</text><rect x='230' y='35' width='45' height='45' fill='white' stroke='#1f2937' stroke-width='3'/><circle cx='425' cy='57' r='23' fill='white' stroke='#1f2937' stroke-width='3'/><path d='M275 57 H402 M340 57 V135 M240 135 H440 M240 135 V170 M440 135 V170' fill='none' stroke='#1f2937' stroke-width='3'/><text x='252' y='105' text-anchor='middle' font-size='15'>I-1</text><text x='425' y='105' text-anchor='middle' font-size='15'>I-2</text><text x='30' y='205' font-size='18'>II</text><rect x='218' y='170' width='45' height='45' fill='#334155' stroke='#1f2937' stroke-width='3'/><circle cx='440' cy='192' r='23' fill='white' stroke='#1f2937' stroke-width='3'/><text x='240' y='245' text-anchor='middle' font-size='15'>II-1</text><text x='440' y='245' text-anchor='middle' font-size='15'>II-2</text><text x='350' y='285' text-anchor='middle' font-size='14'>Un fils atteint et une fille non atteinte</text></svg>",
            legende: "I et II désignent les générations. Les numéros identifient les personnes de gauche à droite dans chaque génération."
          },
          {
            type: "methode",
            titre: "Lire avant d’interpréter",
            texte: "1. Lire le titre et la légende : la signification des symboles peut varier selon le document.\n2. Repérer les générations et les personnes.\n3. Identifier les couples, les enfants et les personnes présentant le caractère.\n4. Décrire les observations avant de proposer un mode de transmission."
          },
          {
            type: "remarque",
            titre: "Une absence d’information n’est pas une preuve",
            texte: "Un symbole non renseigné ou une personne absente du document ne doit pas être assimilé sans justification à une personne non atteinte. De même, un petit nombre de descendants ne reflète pas nécessairement les proportions théoriques."
          }
        ]
      },

      {
        id: "tle-svt-ch19-l2",
        titre: "Leçon 2 : Tester une transmission autosomique",
        blocs: [
          {
            type: "texte",
            titre: "Modèle autosomique récessif",
            texte: "Dans un modèle autosomique récessif simple, on note A l’allèle associé au phénotype non atteint et a l’allèle récessif associé au caractère étudié. Les individus aa présentent le caractère. Les individus AA et Aa ne le présentent pas dans ce modèle ; un individu Aa est porteur de a."
          },
          {
            type: "exemple",
            titre: "Deux parents non atteints et un enfant atteint",
            texte: "Si deux parents non atteints ont un enfant aa, chacun lui a transmis a. Dans le modèle autosomique récessif simple, sans mutation nouvelle et avec une transmission normale, les deux parents sont donc Aa. Le croisement Aa × Aa donne une probabilité de 1/4 d’enfant aa à chaque naissance."
          },
          {
            type: "texte",
            titre: "Modèle autosomique dominant",
            texte: "Dans un modèle autosomique dominant simple, un allèle D suffit à produire le caractère : DD et Dd le présentent, tandis que dd ne le présente pas. Si deux parents sont non atteints, ils sont dd et ne peuvent pas avoir d’enfant atteint dans ce modèle, en l’absence de mutation nouvelle et avec une expression complète."
          },
          {
            type: "tableau",
            titre: "Comparer deux hypothèses",
            entetes: ["Observation", "Interprétation dans les modèles simples"],
            lignes: [
              ["Deux parents non atteints ont un enfant atteint.", "Compatible avec un modèle autosomique récessif si les deux parents sont porteurs."],
              ["Deux parents non atteints ont un enfant atteint.", "Incompatible avec le modèle autosomique dominant simple si l’expression est complète et si l’on exclut une mutation nouvelle."],
              ["Une personne atteinte a un parent atteint.", "Compatible avec plusieurs modèles ; cette seule observation ne démontre pas une dominance."]
            ]
          },
          {
            type: "remarque",
            titre: "Des modèles et leurs limites",
            texte: "L’âge d’apparition, une expression variable, une pénétrance incomplète ou une mutation nouvelle peuvent compliquer l’interprétation réelle. Dans ce chapitre, les calculs utilisent les hypothèses explicites de chaque exercice."
          },
          {
            type: "methode",
            titre: "Tester une hypothèse",
            texte: "1. Écrire les génotypes possibles pour les personnes atteintes et non atteintes.\n2. Utiliser les liens de parenté pour déterminer les allèles transmis.\n3. Chercher une contradiction avec les observations.\n4. Conclure « compatible » si aucune contradiction n’est trouvée, ou « incompatible sous les hypothèses » si une contradiction est établie."
          }
        ]
      },

      {
        id: "tle-svt-ch19-l3",
        titre: "Leçon 3 : Tester une transmission liée à X",
        blocs: [
          {
            type: "texte",
            titre: "Rappel du modèle récessif lié à X",
            texte: "Pour un gène situé sur une région de X sans copie correspondante sur Y, on note X^A l’allèle associé au phénotype non atteint et X^a l’allèle récessif associé au caractère. Dans le modèle étudié, X^a Y est atteint ; X^A X^a est non atteinte mais porte l’allèle a ; X^a X^a est atteinte."
          },
          {
            type: "texte",
            titre: "Transmission des chromosomes",
            texte: "Dans le modèle humain XX et XY, un père XY transmet son X à ses filles XX et son Y à ses fils XY. Un fils reçoit donc son chromosome X de sa mère. Il ne reçoit pas directement le X de son père."
          },
          {
            type: "exemple",
            titre: "Mère porteuse et père non atteint",
            texte: "Une mère X^A X^a et un père X^A Y peuvent avoir un fils atteint X^a Y. Ce fils a reçu X^a de sa mère et Y de son père. Cette situation est compatible avec une transmission récessive liée à X, mais elle peut aussi être compatible avec d’autres modèles."
          },
          {
            type: "exemple",
            titre: "Fille atteinte dans le modèle récessif lié à X",
            texte: "Une fille atteinte est X^a X^a. Elle a reçu un X^a de chacun de ses parents. Son père est donc X^a Y et atteint dans ce modèle. Une fille atteinte ayant un père non atteint serait incompatible avec ce modèle simple si l’on exclut notamment une mutation nouvelle et les anomalies chromosomiques."
          },
          {
            type: "remarque",
            titre: "Un indice ne suffit pas",
            texte: "Une fréquence plus élevée du caractère chez les garçons peut être compatible avec une transmission récessive liée à X, mais elle ne la prouve pas. Un arbre familial doit être examiné dans son ensemble et d’autres informations peuvent être nécessaires."
          },
          {
            type: "methode",
            titre: "Raisonner sur les chromosomes",
            texte: "1. Placer les allèles sur les chromosomes X : X^A ou X^a.\n2. Pour chaque enfant XY, attribuer Y au père et X à la mère.\n3. Pour chaque enfant XX, attribuer un X à chaque parent.\n4. Vérifier si les phénotypes observés correspondent aux génotypes possibles.\n5. Énoncer les hypothèses utilisées avant de conclure."
          }
        ]
      },

      {
        id: "tle-svt-ch19-l4",
        titre: "Leçon 4 : Probabilités et rédaction",
        blocs: [
          {
            type: "texte",
            titre: "Calculer à partir des génotypes",
            texte: "Une fois les génotypes parentaux établis ou proposés, on détermine les gamètes possibles et l’on construit un tableau de croisement. La probabilité obtenue concerne un futur descendant dans les conditions du modèle ; elle ne dépend pas du résultat des naissances précédentes si les événements sont supposés indépendants."
          },
          {
            type: "exemple",
            titre: "Parents porteurs d’un allèle récessif",
            texte: "Pour deux parents autosomiques Aa × Aa, la probabilité d’un enfant atteint aa est 1/4. Si les naissances sont indépendantes, cette probabilité reste 1/4 pour chaque nouvelle naissance, même si un enfant précédent est atteint."
          },
          {
            type: "exemple",
            titre: "Une probabilité conditionnelle",
            texte: "Dans le croisement Aa × Aa, les génotypes ont pour probabilités 1/4 AA, 1/2 Aa et 1/4 aa. Si l’on sait qu’un enfant est non atteint dans ce modèle, on ne conserve que AA et Aa. Sa probabilité d’être porteur Aa est alors (1/2) / (3/4) = 2/3."
          },
          {
            type: "remarque",
            titre: "Attention à la question posée",
            texte: "« Probabilité d’être porteur parmi tous les enfants » et « probabilité d’être porteur sachant que l’enfant est non atteint » ne sont pas les mêmes questions. Dans l’exemple précédent, elles valent respectivement 1/2 et 2/3."
          },
          {
            type: "methode",
            titre: "Rédiger une analyse d’arbre",
            texte: "1. Décrire une observation précise avec les numéros des personnes si le document en donne.\n2. Énoncer l’hypothèse et définir les allèles.\n3. Proposer les génotypes compatibles.\n4. Justifier la transmission des allèles entre parents et enfants.\n5. Calculer la probabilité demandée, en précisant l’ensemble considéré.\n6. Conclure en indiquant les limites : compatible ne signifie pas prouvé."
          },
          {
            type: "remarque",
            titre: "Du modèle scolaire à la santé",
            texte: "Un arbre et un calcul scolaire ne suffisent pas à établir un diagnostic individuel. Pour une question de santé familiale, une consultation médicale ou de conseil génétique permet une évaluation adaptée."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Dans la convention de ce chapitre, que représentent un carré, un cercle et un symbole rempli ?",
        correction: "Un carré représente un homme, un cercle une femme et un symbole rempli une personne présentant le caractère étudié. Il faut toujours vérifier la légende du document."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que désignent généralement les chiffres romains I, II et III dans un arbre généalogique ?",
        correction: "Ils désignent les générations successives représentées dans l’arbre."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans un modèle autosomique récessif où a est associé au caractère, quel est le génotype d’une personne atteinte ?",
        correction: "La personne atteinte est aa dans ce modèle."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans ce même modèle, une personne Aa présente-t-elle le caractère récessif ?",
        correction: "Non, pas dans le modèle à dominance complète. Elle est non atteinte, mais porte l’allèle récessif a."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans le modèle humain XX et XY, quel chromosome sexuel un père transmet-il à un fils XY ?",
        correction: "Il lui transmet son chromosome Y. Le fils reçoit son chromosome X de sa mère."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une observation compatible avec une hypothèse prouve-t-elle que cette hypothèse est la seule possible ?",
        correction: "Non. Elle indique que l’hypothèse ne contredit pas cette observation, mais d’autres hypothèses peuvent également être compatibles."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux parents non atteints ont un enfant aa atteint. Le caractère est autosomique récessif ; on exclut les mutations nouvelles. Quels sont les génotypes des parents ?",
        correction: "Chaque parent a transmis a à l’enfant. Comme ils sont non atteints, ils ne sont pas aa. Ils sont donc tous les deux Aa."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans le modèle autosomique récessif précédent, quelle est la probabilité que le prochain enfant de deux parents Aa soit atteint ?",
        correction: "Le croisement Aa × Aa donne 1/4 AA, 1/2 Aa et 1/4 aa. La probabilité d’un enfant atteint aa est donc 1/4 à chaque naissance dans ce modèle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux parents non atteints ont un enfant atteint. Cette observation est-elle compatible avec un modèle autosomique dominant simple à expression complète, sans mutation nouvelle ?",
        correction: "Non. Dans ce modèle, les parents non atteints sont tous deux dd et ne transmettent que d. Leur enfant serait dd et non atteint. L’incompatibilité dépend des hypothèses indiquées."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour un caractère récessif lié à X, une mère est X^A X^a et le père X^A Y. Quelle est la probabilité d’un fils atteint parmi les seuls fils ?",
        correction: "Chaque fils reçoit Y de son père et X^A ou X^a de sa mère avec des probabilités égales. La probabilité d’un fils X^a Y atteint, parmi les fils, est donc 1/2."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans ce même croisement X^A X^a × X^A Y, quelle est la probabilité d’avoir un fils atteint parmi tous les enfants ?",
        correction: "Les quatre possibilités X^A X^A, X^A X^a, X^A Y et X^a Y sont équiprobables. La probabilité d’un fils atteint X^a Y parmi tous les enfants est 1/4."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un modèle récessif lié à X, une fille est atteinte. Quel chromosome X a-t-elle reçu de son père et quel est le phénotype de celui-ci dans ce modèle ?",
        correction: "La fille atteinte est X^a X^a : elle a reçu X^a de son père. Celui-ci est donc X^a Y et atteint dans le modèle simple."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Deux parents Aa ont un enfant non atteint pour un caractère autosomique récessif. Quelle est la probabilité que cet enfant soit porteur Aa, sachant qu’il est non atteint ?",
        correction: "Avant de connaître le phénotype, les probabilités sont 1/4 AA, 1/2 Aa et 1/4 aa. Les enfants non atteints sont AA ou Aa, de probabilité totale 3/4. Parmi eux, la probabilité d’être Aa est donc (1/2) / (3/4) = 2/3."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : deux parents non atteints ont un fils atteint et une fille non atteinte. On étudie deux modèles simples, sans mutation nouvelle et avec une expression complète :\n- modèle 1 : caractère autosomique récessif, allèles A et a ;\n- modèle 2 : caractère récessif lié à X, allèles X^A et X^a, avec une mère XX et un père XY.\n1. Propose les génotypes des parents et du fils dans le modèle 1.\n2. Propose les génotypes des parents et du fils dans le modèle 2.\n3. Quel est le génotype possible de la fille dans chacun des deux modèles ?\n4. Ces observations permettent-elles de choisir avec certitude entre les deux modèles ?\n5. Dans le modèle 1, quelle est la probabilité que la fille soit porteuse, sachant qu’elle est non atteinte ?",
        correction: "1. Dans le modèle autosomique récessif, le fils atteint est aa. Les deux parents non atteints lui ont chacun transmis a : ils sont donc Aa et Aa.\n2. Dans le modèle lié à X, le fils est X^a Y. Il a reçu X^a de sa mère, qui est non atteinte : elle est X^A X^a. Le père non atteint est X^A Y.\n3. Dans le modèle 1, la fille non atteinte peut être AA ou Aa. Dans le modèle 2, elle peut être X^A X^A ou X^A X^a.\n4. Non. Les deux modèles sont compatibles avec ces observations ; d’autres données seraient nécessaires pour les départager.\n5. Pour Aa × Aa, les possibilités non atteintes sont AA et Aa. La probabilité conditionnelle d’être Aa est (1/2) / (3/4) = 2/3."
      }
    ]
  }
]);
