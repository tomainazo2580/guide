enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch4",
    titre: "Chapitre 4 : Mitose et conservation de l’information génétique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch4-l1",
        titre: "Leçon 1 : La mitose dans le cycle cellulaire",
        blocs: [
          {
            type: "introduction",
            titre: "Pourquoi les cellules se divisent-elles ?",
            texte: "La division cellulaire permet notamment la croissance, le renouvellement de certaines cellules et la reproduction asexuée chez de nombreux organismes. Chez les cellules eucaryotes, la mitose assure la répartition des chromosomes préalablement copiés dans deux noyaux fils."
          },
          {
            type: "definition",
            titre: "Mitose et cytocinèse",
            texte: "La mitose est la division du noyau au cours de laquelle les chromosomes dupliqués sont répartis entre deux noyaux fils. La cytocinèse est la séparation du cytoplasme : elle conduit généralement à deux cellules filles. Ces deux événements sont liés, mais ils ne désignent pas exactement la même chose."
          },
          {
            type: "texte",
            titre: "Rappel : le cycle cellulaire",
            texte: "L’interphase comprend G1, S et G2. En G1, la cellule possède des chromosomes à une chromatide. Pendant la phase S, l’ADN est répliqué : chaque chromosome est alors constitué de deux chromatides sœurs. Après G2 vient la division cellulaire.\nLa réplication ne fait pas doubler le nombre de chromosomes : elle double la quantité d’ADN et le nombre de chromatides."
          },
          {
            type: "schema",
            titre: "Place de la mitose dans le cycle",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 180' role='img' aria-label='Cycle cellulaire : G1, S, G2 puis mitose et cytocinèse'><rect x='15' y='50' width='125' height='65' rx='10' fill='#dbeafe' stroke='#2563eb'/><text x='77' y='78' text-anchor='middle' font-size='19'>G1</text><text x='77' y='100' text-anchor='middle' font-size='13'>1 chromatide</text><rect x='195' y='50' width='125' height='65' rx='10' fill='#dcfce7' stroke='#16a34a'/><text x='257' y='78' text-anchor='middle' font-size='19'>S</text><text x='257' y='100' text-anchor='middle' font-size='13'>Réplication</text><rect x='375' y='50' width='125' height='65' rx='10' fill='#fef3c7' stroke='#d97706'/><text x='437' y='78' text-anchor='middle' font-size='19'>G2</text><text x='437' y='100' text-anchor='middle' font-size='13'>2 chromatides</text><rect x='555' y='50' width='185' height='65' rx='10' fill='#fce7f3' stroke='#db2777'/><text x='647' y='78' text-anchor='middle' font-size='18'>Mitose puis</text><text x='647' y='100' text-anchor='middle' font-size='16'>cytocinèse</text><path d='M140 82 H187 M320 82 H367 M500 82 H547' stroke='#374151' stroke-width='3'/><path d='M180 76 L190 82 L180 88 M360 76 L370 82 L360 88 M540 76 L550 82 L540 88' fill='none' stroke='#374151' stroke-width='3'/><text x='260' y='145' text-anchor='middle' font-size='15'>Interphase</text><path d='M20 130 H500' stroke='#6b7280' stroke-width='2'/></svg>",
            legende: "Le schéma présente une succession simplifiée. Après la division, les cellules filles peuvent entrer dans un nouveau cycle ou en sortir."
          },
          {
            type: "remarque",
            titre: "Attention au mot chromosome",
            texte: "Avant la séparation des chromatides sœurs, un chromosome dupliqué possède deux chromatides reliées au niveau du centromère. À partir de leur séparation, chaque chromatide devient un chromosome indépendant. On compte donc les chromosomes en tenant compte de cette séparation."
          }
        ]
      },

      {
        id: "tle-svt-ch4-l2",
        titre: "Leçon 2 : Les étapes de la mitose",
        blocs: [
          {
            type: "introduction",
            titre: "Une succession continue",
            texte: "Pour faciliter l’étude, on distingue prophase, métaphase, anaphase et télophase. La transition entre ces étapes est progressive. Une étape appelée prométaphase est parfois distinguée entre la prophase et la métaphase."
          },
          {
            type: "tableau",
            titre: "Les principales étapes",
            entetes: ["Étape", "Événements essentiels"],
            lignes: [
              ["Prophase", "Les chromosomes se condensent et deviennent plus visibles. Le fuseau mitotique se met en place ; l’enveloppe nucléaire se désorganise avant la métaphase."],
              ["Métaphase", "Les chromosomes à deux chromatides sont alignés dans la région équatoriale. Leurs chromatides sœurs sont reliées au fuseau en direction de pôles opposés."],
              ["Anaphase", "Les chromatides sœurs se séparent. Chacune devient un chromosome à une chromatide qui migre vers un pôle."],
              ["Télophase", "Les chromosomes arrivent aux pôles, se décondensent et deux enveloppes nucléaires se reforment généralement."],
              ["Cytocinèse", "Le cytoplasme se sépare généralement en deux cellules filles."]
            ]
          },
          {
            type: "schema",
            titre: "Répartition de deux chromosomes dupliqués",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 260' role='img' aria-label='Schéma simplifié des étapes de la mitose pour deux chromosomes'><text x='100' y='25' text-anchor='middle' font-size='17'>Prophase</text><text x='300' y='25' text-anchor='middle' font-size='17'>Métaphase</text><text x='500' y='25' text-anchor='middle' font-size='17'>Anaphase</text><text x='700' y='25' text-anchor='middle' font-size='17'>Télophase</text><ellipse cx='100' cy='115' rx='85' ry='75' fill='#f8fafc' stroke='#64748b' stroke-width='2'/><ellipse cx='100' cy='115' rx='50' ry='48' fill='none' stroke='#94a3b8' stroke-dasharray='5 4'/><path d='M70 85 L95 125 M95 85 L70 125' stroke='#2563eb' stroke-width='5'/><path d='M108 105 L133 145 M133 105 L108 145' stroke='#dc2626' stroke-width='5'/><ellipse cx='300' cy='115' rx='85' ry='75' fill='#f8fafc' stroke='#64748b' stroke-width='2'/><path d='M225 115 L290 85 M225 115 L290 145 M375 115 L310 85 M375 115 L310 145' stroke='#cbd5e1' stroke-width='2'/><path d='M288 75 L312 105 M312 75 L288 105' stroke='#2563eb' stroke-width='5'/><path d='M288 125 L312 155 M312 125 L288 155' stroke='#dc2626' stroke-width='5'/><ellipse cx='500' cy='115' rx='85' ry='75' fill='#f8fafc' stroke='#64748b' stroke-width='2'/><path d='M450 85 L465 100 M535 100 L550 85' stroke='#2563eb' stroke-width='5'/><path d='M450 130 L465 145 M535 145 L550 130' stroke='#dc2626' stroke-width='5'/><path d='M470 100 L440 100 M530 100 L560 100' stroke='#475569' stroke-width='2'/><ellipse cx='700' cy='115' rx='85' ry='75' fill='#f8fafc' stroke='#64748b' stroke-width='2'/><circle cx='660' cy='115' r='32' fill='none' stroke='#94a3b8' stroke-width='2'/><circle cx='740' cy='115' r='32' fill='none' stroke='#94a3b8' stroke-width='2'/><path d='M650 100 L660 110 M650 120 L660 130 M730 100 L740 110 M730 120 L740 130' stroke-width='5' stroke='#2563eb'/><path d='M665 100 L675 110 M665 120 L675 130 M745 100 L755 110 M745 120 L755 130' stroke-width='5' stroke='#dc2626'/><text x='400' y='220' text-anchor='middle' font-size='14'>Chaque couleur représente un chromosome de départ.</text><text x='400' y='242' text-anchor='middle' font-size='14'>À la fin, chaque noyau reçoit un chromosome de chaque couleur.</text></svg>",
            legende: "Modèle simplifié : la cellule initiale possède deux chromosomes dupliqués. Le fuseau n’est représenté que partiellement ; les chromosomes de télophase commencent à se décondens er."
          },
          {
            type: "texte",
            titre: "La séparation du cytoplasme",
            texte: "Dans une cellule animale, la cytocinèse se fait généralement par étranglement de la cellule. Dans une cellule végétale, une plaque cellulaire se forme entre les deux noyaux et participe à la mise en place d’une nouvelle paroi."
          },
          {
            type: "methode",
            titre: "Reconnaître une phase sur une image",
            texte: "1. Chercher si les chromosomes sont condensés et visibles.\n2. Observer leur position : dispersés, alignés au centre ou séparés vers les pôles.\n3. Chercher si un ou deux noyaux sont visibles.\n4. Justifier avec un indice précis : par exemple, « les chromosomes sont alignés dans la région équatoriale ; il s’agit donc de la métaphase »."
          }
        ]
      },

      {
        id: "tle-svt-ch4-l3",
        titre: "Leçon 3 : Compter les chromosomes et suivre l’ADN",
        blocs: [
          {
            type: "introduction",
            titre: "Trois grandeurs à distinguer",
            texte: "Le nombre de chromosomes, le nombre de chromatides et la quantité d’ADN ne varient pas toujours de la même manière. Pour les comparer, il faut préciser si l’on parle de toute la cellule ou d’un seul noyau."
          },
          {
            type: "tableau",
            titre: "Exemple : cellule initiale diploïde à 2n = 4",
            entetes: ["Moment", "Chromosomes", "Chromatides", "Quantité totale d’ADN"],
            lignes: [
              ["G1, dans une cellule", "4", "4", "Q"],
              ["Après S et en métaphase, dans une cellule", "4", "8", "2Q"],
              ["Anaphase, dans toute la cellule", "8", "8", "2Q"],
              ["Télophase, dans chaque noyau fils", "4", "4", "Q"],
              ["Après cytocinèse, dans chaque cellule fille", "4", "4", "Q"]
            ]
          },
          {
            type: "remarque",
            titre: "Pourquoi huit chromosomes en anaphase ?",
            texte: "Les huit chromatides se sont séparées : chacune est désormais comptée comme un chromosome. Il y a donc huit chromosomes dans la cellule entière, mais quatre se dirigent vers chaque pôle. La cellule n’a pas gagné d’ADN à l’anaphase : sa quantité totale reste égale à 2Q."
          },
          {
            type: "schema",
            titre: "Quantité d’ADN au cours d’un cycle",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 260' role='img' aria-label='Graphique schématique de la quantité d’ADN au cours du cycle cellulaire'><path d='M80 30 V210 H680' fill='none' stroke='#374151' stroke-width='2'/><text x='18' y='35' font-size='14'>ADN</text><text x='51' y='80' font-size='14'>2Q</text><text x='60' y='175' font-size='14'>Q</text><path d='M80 75 H650 M80 170 H650' stroke='#cbd5e1' stroke-dasharray='5 5'/><path d='M80 170 H200 L350 75 H490 L535 170 H650' fill='none' stroke='#2563eb' stroke-width='4'/><path d='M200 210 V220 M350 210 V220 M490 210 V220 M535 210 V220' stroke='#374151'/><text x='140' y='242' text-anchor='middle' font-size='15'>G1</text><text x='275' y='242' text-anchor='middle' font-size='15'>S</text><text x='420' y='242' text-anchor='middle' font-size='15'>G2</text><text x='512' y='242' text-anchor='middle' font-size='14'>division</text><text x='595' y='242' text-anchor='middle' font-size='15'>G1 fille</text></svg>",
            legende: "La courbe suit la quantité d’ADN d’une cellule, puis celle de l’une de ses cellules filles. La baisse représentée à la division traduit la répartition entre les cellules filles, et non une destruction de la moitié de l’ADN."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice de comptage",
            texte: "1. Relever le nombre de chromosomes en G1 et l’unité demandée : cellule entière ou noyau.\n2. Après réplication, conserver le même nombre de chromosomes et doubler le nombre de chromatides et la quantité d’ADN.\n3. En anaphase, compter chaque chromatide séparée comme un chromosome ; dans la cellule entière, leur nombre est temporairement doublé.\n4. Après la division, chaque cellule fille reçoit normalement le nombre de chromosomes et la quantité d’ADN de la cellule initiale en G1."
          },
          {
            type: "exemple",
            titre: "Cellule à 2n = 6",
            texte: "En G1 : 6 chromosomes, 6 chromatides et une quantité d’ADN Q.\nEn métaphase : 6 chromosomes, 12 chromatides et 2Q.\nEn anaphase : 12 chromosomes à une chromatide dans toute la cellule ; 6 migrent vers chaque pôle et la quantité totale d’ADN reste 2Q.\nAprès cytocinèse : chaque cellule fille possède 6 chromosomes, 6 chromatides et une quantité Q."
          }
        ]
      },

      {
        id: "tle-svt-ch4-l4",
        titre: "Leçon 4 : Bilan génétique et applications",
        blocs: [
          {
            type: "definition",
            titre: "Une reproduction conforme",
            texte: "Dans le modèle habituel, la réplication de l’ADN suivie d’une mitose correctement réalisée produit deux cellules filles qui conservent le même nombre de chromosomes et la même information génétique que la cellule de départ. On parle de reproduction conforme."
          },
          {
            type: "texte",
            titre: "Comment l’information est-elle conservée ?",
            texte: "Avant la mitose, chaque molécule d’ADN est copiée. Les deux chromatides sœurs portent normalement les mêmes séquences d’ADN. Lors de l’anaphase, elles se séparent : chaque futur noyau reçoit une chromatide issue de chaque chromosome dupliqué. Chaque cellule fille reçoit ainsi normalement une copie de chaque chromosome initial."
          },
          {
            type: "remarque",
            titre: "Une conservation généralement fidèle",
            texte: "La conformité n’est pas absolue. Des mutations peuvent apparaître lors de la réplication ou à d’autres moments ; des erreurs de séparation peuvent aussi modifier le nombre de chromosomes d’une cellule fille. De plus, toutes les cellules ne se divisent pas de manière permanente."
          },
          {
            type: "texte",
            titre: "Mitose et méiose : ne pas confondre",
            texte: "La mitose comporte une division et conserve normalement le nombre de chromosomes dans les cellules filles. La méiose comporte deux divisions successives et participe à la formation de cellules haploïdes ; elle sera étudiée plus loin. La mitose ne sépare pas les chromosomes homologues comme le fait la première division de méiose : elle sépare les chromatides sœurs."
          },
          {
            type: "methode",
            titre: "Rédiger une réponse scientifique",
            texte: "Pour expliquer la conservation de l’information génétique :\n1. Indiquer que l’ADN est répliqué avant la mitose.\n2. Préciser que chaque chromosome possède alors deux chromatides sœurs.\n3. Expliquer leur séparation et leur répartition vers les pôles opposés.\n4. Conclure que chaque cellule fille reçoit normalement la même information génétique et le même nombre de chromosomes que la cellule initiale."
          },
          {
            type: "exemple",
            titre: "Croissance d’un tissu",
            texte: "Une cellule d’un tissu se divise par mitose. Chacune des deux cellules filles reçoit normalement un exemplaire de chaque chromosome initial. Si les conditions le permettent, ces cellules peuvent à leur tour se diviser. La multiplication cellulaire contribue ainsi à la croissance ou au renouvellement du tissu."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis la mitose et distingue-la de la cytocinèse.",
        correction: "La mitose est la division du noyau avec répartition des chromosomes dupliqués dans deux noyaux fils. La cytocinèse correspond à la séparation du cytoplasme, conduisant généralement à deux cellules filles."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À quel moment du cycle cellulaire l’ADN est-il répliqué ? Cette réplication double-t-elle le nombre de chromosomes ?",
        correction: "L’ADN est répliqué pendant la phase S de l’interphase. Non : le nombre de chromosomes reste le même. Chaque chromosome possède ensuite deux chromatides sœurs et la quantité d’ADN a doublé."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Range dans l’ordre : télophase, métaphase, prophase, anaphase.",
        correction: "L’ordre est : prophase, métaphase, anaphase, télophase."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une observation montre des chromosomes alignés au centre d’une cellule. Quelle phase est la plus probable ? Justifie.",
        correction: "Il s’agit probablement de la métaphase, car les chromosomes sont alignés dans la région équatoriale de la cellule."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que deviennent les chromatides sœurs à l’anaphase ?",
        correction: "Elles se séparent et migrent vers des pôles opposés. Dès leur séparation, chacune est considérée comme un chromosome indépendant à une chromatide."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Cite une différence habituelle entre la cytocinèse animale et la cytocinèse végétale.",
        correction: "Dans une cellule animale, la séparation se fait généralement par étranglement. Dans une cellule végétale, une plaque cellulaire se forme entre les deux noyaux et participe à la formation d’une nouvelle paroi."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule possède 2n = 8 chromosomes en G1. Combien possède-t-elle de chromosomes et de chromatides après la réplication ?",
        correction: "Après la réplication, elle possède toujours 8 chromosomes, mais chacun a deux chromatides : elle possède donc 16 chromatides. La quantité d’ADN a doublé."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour une cellule à 2n = 8, indique le nombre de chromosomes dans toute la cellule pendant l’anaphase, puis dans chaque cellule fille après cytocinèse.",
        correction: "En anaphase, les 16 chromatides sœurs séparées sont chacune un chromosome : il y a donc 16 chromosomes dans toute la cellule, dont 8 se dirigent vers chaque pôle. Après cytocinèse, chaque cellule fille possède 8 chromosomes."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "La quantité d’ADN d’une cellule en G1 est Q. Quelle est-elle après la phase S ? Quelle est-elle dans toute la cellule en anaphase, puis dans chaque cellule fille après cytocinèse ?",
        correction: "Après la phase S, elle est de 2Q. En anaphase, elle reste de 2Q dans toute la cellule. Après cytocinèse, chaque cellule fille reçoit normalement une quantité Q."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule à 2n = 4 est observée en métaphase. Indique le nombre de chromosomes, le nombre de chromatides et leur position générale.",
        correction: "La cellule possède 4 chromosomes à deux chromatides, soit 8 chromatides. Les chromosomes sont alignés dans la région équatoriale de la cellule."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un élève affirme : « Après la réplication, une cellule à 6 chromosomes en possède 12. » Explique son erreur.",
        correction: "La réplication double le nombre de chromatides, mais pas encore celui des chromosomes : la cellule possède 6 chromosomes à deux chromatides, soit 12 chromatides. Les chromatides ne sont comptées comme chromosomes indépendants qu’après leur séparation à l’anaphase."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Explique pourquoi la mitose est généralement qualifiée de reproduction conforme.",
        correction: "L’ADN est d’abord répliqué. Puis les chromatides sœurs se séparent et sont réparties dans les deux noyaux fils. Chaque cellule fille reçoit normalement le même nombre de chromosomes et la même information génétique que la cellule initiale. Des mutations ou des erreurs de séparation peuvent toutefois survenir."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une cellule possède 2n = 10 chromosomes et une quantité d’ADN Q en G1. Complète pour les moments suivants : après S ; anaphase dans toute la cellule ; après cytocinèse dans chaque cellule fille. Donne à chaque fois les nombres de chromosomes et de chromatides ainsi que la quantité d’ADN.",
        correction: "Après S : 10 chromosomes, 20 chromatides, quantité 2Q.\nAnaphase dans toute la cellule : 20 chromosomes à une chromatide, soit 20 chromatides, quantité totale 2Q. Dix chromosomes migrent vers chaque pôle.\nAprès cytocinèse dans chaque cellule fille : 10 chromosomes, 10 chromatides, quantité Q."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : dans une racine, une cellule possède 6 chromosomes en G1. On observe ensuite trois états : A, chromosomes dupliqués alignés au centre ; B, deux groupes de chromosomes séparés migrant vers les pôles ; C, deux noyaux fils reformés.\n1. Nomme les phases A, B et C.\n2. Combien de chromosomes et de chromatides y a-t-il dans toute la cellule en A ? Combien de chromosomes y a-t-il dans toute la cellule en B ?\n3. Combien de chromosomes chaque noyau possède-t-il en C ?\n4. Explique en quelques phrases comment l’information génétique est normalement conservée.",
        correction: "1. A : métaphase ; B : anaphase ; C : télophase.\n2. En A, il y a 6 chromosomes à deux chromatides, soit 12 chromatides. En B, les chromatides séparées sont devenues des chromosomes : il y a 12 chromosomes dans toute la cellule, dont 6 migrent vers chaque pôle.\n3. Chaque noyau fils possède normalement 6 chromosomes à une chromatide.\n4. Avant la mitose, l’ADN a été répliqué. Les chromatides sœurs de chaque chromosome se séparent ensuite vers des pôles opposés. Chaque noyau reçoit normalement une copie de chaque chromosome initial ; l’information génétique est ainsi conservée, sauf erreur ou mutation."
      }
    ]
  }
]);
