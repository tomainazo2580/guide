enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch28",
    titre: "Chapitre 28 : Lire une carte géologique et réaliser une coupe",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch28-l1",
        titre: "Leçon 1 : Découvrir la carte géologique",

        blocs: [
          {
            type: "introduction",
            titre: "Du paysage aux roches",
            texte: "La carte topographique représente notamment le relief. La carte géologique indique, sur un fond topographique, la répartition des formations géologiques observées ou interprétées à la surface du terrain."
          },
          {
            type: "definition",
            titre: "Affleurement et formation géologique",
            texte: "Un affleurement est un endroit où une roche ou une formation géologique est visible à la surface. Une formation géologique est un ensemble de terrains distingué et nommé selon des caractéristiques définies par les géologues."
          },
          {
            type: "texte",
            titre: "Ce que montre la carte",
            texte: "Les couleurs et les figurés délimitent les zones attribuées aux différentes formations. Les contacts, failles et autres structures peuvent être représentés par des lignes ou des symboles.\n\nUne zone coloriée ne signifie pas que la roche est visible à chaque endroit : la carte résulte d'observations et d'interprétations, même là où la végétation ou le sol masquent la roche."
          },
          {
            type: "methode",
            titre: "Commencer la lecture",
            texte: "1. Lire le titre, l'échelle et l'orientation.\n2. Repérer les courbes de niveau et les cours d'eau.\n3. Lire la légende : formations, couleurs, âges et symboles.\n4. Repérer les limites entre formations et les éventuelles failles.\n5. Chercher les indices d'orientation des couches avant d'interpréter la structure."
          },
          {
            type: "schema",
            titre: "Exemple simplifié de carte géologique",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 330' role='img' aria-label='Carte simplifiée montrant trois formations et une ligne de coupe'><rect width='700' height='330' fill='#fffdf8'/><rect x='35' y='35' width='180' height='230' fill='#f3d29c'/><rect x='215' y='35' width='170' height='230' fill='#d9eab8'/><rect x='385' y='35' width='180' height='230' fill='#cce5f3'/><rect x='35' y='35' width='530' height='230' fill='none' stroke='#333' stroke-width='2'/><path d='M215 35 V265 M385 35 V265' stroke='#333' stroke-width='2'/><path d='M55 150 H545' stroke='#a43c3c' stroke-width='3' stroke-dasharray='8 5'/><text x='45' y='145' font-size='17'>A</text><text x='547' y='145' font-size='17'>B</text><text x='125' y='105' text-anchor='middle' font-size='21'>F1</text><text x='300' y='105' text-anchor='middle' font-size='21'>F2</text><text x='475' y='105' text-anchor='middle' font-size='21'>F3</text><path d='M620 100 V45' stroke='#333' stroke-width='3'/><path d='M620 40 l-7 14 h14 Z' fill='#333'/><text x='620' y='28' text-anchor='middle' font-size='17'>N</text><text x='300' y='300' text-anchor='middle' font-size='15'>A–B : ligne choisie pour une coupe</text></svg>",
            legende: "Les couleurs représentent ici trois formations fictives. Les limites visibles sur la carte ne suffisent pas, à elles seules, à déterminer la disposition des couches en profondeur."
          },
          {
            type: "remarque",
            titre: "Lire la légende de la carte utilisée",
            texte: "Les couleurs et les notations ne sont pas universelles. L'ordre des formations dans une légende peut donner des indications d'âge, mais il faut vérifier les conventions employées sur le document."
          }
        ]
      },

      {
        id: "tle-svt-ch28-l2",
        titre: "Leçon 2 : Contacts, âges et disposition des couches",

        blocs: [
          {
            type: "definition",
            titre: "Contact géologique",
            texte: "Un contact géologique est une limite entre deux formations. Sur une carte, sa trace correspond à l'intersection de cette limite avec la surface du terrain. Un contact peut notamment être stratigraphique ou lié à une faille."
          },
          {
            type: "definition",
            titre: "Couche et stratification",
            texte: "Une couche sédimentaire est un ensemble de sédiments ou de roches sédimentaires délimité par des surfaces de stratification. Une succession de couches peut conserver des informations sur l'histoire des dépôts et leurs déformations."
          },
          {
            type: "texte",
            titre: "Âge relatif et superposition",
            texte: "Dans une série sédimentaire non renversée, une couche déposée au-dessus d'une autre est généralement plus récente qu'elle : c'est le principe de superposition.\n\nCette règle doit être appliquée avec prudence si les couches ont été fortement déformées, renversées ou si les relations observées sont plus complexes. Une carte seule ne suffit pas toujours à établir l'ordre des âges."
          },
          {
            type: "definition",
            titre: "Direction et pendage",
            texte: "La direction d'une couche est la direction d'une ligne horizontale située dans le plan de cette couche. Le pendage indique l'inclinaison maximale de ce plan par rapport à l'horizontale : il possède un sens et un angle."
          },
          {
            type: "schema",
            titre: "Représenter un pendage",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 290' role='img' aria-label='Symbole simplifié de direction et de pendage sur une carte'><rect width='700' height='290' fill='#fffdf8'/><text x='350' y='40' text-anchor='middle' font-size='19'>Vue de dessus : symbole simplifié</text><path d='M180 125 H470' stroke='#333' stroke-width='5'/><path d='M325 125 V185' stroke='#333' stroke-width='5'/><text x='325' y='105' text-anchor='middle' font-size='17'>Direction de la couche</text><text x='345' y='180' font-size='17'>30°</text><path d='M325 190 V230' stroke='#a43c3c' stroke-width='3'/><path d='M325 230 l-7 -13 h14 Z' fill='#a43c3c'/><text x='345' y='226' font-size='16'>Sens du pendage</text></svg>",
            legende: "Le grand trait indique la direction de la couche ; le petit trait indique le côté vers lequel elle plonge. Ici, l'angle indiqué est 30°. Vérifier les conventions de la légende."
          },
          {
            type: "texte",
            titre: "Relief et tracé des contacts",
            texte: "Le tracé d'un contact sur la carte dépend à la fois de sa géométrie en profondeur et de la forme du relief. Par exemple, si une limite est horizontale, sa trace suit approximativement une courbe de niveau correspondant à son altitude.\n\nLa forme d'un contact dans une vallée peut aider à l'interprétation, mais elle ne suffit pas toujours à déterminer le pendage sans connaître les altitudes, le relief et les autres indices."
          },
          {
            type: "remarque",
            titre: "Attention à la largeur d'un affleurement",
            texte: "Une bande large sur une carte ne correspond pas nécessairement à une couche épaisse. Sa largeur dépend aussi de l'inclinaison de la couche, du relief et de l'orientation de la bande."
          }
        ]
      },

      {
        id: "tle-svt-ch28-l3",
        titre: "Leçon 3 : Construire une coupe géologique",

        blocs: [
          {
            type: "definition",
            titre: "Coupe géologique",
            texte: "Une coupe géologique est une représentation verticale interprétée du terrain le long d'une ligne choisie sur la carte. Elle montre le profil topographique et une hypothèse sur la disposition des formations en profondeur."
          },
          {
            type: "methode",
            titre: "Étapes de construction",
            texte: "1. Tracer ou repérer la ligne de coupe AB sur la carte.\n2. Construire le profil topographique AB à partir des courbes de niveau et des points cotés.\n3. Sur une bande de papier, relever les positions où AB traverse les contacts et les structures utiles. Reporter ces positions sur le profil.\n4. Nommer les formations présentes à la surface entre les contacts.\n5. Prolonger les limites en profondeur en utilisant les pendages, l'ordre des couches et les autres données disponibles.\n6. Ajouter les couleurs ou figurés, les noms des formations, les échelles, les unités et l'orientation de la coupe."
          },
          {
            type: "texte",
            titre: "De la carte au profil",
            texte: "La bande de papier conserve les distances le long de AB. Lors du report sur le profil, chaque contact doit être placé à la même position horizontale que sur la carte, puis sur la ligne représentant la surface du terrain."
          },
          {
            type: "schema",
            titre: "Reporter les contacts sur la surface",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 380' role='img' aria-label='Report de deux contacts depuis une bande de papier vers un profil topographique'><rect width='760' height='380' fill='#fffdf8'/><text x='380' y='30' text-anchor='middle' font-size='18'>Positions relevées le long de AB</text><rect x='80' y='50' width='600' height='45' fill='#fff3d6' stroke='#333'/><path d='M260 50 V95 M480 50 V95' stroke='#a43c3c' stroke-width='3'/><text x='80' y='120' text-anchor='middle' font-size='16'>A</text><text x='260' y='120' text-anchor='middle' font-size='16'>Contact 1</text><text x='480' y='120' text-anchor='middle' font-size='16'>Contact 2</text><text x='680' y='120' text-anchor='middle' font-size='16'>B</text><path d='M80 320 H680 M80 320 V155' stroke='#333' stroke-width='2'/><path d='M80 285 C160 275 210 235 260 220 C320 200 400 200 480 230 C550 255 620 275 680 285' fill='none' stroke='#3a7d44' stroke-width='4'/><path d='M260 95 V220 M480 95 V230' stroke='#a43c3c' stroke-width='2' stroke-dasharray='6 5'/><circle cx='260' cy='220' r='5' fill='#a43c3c'/><circle cx='480' cy='230' r='5' fill='#a43c3c'/><text x='380' y='355' text-anchor='middle' font-size='15'>Les points rouges sont placés sur le profil, à l'aplomb des contacts.</text></svg>",
            legende: "Les pointillés servent uniquement au report des positions. Ils ne représentent pas les limites des couches en profondeur."
          },
          {
            type: "texte",
            titre: "Tracer en profondeur",
            texte: "Sous le profil, les limites sont dessinées à partir des informations disponibles. Si les couches sont horizontales, leurs limites horizontales restent à altitude constante. Si elles sont inclinées, on tient compte du sens du pendage et de l'orientation de la coupe.\n\nLorsque la ligne de coupe est perpendiculaire à la direction d'une couche, elle montre son pendage maximal. Dans une autre direction, elle montre généralement un pendage apparent plus faible ; une coupe parallèle à la direction montre une limite horizontale dans le modèle d'une couche plane."
          },
          {
            type: "remarque",
            titre: "Échelles et angles",
            texte: "Si les échelles horizontale et verticale sont différentes, l'angle dessiné sur la feuille n'est pas directement l'angle réel du pendage. Il faut tenir compte de l'exagération verticale pour construire ou interpréter la coupe."
          },
          {
            type: "remarque",
            titre: "Une coupe reste une interprétation",
            texte: "La carte renseigne surtout sur la surface. Sans données supplémentaires, plusieurs dispositions en profondeur peuvent être compatibles avec les mêmes observations. Les prolongements incertains doivent être présentés comme des hypothèses."
          }
        ]
      },

      {
        id: "tle-svt-ch28-l4",
        titre: "Leçon 4 : Vérifier et exploiter une coupe",

        blocs: [
          {
            type: "introduction",
            titre: "Un exemple simple",
            texte: "Considérons deux formations sédimentaires horizontales dans une série non renversée : une formation ancienne F1 est recouverte par une formation plus récente F2. Leur contact est à l'altitude de 120 m."
          },
          {
            type: "schema",
            titre: "Coupe de deux formations horizontales",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 740 360' role='img' aria-label='Coupe montrant une couche ancienne sous une couche récente, séparées à 120 mètres'><rect width='740' height='360' fill='#fffdf8'/><path d='M100 120 C200 100 270 90 370 100 C470 110 555 115 650 130 L650 300 L100 300 Z' fill='#d9eab8' stroke='none'/><rect x='100' y='200' width='550' height='100' fill='#f3d29c'/><path d='M100 120 C200 100 270 90 370 100 C470 110 555 115 650 130' fill='none' stroke='#3a7d44' stroke-width='4'/><path d='M100 200 H650' stroke='#333' stroke-width='3'/><path d='M100 300 H650 M100 300 V65' stroke='#333' stroke-width='2'/><text x='75' y='205' text-anchor='end' font-size='15'>120 m</text><text x='375' y='165' text-anchor='middle' font-size='18'>F2 : plus récente</text><text x='375' y='255' text-anchor='middle' font-size='18'>F1 : plus ancienne</text><text x='100' y='325' text-anchor='middle' font-size='17'>A</text><text x='650' y='325' text-anchor='middle' font-size='17'>B</text></svg>",
            legende: "Exemple schématique : le contact horizontal reste à l'altitude de 120 m. Le relief est entièrement au-dessus de ce contact ; seule F2 affleure le long de AB."
          },
          {
            type: "texte",
            titre: "Confronter coupe et carte",
            texte: "Une coupe doit respecter les formations rencontrées en surface et les positions de leurs contacts le long de AB. Elle doit aussi être compatible avec les indications de pendage et les structures fournies.\n\nSi une faille est indiquée, sa représentation et ses effets doivent être construits à partir des données disponibles ; il ne faut pas inventer son mouvement ou son prolongement."
          },
          {
            type: "methode",
            titre: "Contrôle final",
            texte: "Vérifier :\n• le profil et les altitudes ;\n• l'ordre des formations observées le long de AB ;\n• la position des contacts à la surface ;\n• le sens du pendage et l'orientation de la coupe ;\n• les échelles et l'éventuelle exagération verticale ;\n• la légende, les noms et les hypothèses utilisées."
          },
          {
            type: "exemple",
            titre: "Décrire sans inventer",
            texte: "Le long d'une ligne AB, la carte montre successivement les formations F1, F2 et F3. On peut écrire : « De A vers B, on rencontre F1, puis F2, puis F3. »\n\nOn ne peut pas conclure, avec cette seule observation, que F1 est la plus ancienne ou que les trois couches ont un pendage précis. Il faut consulter la légende et les autres indices."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Qu'est-ce qu'un affleurement ?",
        correction: "Un affleurement est un endroit où une roche ou une formation géologique est visible à la surface du terrain."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Cite deux informations à lire dans la légende d'une carte géologique.",
        correction: "La légende permet notamment d'identifier les formations représentées par les couleurs et de comprendre les symboles des structures. Elle peut aussi fournir des indications sur leur âge."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définis un contact géologique.",
        correction: "Un contact géologique est une limite entre deux formations. Sa trace sur la carte correspond à l'intersection de cette limite avec la surface du terrain."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que représente une coupe géologique ?",
        correction: "Elle représente, le long d'une ligne de la carte, le profil du terrain et une interprétation de la disposition des formations en profondeur."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans une série sédimentaire non renversée, une couche F2 repose sur F1. Laquelle est généralement la plus récente ?",
        correction: "F2 est généralement plus récente que F1 : elle s'est déposée au-dessus de F1 selon le principe de superposition."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu'indique le sens du pendage d'une couche ?",
        correction: "Il indique le côté vers lequel le plan de la couche descend selon sa plus forte inclinaison."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une carte montre une bande de formation plus large qu'une autre. Peut-on en conclure qu'elle correspond forcément à une couche plus épaisse ?",
        correction: "Non. La largeur d'une bande dépend aussi du relief, de l'inclinaison de la couche et de son orientation. Elle ne donne donc pas à elle seule l'épaisseur de la couche."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi construit-on d'abord le profil topographique avant de tracer les formations en profondeur ?",
        correction: "Le profil représente la surface du terrain le long de la coupe. Il permet d'y placer les contacts observés sur la carte, puis de construire en dessous une interprétation compatible avec ces points."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une limite entre deux formations est horizontale et située à 150 m d'altitude. À quelle altitude reste cette limite sur une coupe, dans ce modèle ?",
        correction: "Elle reste à 150 m d'altitude tout au long de son prolongement horizontal. La position où elle rencontre la surface dépend du relief."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le long d'une ligne AB, une carte indique successivement F1, F2 et F3. Peut-on déterminer leur ordre d'âge avec cette seule information ?",
        correction: "Non. On connaît seulement leur ordre de rencontre à la surface, de A vers B. Pour déterminer leur ordre d'âge, il faut consulter la légende et d'autres indices, notamment les relations de superposition lorsqu'elles sont applicables."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quelle précaution faut-il prendre si l'échelle verticale d'une coupe est différente de son échelle horizontale ?",
        correction: "Il faut indiquer les deux échelles. L'exagération verticale modifie l'apparence des pentes : l'angle dessiné sur la feuille ne représente pas directement l'angle réel du pendage."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une couche plane inclinée a une direction est-ouest. On réalise une coupe nord-sud. Quel pendage cette coupe montre-t-elle dans ce modèle ?",
        correction: "La coupe nord-sud est perpendiculaire à la direction est-ouest. Elle montre donc le pendage maximal de la couche, à condition de tenir compte des échelles de la coupe. Le sens et l'angle de ce pendage doivent être fournis ou déterminés par d'autres données."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Explique pourquoi plusieurs coupes en profondeur peuvent parfois correspondre aux mêmes observations de surface.",
        correction: "Les observations de la carte concernent principalement la surface. Si les données sur le pendage, les failles ou la profondeur manquent, plusieurs prolongements des limites peuvent respecter les mêmes contacts visibles. Une coupe est donc une interprétation qui doit signaler ses hypothèses et ses incertitudes."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une série sédimentaire non renversée comporte deux formations horizontales, F1 sous F2. Leur contact est à 120 m d'altitude. Le long de AB, le terrain est partout au-dessus de 120 m. Quelle formation affleure dans ce modèle ? Comment tracer le contact en coupe ? Justifie l'ordre des âges.",
        correction: "Dans ce modèle, F2 affleure tout le long de AB : elle se trouve au-dessus du contact situé à 120 m et la surface du terrain reste au-dessus de ce contact.\n\nOn construit d'abord le profil topographique, puis on trace le contact horizontalement à l'altitude de 120 m sous ce profil. F1 est placée sous le contact et F2 au-dessus.\n\nLa série étant sédimentaire et non renversée, le principe de superposition indique que F1 est plus ancienne que F2."
      }
    ]
  }
]);
