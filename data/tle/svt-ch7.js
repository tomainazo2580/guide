enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch7",
    titre: "Chapitre 7 : Méiose et formation des gamètes",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch7-l1",
        titre: "Leçon 1 : De la cellule diploïde aux cellules haploïdes",
        blocs: [
          {
            type: "introduction",
            titre: "Pourquoi une méiose ?",
            texte: "Chez l’être humain et de nombreux autres animaux, la reproduction sexuée associe deux gamètes. Chaque gamète possède un seul exemplaire de chaque paire de chromosomes homologues. Leur fusion rétablit normalement le nombre diploïde de chromosomes dans la cellule-œuf."
          },
          {
            type: "definition",
            titre: "Diploïde et haploïde",
            texte: "Une cellule diploïde possède deux jeux de chromosomes homologues : on note son nombre chromosomique 2n. Une cellule haploïde possède un seul jeu : on le note n. Les chromosomes d’une paire homologue portent les mêmes gènes aux mêmes loci, mais peuvent porter des allèles différents."
          },
          {
            type: "definition",
            titre: "Méiose",
            texte: "La méiose est une succession de deux divisions cellulaires, précédées d’une seule réplication de l’ADN. À partir d’une cellule diploïde, elle produit généralement quatre cellules haploïdes. La première division sépare les chromosomes homologues ; la seconde sépare les chromatides sœurs."
          },
          {
            type: "schema",
            titre: "Bilan général pour une cellule à 2n = 4",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 270' role='img' aria-label='Une cellule diploïde donne deux cellules après méiose I puis quatre cellules haploïdes après méiose II'><rect x='20' y='80' width='150' height='90' rx='12' fill='#dbeafe' stroke='#2563eb'/><text x='95' y='108' text-anchor='middle' font-size='16'>Cellule initiale</text><text x='95' y='135' text-anchor='middle' font-size='16'>2n = 4</text><text x='95' y='157' text-anchor='middle' font-size='13'>avant réplication</text><path d='M175 125 H250' stroke='#374151' stroke-width='3'/><path d='M240 119 L250 125 L240 131' fill='none' stroke='#374151' stroke-width='3'/><text x='212' y='95' text-anchor='middle' font-size='13'>S puis I</text><rect x='255' y='25' width='165' height='85' rx='12' fill='#dcfce7' stroke='#16a34a'/><rect x='255' y='150' width='165' height='85' rx='12' fill='#dcfce7' stroke='#16a34a'/><text x='337' y='60' text-anchor='middle' font-size='15'>n = 2</text><text x='337' y='83' text-anchor='middle' font-size='13'>chromosomes doubles</text><text x='337' y='185' text-anchor='middle' font-size='15'>n = 2</text><text x='337' y='208' text-anchor='middle' font-size='13'>chromosomes doubles</text><path d='M420 67 H500 M420 192 H500' stroke='#374151' stroke-width='3'/><text x='460' y='53' text-anchor='middle' font-size='13'>II</text><text x='460' y='178' text-anchor='middle' font-size='13'>II</text><rect x='510' y='15' width='220' height='48' rx='8' fill='#fef3c7' stroke='#d97706'/><rect x='510' y='70' width='220' height='48' rx='8' fill='#fef3c7' stroke='#d97706'/><rect x='510' y='140' width='220' height='48' rx='8' fill='#fef3c7' stroke='#d97706'/><rect x='510' y='195' width='220' height='48' rx='8' fill='#fef3c7' stroke='#d97706'/><text x='620' y='45' text-anchor='middle' font-size='15'>n = 2, chromosomes simples</text><text x='620' y='100' text-anchor='middle' font-size='15'>n = 2, chromosomes simples</text><text x='620' y='170' text-anchor='middle' font-size='15'>n = 2, chromosomes simples</text><text x='620' y='225' text-anchor='middle' font-size='15'>n = 2, chromosomes simples</text></svg>",
            legende: "Après réplication, la méiose I puis la méiose II conduisent généralement à quatre cellules haploïdes. Un chromosome double possède deux chromatides ; un chromosome simple en possède une."
          },
          {
            type: "remarque",
            titre: "Méiose et gamètes",
            texte: "Chez l’être humain, la méiose participe à la production des gamètes dans les organes reproducteurs. Chez d’autres organismes, notamment les végétaux, les cellules issues directement de la méiose ne sont pas nécessairement des gamètes : elles peuvent d’abord donner naissance à une génération haploïde."
          },
          {
            type: "texte",
            titre: "Réplication avant la méiose",
            texte: "Avant la première division, l’ADN est répliqué pendant la phase S. Chaque chromosome possède alors deux chromatides sœurs. Il n’y a normalement pas de nouvelle réplication de l’ADN entre la première et la seconde division de méiose."
          }
        ]
      },

      {
        id: "tle-svt-ch7-l2",
        titre: "Leçon 2 : Les deux divisions de la méiose",
        blocs: [
          {
            type: "tableau",
            titre: "Première division : séparation des homologues",
            entetes: ["Étape", "Événements essentiels"],
            lignes: [
              ["Prophase I", "Les chromosomes homologues s’apparient. Des échanges de segments peuvent se produire entre chromatides non sœurs de chromosomes homologues : ce sont des crossing-over."],
              ["Métaphase I", "Les paires de chromosomes homologues sont disposées dans la région équatoriale."],
              ["Anaphase I", "Les chromosomes homologues se séparent et migrent vers des pôles opposés. Chaque chromosome possède encore deux chromatides."],
              ["Télophase I et division cellulaire", "Deux cellules se forment généralement. Chacune reçoit un chromosome de chaque paire homologue."]
            ]
          },
          {
            type: "tableau",
            titre: "Seconde division : séparation des chromatides",
            entetes: ["Étape", "Événements essentiels"],
            lignes: [
              ["Prophase II", "Un nouveau fuseau se met en place dans chacune des deux cellules."],
              ["Métaphase II", "Les chromosomes à deux chromatides s’alignent dans la région équatoriale de chaque cellule."],
              ["Anaphase II", "Les chromatides sœurs se séparent. Chacune devient un chromosome indépendant à une chromatide."],
              ["Télophase II et division cellulaire", "Les noyaux se reforment généralement et quatre cellules haploïdes sont obtenues."]
            ]
          },
          {
            type: "schema",
            titre: "Ce qui se sépare à chaque division",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 260' role='img' aria-label='Séparation de deux chromosomes homologues en méiose I puis de leurs chromatides en méiose II'><text x='380' y='25' text-anchor='middle' font-size='17'>Une paire de chromosomes homologues, après réplication</text><path d='M160 55 L200 115 M200 55 L160 115' stroke='#2563eb' stroke-width='6'/><path d='M260 55 L300 115 M300 55 L260 115' stroke='#dc2626' stroke-width='6'/><text x='380' y='90' font-size='15'>Méiose I : séparation</text><text x='380' y='112' font-size='15'>des homologues</text><path d='M180 125 L120 160 M280 125 L340 160' stroke='#374151' stroke-width='2'/><path d='M100 155 L130 200 M130 155 L100 200' stroke='#2563eb' stroke-width='5'/><path d='M330 155 L360 200 M360 155 L330 200' stroke='#dc2626' stroke-width='5'/><text x='435' y='160' font-size='15'>Méiose II : séparation</text><text x='435' y='182' font-size='15'>des chromatides sœurs</text><text x='380' y='235' text-anchor='middle' font-size='14'>Chaque chromosome double donne ensuite deux chromosomes simples.</text></svg>",
            legende: "Le dessin suit une seule paire homologue. Chaque X représente un chromosome à deux chromatides ; les deux couleurs distinguent les homologues. Les autres paires ne sont pas représentées."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre les deux séparations",
            texte: "En anaphase I, les chromosomes homologues se séparent : les chromatides sœurs restent associées. En anaphase II, les chromatides sœurs se séparent : chacune est alors comptée comme un chromosome."
          },
          {
            type: "methode",
            titre: "Identifier une étape sur une observation",
            texte: "1. Chercher si les chromosomes homologues sont associés par paires.\n2. Observer leur position : paires alignées, chromosomes doubles séparés ou chromatides séparées.\n3. Vérifier si l’on observe une cellule ou deux cellules engagées dans la seconde division.\n4. Justifier avec l’indice visible. Une image isolée ne permet pas toujours d’identifier une phase avec certitude."
          }
        ]
      },

      {
        id: "tle-svt-ch7-l3",
        titre: "Leçon 3 : Comptage des chromosomes et de l’ADN",
        blocs: [
          {
            type: "introduction",
            titre: "Suivre une cellule à 2n = 4",
            texte: "Pour comprendre les changements, on suit une cellule diploïde possédant deux paires de chromosomes homologues. On appelle Q la quantité d’ADN présente dans cette cellule en G1, avant réplication. Le tableau suppose une méiose normale et précise l’unité de comptage."
          },
          {
            type: "tableau",
            titre: "Bilan aux différentes étapes",
            entetes: ["Moment et unité considérée", "Chromosomes", "Chromatides", "Quantité d’ADN"],
            lignes: [
              ["G1 : cellule initiale", "4", "4", "Q"],
              ["Après réplication et en métaphase I : cellule initiale", "4", "8", "2Q"],
              ["Anaphase I : cellule entière", "4", "8", "2Q"],
              ["Après méiose I : chacune des deux cellules", "2", "4", "Q"],
              ["Métaphase II : chacune des deux cellules", "2", "4", "Q"],
              ["Anaphase II : chacune des deux cellules encore non divisées", "4", "4", "Q"],
              ["Après méiose II : chacune des quatre cellules", "2", "2", "Q/2"]
            ]
          },
          {
            type: "texte",
            titre: "Comprendre la première division",
            texte: "En anaphase I, la cellule entière possède encore quatre chromosomes doubles : deux homologues de chaque paire migrent vers des pôles opposés. Après la division, chaque cellule possède deux chromosomes doubles. Elle est haploïde, même si chaque chromosome comporte encore deux chromatides."
          },
          {
            type: "texte",
            titre: "Comprendre la seconde division",
            texte: "En anaphase II, les chromatides sœurs se séparent dans chacune des deux cellules. Dans chaque cellule encore non divisée, les quatre chromatides séparées sont désormais quatre chromosomes simples. Après la division, chaque cellule obtenue en possède deux."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice de comptage",
            texte: "1. Relever 2n et calculer n.\n2. Après la phase S, conserver 2n chromosomes mais compter deux chromatides par chromosome.\n3. Après la première division, compter n chromosomes à deux chromatides dans chaque cellule.\n4. À l’anaphase II, compter chaque chromatide séparée comme un chromosome dans la cellule entière.\n5. Après la seconde division, compter n chromosomes à une chromatide dans chaque cellule obtenue.\n6. Préciser si la quantité d’ADN concerne une cellule, un noyau ou l’ensemble des cellules."
          },
          {
            type: "exemple",
            titre: "Chez l’être humain",
            texte: "Une cellule diploïde humaine possède normalement 2n = 46 chromosomes. Après réplication, elle possède 46 chromosomes à deux chromatides, soit 92 chromatides. Après la première division, chaque cellule possède 23 chromosomes à deux chromatides. Après la seconde, chaque cellule obtenue possède 23 chromosomes à une chromatide."
          }
        ]
      },

      {
        id: "tle-svt-ch7-l4",
        titre: "Leçon 4 : Méiose et diversité génétique",
        blocs: [
          {
            type: "texte",
            titre: "Répartition des chromosomes homologues",
            texte: "En métaphase I, l’orientation d’une paire de chromosomes homologues est généralement indépendante de celle des autres paires. Leur séparation en anaphase I peut ainsi produire différentes associations de chromosomes dans les cellules haploïdes. On parle de brassage interchromosomique."
          },
          {
            type: "exemple",
            titre: "Deux paires de chromosomes",
            texte: "Dans un modèle simplifié, une cellule possède deux paires : A et a pour la première, B et b pour la seconde. Les associations possibles dans une cellule haploïde sont AB, Ab, aB et ab. Sans tenir compte des crossing-over, deux orientations possibles des paires en métaphase I suffisent à expliquer ces quatre types."
          },
          {
            type: "texte",
            titre: "Échanges entre chromosomes homologues",
            texte: "En prophase I, des échanges de segments peuvent se produire entre chromatides non sœurs de chromosomes homologues. Ils créent de nouvelles associations d’allèles sur un même chromosome : c’est le brassage intrachromosomique. Les chromatides sœurs peuvent alors ne plus être génétiquement identiques sur toute leur longueur."
          },
          {
            type: "schema",
            titre: "Crossing-over : modèle simplifié",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='Échange de segments entre deux chromatides non sœurs de chromosomes homologues'><text x='150' y='28' text-anchor='middle' font-size='17'>Avant échange</text><text x='580' y='28' text-anchor='middle' font-size='17'>Après échange</text><path d='M90 55 V195 M125 55 V195' stroke='#2563eb' stroke-width='7'/><path d='M180 55 V195 M215 55 V195' stroke='#dc2626' stroke-width='7'/><text x='150' y='225' text-anchor='middle' font-size='14'>Deux chromosomes homologues</text><path d='M285 125 H420' stroke='#374151' stroke-width='3'/><path d='M410 119 L420 125 L410 131' fill='none' stroke='#374151' stroke-width='3'/><path d='M485 55 V195 M520 55 V125' stroke='#2563eb' stroke-width='7'/><path d='M520 125 V195' stroke='#dc2626' stroke-width='7'/><path d='M575 55 V125' stroke='#dc2626' stroke-width='7'/><path d='M575 125 V195' stroke='#2563eb' stroke-width='7'/><path d='M610 55 V195' stroke='#dc2626' stroke-width='7'/><text x='550' y='225' text-anchor='middle' font-size='14'>Deux chromatides ont échangé un segment</text></svg>",
            legende: "Chaque trait représente une chromatide. Deux chromatides non sœurs échangent ici des segments correspondants ; les deux autres sont représentées sans échange. Les couleurs permettent de suivre l’origine des segments."
          },
          {
            type: "remarque",
            titre: "Diversité : plusieurs mécanismes",
            texte: "La méiose combine des allèles déjà présents ; les mutations peuvent créer de nouveaux allèles. La fécondation associe ensuite au hasard deux gamètes parmi ceux disponibles. La diversité dépend de ces mécanismes et de l’histoire génétique des parents."
          },
          {
            type: "methode",
            titre: "Expliquer le bilan de la reproduction sexuée",
            texte: "1. Indiquer que la méiose réduit normalement le nombre de jeux chromosomiques de deux à un.\n2. Préciser que les chromosomes et leurs allèles sont répartis dans les cellules haploïdes.\n3. Ajouter que la fécondation réunit deux gamètes haploïdes et rétablit normalement le nombre diploïde.\n4. Pour expliquer la diversité, citer la répartition des homologues, les crossing-over et la rencontre des gamètes."
          },
          {
            type: "remarque",
            titre: "Erreurs possibles",
            texte: "Une séparation incorrecte des chromosomes homologues ou des chromatides peut produire des cellules dont le nombre de chromosomes est anormal. Les bilans numériques du chapitre supposent une méiose sans erreur."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis une cellule diploïde et une cellule haploïde.",
        correction: "Une cellule diploïde possède deux jeux de chromosomes homologues : son nombre est noté 2n. Une cellule haploïde possède un seul jeu : son nombre est noté n."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Combien de réplications de l’ADN et de divisions comporte normalement une méiose ?",
        correction: "Une réplication de l’ADN précède la méiose. Elle est suivie de deux divisions successives, sans nouvelle réplication entre elles."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que sépare la première division de méiose ? Que sépare la seconde ?",
        correction: "La première division sépare les chromosomes homologues. La seconde sépare les chromatides sœurs."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À quelle étape de la méiose les chromosomes homologues s’apparient-ils ? À quelle étape se séparent-ils ?",
        correction: "Ils s’apparient en prophase I et se séparent en anaphase I."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’est-ce qu’un crossing-over ?",
        correction: "C’est un échange de segments entre chromatides non sœurs de chromosomes homologues, qui peut se produire en prophase I. Il peut créer de nouvelles associations d’allèles sur un chromosome."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Combien de cellules une méiose produit-elle généralement à partir d’une cellule diploïde ? Quel est leur état chromosomique ?",
        correction: "Elle produit généralement quatre cellules haploïdes. Chacune possède un seul jeu de chromosomes."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule possède 2n = 8 chromosomes en G1. Combien possède-t-elle de chromosomes et de chromatides après la réplication ?",
        correction: "Après réplication, elle possède toujours 8 chromosomes, chacun à deux chromatides, soit 16 chromatides."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule à 2n = 8 réalise une méiose normale. Combien de chromosomes et de chromatides trouve-t-on dans chaque cellule après la première division ?",
        correction: "n = 4. Après la première division, chaque cellule possède 4 chromosomes à deux chromatides, soit 8 chromatides."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour la même cellule initiale à 2n = 8, combien de chromosomes et de chromatides trouve-t-on dans chaque cellule après la seconde division ?",
        correction: "Chaque cellule obtenue possède n = 4 chromosomes à une chromatide, soit 4 chromatides."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule à 2n = 6 entre en méiose. En anaphase I, combien de chromosomes y a-t-il dans toute la cellule ? Combien migrent vers chaque pôle ?",
        correction: "Dans toute la cellule, il y a encore 6 chromosomes à deux chromatides. Les homologues se séparent : 3 chromosomes doubles migrent vers chaque pôle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Après la première division d’une méiose issue d’une cellule à 2n = 6, une des cellules entre en anaphase II. Combien de chromosomes possède cette cellule entière à ce moment ?",
        correction: "Avant la séparation, cette cellule possède 3 chromosomes à deux chromatides. En anaphase II, les 6 chromatides se séparent et deviennent 6 chromosomes indépendants dans la cellule entière. Trois se dirigent vers chaque pôle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule contient deux paires homologues notées A/a et B/b. Sans crossing-over, quelles associations chromosomiques peut-on trouver dans les cellules haploïdes ?",
        correction: "Les associations possibles sont AB, Ab, aB et ab. Elles résultent des différentes orientations possibles des deux paires en métaphase I, puis de leur séparation."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une cellule à 2n = 4 possède une quantité d’ADN Q en G1. Indique la quantité d’ADN après réplication dans la cellule initiale, après méiose I dans chaque cellule, puis après méiose II dans chaque cellule obtenue.",
        correction: "Après réplication, la cellule initiale possède 2Q. Après méiose I, chacune des deux cellules possède Q. Après méiose II, chacune des quatre cellules possède Q/2. La diminution par cellule correspond à une répartition de l’ADN, et non à sa destruction."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une cellule diploïde d’un animal possède 2n = 10 chromosomes en G1. Elle réalise une méiose normale.\n1. Combien de chromosomes et de chromatides possède-t-elle après réplication ?\n2. Combien de chromosomes et de chromatides possède chaque cellule après la première division ?\n3. Combien de chromosomes possède chaque cellule encore non divisée en anaphase II ? Combien en possède chaque cellule après la seconde division ?\n4. Explique deux mécanismes de la méiose qui contribuent à la diversité génétique.\n5. Quel nombre de chromosomes retrouve-t-on normalement après la fusion de deux gamètes de cette espèce ?",
        correction: "1. Après réplication : 10 chromosomes et 20 chromatides.\n2. Après la première division : 5 chromosomes à deux chromatides, soit 10 chromatides, dans chaque cellule.\n3. En anaphase II, les 10 chromatides séparées sont comptées comme 10 chromosomes dans chaque cellule entière encore non divisée. Après la seconde division, chaque cellule possède 5 chromosomes à une chromatide.\n4. La répartition des homologues crée différentes associations de chromosomes. Les crossing-over entre chromatides non sœurs peuvent créer de nouvelles associations d’allèles sur un chromosome.\n5. Chaque gamète possède normalement 5 chromosomes. Leur fusion rétablit 10 chromosomes dans la cellule-œuf."
      }
    ]
  }
]);
