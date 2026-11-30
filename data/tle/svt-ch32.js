enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch32",
    titre: "Chapitre 32 : Eaux souterraines et aquifères",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch32-l1",
        titre: "Leçon 1 : L'eau dans le sous-sol",

        blocs: [
          {
            type: "introduction",
            titre: "Une ressource parfois invisible",
            texte: "Une partie de l'eau présente à la surface peut pénétrer dans le sol et rejoindre le sous-sol. L'eau souterraine constitue une ressource importante pour les populations, l'agriculture et les écosystèmes, mais sa quantité et sa qualité varient selon les lieux et les saisons."
          },
          {
            type: "definition",
            titre: "Infiltration et ruissellement",
            texte: "L'infiltration est l'entrée de l'eau dans le sol depuis la surface. Le ruissellement est l'écoulement de l'eau à la surface du terrain. La proportion de pluie qui s'infiltre dépend notamment du sol, de la végétation, de la pente et de l'intensité des précipitations."
          },
          {
            type: "texte",
            titre: "Zone non saturée et zone saturée",
            texte: "Dans la zone non saturée, les espaces disponibles contiennent à la fois de l'eau et de l'air. Plus bas, dans la zone saturée, ces espaces sont remplis d'eau.\n\nL'eau peut occuper les pores entre les grains ou les fractures d'une roche. Elle ne forme pas nécessairement une rivière souterraine : ce modèle ne représente qu'une partie des situations possibles."
          },
          {
            type: "definition",
            titre: "Nappe et aquifère",
            texte: "Une nappe est une masse d'eau souterraine occupant une zone saturée. Un aquifère est une formation géologique suffisamment perméable pour permettre le stockage et la circulation d'eau en quantité exploitable dans des conditions données."
          },
          {
            type: "schema",
            titre: "Infiltration et nappe souterraine",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 380' role='img' aria-label='Infiltration de pluie vers une nappe située dans une formation perméable'><rect width='760' height='380' fill='#fffdf8'/><text x='110' y='35' font-size='17'>Pluie</text><path d='M100 45 V85 M140 45 V85 M180 45 V85' stroke='#2784b8' stroke-width='3'/><path d='M100 85 l-6 -12 h12 Z M140 85 l-6 -12 h12 Z M180 85 l-6 -12 h12 Z' fill='#2784b8'/><rect x='40' y='100' width='680' height='90' fill='#f3d29c' stroke='#956632'/><text x='520' y='150' text-anchor='middle' font-size='17'>Zone non saturée</text><rect x='40' y='190' width='680' height='100' fill='#cce5f3' stroke='#22577a'/><text x='520' y='245' text-anchor='middle' font-size='17'>Zone saturée : nappe</text><rect x='40' y='290' width='680' height='45' fill='#c9c3bb' stroke='#666'/><text x='380' y='318' text-anchor='middle' font-size='16'>Couche peu perméable</text><path d='M150 110 V225' stroke='#2784b8' stroke-width='4'/><path d='M150 225 l-7 -14 h14 Z' fill='#2784b8'/><text x='175' y='175' font-size='16'>Infiltration puis</text><text x='175' y='197' font-size='16'>circulation vers la nappe</text><path d='M40 190 H720' stroke='#22577a' stroke-width='3' stroke-dasharray='8 5'/></svg>",
            legende: "Modèle simplifié d'une nappe libre : l'eau occupe les espaces de la formation perméable. La limite supérieure de la zone saturée est représentée en pointillés."
          },
          {
            type: "remarque",
            titre: "Toutes les pluies ne rechargent pas la nappe",
            texte: "Une partie de l'eau ruisselle, s'évapore ou est utilisée par la végétation. Seule une partie peut atteindre la zone saturée et contribuer à la recharge de la nappe."
          }
        ]
      },

      {
        id: "tle-svt-ch32-l2",
        titre: "Leçon 2 : Porosité, perméabilité et types de nappes",

        blocs: [
          {
            type: "definition",
            titre: "Porosité",
            texte: "La porosité est la proportion du volume total d'un matériau occupée par des vides, ou pores. Ces espaces peuvent contenir de l'air, de l'eau ou d'autres fluides."
          },
          {
            type: "definition",
            titre: "Perméabilité",
            texte: "La perméabilité est l'aptitude d'un matériau à laisser circuler un fluide à travers ses pores ou ses fractures. Elle dépend notamment de la connexion et de la taille des espaces disponibles."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre",
            texte: "Un matériau peut être poreux mais peu perméable si ses pores sont très petits ou mal reliés. La présence de nombreux vides ne garantit donc pas une circulation facile de l'eau."
          },
          {
            type: "tableau",
            titre: "Exemples simplifiés",
            entetes: ["Formation", "Comportement possible"],
            lignes: [
              ["Sable ou gravier", "Les espaces entre les grains peuvent permettre une circulation d'eau importante."],
              ["Argile", "Elle peut contenir de l'eau mais laisse généralement circuler l'eau lentement."],
              ["Roche fracturée", "L'eau peut circuler dans les fractures si elles sont suffisamment ouvertes et reliées."],
              ["Roche compacte peu fracturée", "La circulation peut être faible si les espaces reliés sont rares."]
            ]
          },
          {
            type: "definition",
            titre: "Nappe libre et nappe captive",
            texte: "Une nappe libre possède une surface supérieure libre, au contact de la zone non saturée. Une nappe captive est contenue dans un aquifère recouvert par une formation peu perméable ; son eau est sous pression dans les conditions considérées."
          },
          {
            type: "schema",
            titre: "Nappe captive et niveau dans un forage",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 380' role='img' aria-label='Aquifère captif entre formations peu perméables et eau remontant dans un forage'><rect width='760' height='380' fill='#fffdf8'/><rect x='40' y='90' width='680' height='90' fill='#d4ccc3' stroke='#666'/><text x='380' y='140' text-anchor='middle' font-size='17'>Formation supérieure peu perméable</text><rect x='40' y='180' width='680' height='90' fill='#cce5f3' stroke='#22577a'/><text x='300' y='230' text-anchor='middle' font-size='17'>Aquifère captif saturé</text><rect x='40' y='270' width='680' height='55' fill='#d4ccc3' stroke='#666'/><text x='380' y='303' text-anchor='middle' font-size='16'>Formation inférieure peu perméable</text><rect x='555' y='40' width='35' height='185' fill='#fff' stroke='#333' stroke-width='3'/><rect x='558' y='125' width='29' height='100' fill='#80c9ee'/><path d='M485 125 H650' stroke='#22577a' stroke-width='2' stroke-dasharray='7 5'/><text x='635' y='115' text-anchor='middle' font-size='14'>Niveau de l'eau</text><text x='640' y='155' text-anchor='middle' font-size='14'>dans le forage</text></svg>",
            legende: "Dans cet exemple, la pression fait remonter l'eau dans le forage au-dessus du toit de l'aquifère. Elle ne remonte pas nécessairement jusqu'à la surface du sol."
          },
          {
            type: "texte",
            titre: "Source et forage",
            texte: "Une source apparaît là où de l'eau souterraine émerge naturellement. Un puits ou un forage permet d'accéder à l'eau en profondeur. Leur débit dépend du contexte géologique et hydrologique ; il peut varier dans le temps."
          }
        ]
      },

      {
        id: "tle-svt-ch32-l3",
        titre: "Leçon 3 : Circulation et recharge",

        blocs: [
          {
            type: "texte",
            titre: "Le mouvement de l'eau souterraine",
            texte: "L'eau souterraine circule généralement des zones où la charge hydraulique est plus élevée vers celles où elle est plus faible. La charge hydraulique tient compte notamment de l'altitude et de la pression de l'eau.\n\nDans une nappe libre, la forme de la surface de la nappe aide souvent à comprendre le sens général de l'écoulement. Celui-ci dépend aussi des propriétés et de la géométrie des formations."
          },
          {
            type: "definition",
            titre: "Recharge et sortie",
            texte: "La recharge correspond à l'apport d'eau qui rejoint la nappe. L'eau peut en sortir naturellement, par exemple vers une source ou un cours d'eau, ou être prélevée par pompage."
          },
          {
            type: "schema",
            titre: "Un bilan simplifié",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 300' role='img' aria-label='Recharge d'une nappe, stockage et sorties naturelles ou par pompage'><rect width='760' height='300' fill='#fffdf8'/><rect x='260' y='110' width='240' height='80' rx='10' fill='#cce5f3' stroke='#22577a' stroke-width='3'/><text x='380' y='145' text-anchor='middle' font-size='18'>Nappe</text><text x='380' y='169' text-anchor='middle' font-size='15'>eau stockée</text><rect x='35' y='110' width='160' height='80' rx='8' fill='#e9f8e8' stroke='#3a7d44'/><text x='115' y='145' text-anchor='middle' font-size='17'>Recharge</text><text x='115' y='168' text-anchor='middle' font-size='14'>apport d'eau</text><rect x='565' y='35' width='160' height='75' rx='8' fill='#fff3d6' stroke='#a86a00'/><text x='645' y='65' text-anchor='middle' font-size='16'>Sorties naturelles</text><text x='645' y='88' text-anchor='middle' font-size='14'>source, rivière...</text><rect x='565' y='190' width='160' height='75' rx='8' fill='#f8f0ff' stroke='#75518d'/><text x='645' y='220' text-anchor='middle' font-size='16'>Pompage</text><text x='645' y='243' text-anchor='middle' font-size='14'>prélèvements</text><path d='M195 150 H260 M500 130 L565 75 M500 170 L565 225' fill='none' stroke='#333' stroke-width='3'/><path d='M260 150 l-12 -6 v12 Z M565 75 l-13 3 l8 9 Z M565 225 l-5 -12 l-8 9 Z' fill='#333'/></svg>",
            legende: "Dans un bilan simplifié, les apports et les sorties influencent la quantité d'eau stockée. Tous les flux doivent être considérés sur la même période."
          },
          {
            type: "exemple",
            titre: "Un bilan sur une année",
            texte: "Dans un modèle fictif, une nappe reçoit 100 000 m³ pendant une année. Ses sorties naturelles sont de 40 000 m³ et les prélèvements de 70 000 m³ sur la même période.\nVariation du stock = 100 000 − 40 000 − 70 000 = − 10 000 m³.\n\nDans ce modèle, le stock diminue de 10 000 m³ pendant l'année."
          },
          {
            type: "remarque",
            titre: "Une nappe n'est pas un réservoir isolé",
            texte: "Les nappes peuvent être en relation avec les rivières, les zones humides et d'autres formations. Un pompage peut modifier ces échanges. La réponse dépend du terrain et peut ne pas être immédiate."
          }
        ]
      },

      {
        id: "tle-svt-ch32-l4",
        titre: "Leçon 4 : Qualité de l'eau et protection",

        blocs: [
          {
            type: "introduction",
            titre: "Une eau souterraine n'est pas automatiquement potable",
            texte: "L'eau souterraine peut contenir des microorganismes, des substances dissoutes naturellement présentes ou des polluants liés aux activités humaines. Sa qualité doit être vérifiée avant son utilisation comme eau de boisson."
          },
          {
            type: "tableau",
            titre: "Exemples de sources de contamination",
            entetes: ["Source possible", "Précaution générale"],
            lignes: [
              ["Eaux usées ou installations sanitaires défectueuses", "Protéger les points d'eau et améliorer l'assainissement."],
              ["Produits agricoles", "Limiter les apports et suivre leur usage selon les recommandations adaptées."],
              ["Déchets ou rejets industriels et miniers", "Contrôler le stockage, les rejets et la qualité de l'eau."],
              ["Substances naturellement présentes dans les roches", "Analyser l'eau et choisir une solution de traitement ou une autre source si nécessaire."]
            ]
          },
          {
            type: "texte",
            titre: "Protéger et surveiller",
            texte: "La protection d'une nappe peut associer prévention des contaminations, aménagement des points de captage et surveillance des niveaux et de la qualité de l'eau. Les mesures doivent tenir compte du terrain et des usages locaux."
          },
          {
            type: "remarque",
            titre: "Ébullition et polluants",
            texte: "Faire bouillir l'eau peut éliminer ou inactiver de nombreux microorganismes, mais ne supprime pas nécessairement les polluants chimiques. Il faut utiliser une méthode adaptée au contaminant et suivre les recommandations sanitaires locales."
          },
          {
            type: "methode",
            titre: "Étudier un problème d'eau souterraine",
            texte: "1. Identifier les formations perméables et peu perméables.\n2. Déterminer le type de nappe si les données le permettent.\n3. Repérer les zones possibles de recharge et de sortie.\n4. Examiner les prélèvements, les variations de niveau et la qualité de l'eau.\n5. Proposer des mesures adaptées en précisant les données manquantes."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis l'infiltration.",
        correction: "L'infiltration est l'entrée de l'eau dans le sol depuis la surface."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu'est-ce qu'un aquifère ?",
        correction: "Un aquifère est une formation géologique suffisamment perméable pour permettre le stockage et la circulation d'eau en quantité exploitable dans des conditions données."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans une zone saturée, que contiennent les espaces disponibles ?",
        correction: "Dans la zone saturée, les espaces disponibles sont remplis d'eau."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définis la porosité.",
        correction: "La porosité est la proportion du volume total d'un matériau occupée par des vides ou pores."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définis la perméabilité.",
        correction: "La perméabilité est l'aptitude d'un matériau à laisser circuler un fluide dans ses pores ou ses fractures."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une eau souterraine est-elle toujours potable ?",
        correction: "Non. Elle peut contenir des microorganismes ou des substances chimiques. Sa qualité doit être vérifiée avant son utilisation comme eau de boisson."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Explique pourquoi un matériau poreux n'est pas forcément très perméable.",
        correction: "Un matériau peut posséder de nombreux pores mais laisser l'eau circuler lentement si ces pores sont très petits ou mal reliés. Porosité et perméabilité sont donc deux propriétés distinctes."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Distingue une nappe libre d'une nappe captive.",
        correction: "Une nappe libre possède une surface supérieure au contact de la zone non saturée. Une nappe captive se trouve dans un aquifère recouvert par une formation peu perméable ; l'eau y est sous pression dans les conditions considérées."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi toute la pluie tombée sur un terrain ne rejoint-elle pas nécessairement la nappe ?",
        correction: "Une partie de l'eau peut ruisseler, s'évaporer ou être utilisée par la végétation. Seule une partie peut s'infiltrer et atteindre la zone saturée."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une nappe reçoit 50 000 m³ pendant un mois et perd 35 000 m³ par sorties naturelles et pompages réunis. Calcule la variation de son stock dans ce modèle.",
        correction: "Variation du stock = 50 000 − 35 000 = + 15 000 m³. Dans ce modèle, le stock augmente de 15 000 m³ pendant le mois."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Faire bouillir une eau contaminée élimine-t-il nécessairement tous les polluants chimiques ?",
        correction: "Non. L'ébullition peut inactiver de nombreux microorganismes, mais elle ne supprime pas nécessairement les polluants chimiques. Une méthode adaptée au contaminant est nécessaire."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans un forage atteignant une nappe captive, l'eau remonte au-dessus du toit de l'aquifère sans atteindre la surface. Propose une explication.",
        correction: "L'eau de la nappe captive est sous pression. Dans le forage, elle remonte jusqu'à un niveau correspondant aux conditions de pression. Dans cet exemple, ce niveau se trouve au-dessus du toit de l'aquifère mais sous la surface du sol."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans un modèle annuel, la recharge est de 90 000 m³, les sorties naturelles de 30 000 m³ et les pompages de 75 000 m³. Calcule la variation du stock.",
        correction: "Variation = 90 000 − 30 000 − 75 000 = − 15 000 m³. Le stock diminue donc de 15 000 m³ sur l'année dans ce modèle."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un village utilise une nappe située dans des sables perméables. Des déchets sont déposés près du point de captage et les pompages augmentent. Explique deux risques possibles et propose deux actions de suivi ou de protection.",
        correction: "Premier risque : des substances provenant des déchets peuvent s'infiltrer et dégrader la qualité de l'eau. Deuxième risque : si les sorties dépassent durablement la recharge, le stock de la nappe peut diminuer et les niveaux d'eau baisser.\n\nOn peut éloigner et gérer correctement les déchets afin de protéger le captage, puis surveiller régulièrement la qualité de l'eau et le niveau de la nappe. Les mesures doivent être adaptées au terrain et aux usages."
      }
    ]
  }
]);
