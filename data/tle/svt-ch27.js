enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch27",
    titre: "Chapitre 27 : Lire une carte topographique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch27-l1",
        titre: "Leçon 1 : Découvrir la carte topographique",

        blocs: [
          {
            type: "introduction",
            titre: "Représenter un paysage",
            texte: "Une carte topographique représente une partie de la surface terrestre vue de dessus. Elle donne des informations sur le relief et sur des éléments du paysage : cours d'eau, routes, localités ou végétation, selon la carte."
          },
          {
            type: "definition",
            titre: "Altitude",
            texte: "L'altitude est la hauteur d'un point par rapport à un niveau de référence, généralement proche du niveau moyen de la mer. Elle s'exprime souvent en mètres."
          },
          {
            type: "texte",
            titre: "Les informations à rechercher",
            texte: "Avant d'étudier une carte, lire son titre, son échelle, son orientation et sa légende. La légende explique les couleurs et les symboles employés. Il ne faut pas supposer que tous les symboles ont le même sens sur toutes les cartes."
          },
          {
            type: "tableau",
            titre: "Quelques éléments d'une carte",
            entetes: ["Élément", "Utilité"],
            lignes: [
              ["Titre", "Identifier la région ou le sujet représenté."],
              ["Échelle", "Relier une distance sur la carte à une distance horizontale réelle."],
              ["Orientation", "Repérer les directions, notamment le nord."],
              ["Légende", "Comprendre les symboles et les couleurs."],
              ["Courbes de niveau et points cotés", "Étudier l'altitude et la forme du relief."]
            ]
          },
          {
            type: "schema",
            titre: "S'orienter sur une carte",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 520 250' role='img' aria-label='Rose simplifiée des points cardinaux'><rect width='520' height='250' fill='#fffdf8'/><circle cx='260' cy='125' r='75' fill='#e8f4ff' stroke='#22577a' stroke-width='2'/><path d='M260 190 V50 M195 125 H325' stroke='#333' stroke-width='3'/><path d='M260 45 l-9 18 h18 Z' fill='#a43c3c'/><text x='260' y='30' text-anchor='middle' font-size='20'>N</text><text x='260' y='235' text-anchor='middle' font-size='20'>S</text><text x='355' y='132' text-anchor='middle' font-size='20'>E</text><text x='165' y='132' text-anchor='middle' font-size='20'>O</text></svg>",
            legende: "N : nord ; S : sud ; E : est ; O : ouest. Vérifier l'orientation indiquée sur chaque carte."
          },
          {
            type: "remarque",
            titre: "Vue de dessus",
            texte: "Sur une carte, une distance mesurée entre deux points correspond à une distance dans le plan de la carte. Elle ne donne pas directement la longueur réelle d'un trajet sur une pente."
          }
        ]
      },

      {
        id: "tle-svt-ch27-l2",
        titre: "Leçon 2 : Échelle et distances",

        blocs: [
          {
            type: "definition",
            titre: "Échelle numérique",
            texte: "Une échelle 1/n signifie qu'une longueur sur la carte représente n fois cette longueur sur le terrain, dans la même unité. Par exemple, à 1/50 000, 1 cm sur la carte représente 50 000 cm, soit 500 m sur le terrain."
          },
          {
            type: "methode",
            titre: "Calculer une distance réelle",
            texte: "1. Mesurer la distance sur la carte.\n2. Multiplier cette distance par le dénominateur de l'échelle.\n3. Convertir le résultat dans l'unité demandée.\n\nConversions utiles : 100 cm = 1 m ; 1 000 m = 1 km ; donc 100 000 cm = 1 km."
          },
          {
            type: "exemple",
            titre: "Exemple à 1/50 000",
            texte: "Deux points sont séparés de 4 cm sur une carte à 1/50 000.\nDistance réelle horizontale = 4 × 50 000 = 200 000 cm = 2 000 m = 2 km."
          },
          {
            type: "exemple",
            titre: "Passer du terrain à la carte",
            texte: "À 1/25 000, une distance horizontale réelle de 1 km vaut 100 000 cm.\nDistance sur la carte = 100 000 ÷ 25 000 = 4 cm."
          },
          {
            type: "texte",
            titre: "Échelle graphique et trajet sinueux",
            texte: "Une échelle graphique est une barre graduée qui indique directement les distances correspondantes. Pour estimer la longueur d'une route sinueuse, on peut suivre son tracé avec une ficelle ou la décomposer en petits segments, puis utiliser l'échelle.\n\nSi une carte est agrandie ou réduite, son échelle numérique imprimée peut ne plus être valable. Une échelle graphique agrandie ou réduite avec la carte reste utilisable."
          },
          {
            type: "remarque",
            titre: "Distance horizontale et distance en pente",
            texte: "La distance calculée à partir de la carte est une distance horizontale approximative. Sur un terrain incliné, la longueur parcourue sur la pente est généralement supérieure."
          }
        ]
      },

      {
        id: "tle-svt-ch27-l3",
        titre: "Leçon 3 : Les courbes de niveau et le relief",

        blocs: [
          {
            type: "definition",
            titre: "Courbe de niveau",
            texte: "Une courbe de niveau relie sur la carte des points de même altitude. L'équidistance est la différence d'altitude entre deux courbes de niveau consécutives."
          },
          {
            type: "texte",
            titre: "Lire les altitudes",
            texte: "Certaines courbes portent une altitude inscrite. Les courbes maîtresses, souvent plus épaisses, facilitent la lecture. Un point coté indique directement l'altitude d'un point précis.\n\nEntre deux courbes consécutives, on peut encadrer l'altitude d'un point si le relief représenté ne présente pas, à cet endroit, de particularité supplémentaire non figurée. On ne peut pas connaître son altitude exacte sans autre information."
          },
          {
            type: "exemple",
            titre: "Déterminer une équidistance",
            texte: "Sur une carte, des courbes consécutives portent les altitudes 100 m, 120 m et 140 m. L'équidistance est de 20 m.\n\nAttention : si deux courbes cotées ne sont pas consécutives, il faut compter les intervalles entre elles avant de calculer l'équidistance."
          },
          {
            type: "schema",
            titre: "Une colline vue de dessus",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 660 350' role='img' aria-label='Courbes fermées de 100, 120 et 140 mètres autour d'un sommet coté 156 mètres'><rect width='660' height='350' fill='#fffdf8'/><ellipse cx='310' cy='170' rx='250' ry='135' fill='#edf8e8' stroke='#956632' stroke-width='3'/><ellipse cx='310' cy='170' rx='175' ry='90' fill='#f4f9df' stroke='#956632' stroke-width='3'/><ellipse cx='310' cy='170' rx='95' ry='48' fill='#fff3d6' stroke='#956632' stroke-width='3'/><text x='310' y='54' text-anchor='middle' font-size='17'>100 m</text><text x='310' y='100' text-anchor='middle' font-size='17'>120 m</text><text x='310' y='150' text-anchor='middle' font-size='17'>140 m</text><circle cx='310' cy='176' r='4' fill='#333'/><text x='325' y='182' font-size='17'>156 m</text><text x='330' y='330' text-anchor='middle' font-size='15'>Équidistance : 20 m</text></svg>",
            legende: "Dans cet exemple, les altitudes augmentent vers le centre : les courbes entourent une colline dont le sommet coté est à 156 m."
          },
          {
            type: "texte",
            titre: "Forme et espacement des courbes",
            texte: "Des courbes rapprochées indiquent une pente forte ; des courbes espacées indiquent une pente faible, pour une même équidistance et une même échelle.\n\nDes courbes fermées peuvent entourer une colline si les altitudes augmentent vers le centre. Elles peuvent aussi représenter une dépression si les altitudes diminuent vers le centre. Il faut donc lire les altitudes et les éventuels signes de la légende."
          },
          {
            type: "schema",
            titre: "Espacement des courbes et pente",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='Comparaison de courbes espacées et rapprochées'><rect width='760' height='250' fill='#fffdf8'/><text x='190' y='35' text-anchor='middle' font-size='18'>Courbes espacées</text><text x='570' y='35' text-anchor='middle' font-size='18'>Courbes rapprochées</text><path d='M60 70 V195 M150 70 V195 M240 70 V195 M330 70 V195' stroke='#956632' stroke-width='3'/><path d='M525 70 V195 M555 70 V195 M585 70 V195 M615 70 V195' stroke='#956632' stroke-width='3'/><text x='190' y='225' text-anchor='middle' font-size='17'>Pente faible</text><text x='570' y='225' text-anchor='middle' font-size='17'>Pente forte</text></svg>",
            legende: "Comparaison valable ici pour la même échelle et la même équidistance."
          },
          {
            type: "texte",
            titre: "Vallées et cours d'eau",
            texte: "Lorsqu'elles traversent une vallée, les courbes de niveau forment souvent des V dont la pointe est dirigée vers l'amont, c'est-à-dire vers les altitudes les plus élevées. L'eau s'écoule normalement de l'amont vers l'aval, donc vers les altitudes plus basses."
          },
          {
            type: "schema",
            titre: "Courbes de niveau dans une vallée",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360' role='img' aria-label='Courbes en V pointant vers l'amont et cours d'eau vers l'aval'><rect width='640' height='360' fill='#fffdf8'/><path d='M70 95 L320 55 L570 95 M70 175 L320 135 L570 175 M70 255 L320 215 L570 255' fill='none' stroke='#956632' stroke-width='3'/><text x='80' y='82' font-size='16'>140 m</text><text x='80' y='162' font-size='16'>120 m</text><text x='80' y='242' font-size='16'>100 m</text><path d='M320 30 V305' stroke='#2784b8' stroke-width='4'/><path d='M320 305 l-8 -15 h16 Z' fill='#2784b8'/><text x='350' y='45' font-size='16'>Amont</text><text x='350' y='300' font-size='16'>Aval : écoulement</text></svg>",
            legende: "Dans cet exemple, les pointes des V sont dirigées vers l'amont. Le cours d'eau s'écoule vers les altitudes plus basses."
          }
        ]
      },

      {
        id: "tle-svt-ch27-l4",
        titre: "Leçon 4 : Pente et profil topographique",

        blocs: [
          {
            type: "definition",
            titre: "Pente moyenne",
            texte: "La pente moyenne entre deux points se calcule à partir de la différence d'altitude et de la distance horizontale :\nPente en % = (différence d'altitude ÷ distance horizontale) × 100.\n\nLes deux distances doivent être exprimées dans la même unité."
          },
          {
            type: "exemple",
            titre: "Calculer une pente",
            texte: "Entre deux points, l'altitude passe de 100 m à 160 m sur une distance horizontale de 300 m.\nDifférence d'altitude = 160 − 100 = 60 m.\nPente moyenne = (60 ÷ 300) × 100 = 20 %.\n\nCela correspond ici à une montée moyenne de 20 m pour 100 m de distance horizontale."
          },
          {
            type: "remarque",
            titre: "Pourcentage et angle",
            texte: "Une pente de 20 % ne signifie pas un angle de 20°. Le pourcentage est le rapport entre la différence d'altitude et la distance horizontale, multiplié par 100."
          },
          {
            type: "definition",
            titre: "Profil topographique",
            texte: "Un profil topographique est une représentation du relief le long d'une ligne choisie sur la carte. L'axe horizontal représente la distance le long de cette ligne et l'axe vertical représente l'altitude."
          },
          {
            type: "methode",
            titre: "Construire un profil entre A et B",
            texte: "1. Tracer la ligne AB sur la carte.\n2. Poser une bande de papier le long de AB et marquer A, B et chaque intersection avec une courbe de niveau ; noter les altitudes correspondantes.\n3. Reporter ces positions sur l'axe horizontal du graphique.\n4. Choisir et indiquer une échelle verticale adaptée aux altitudes.\n5. Placer chaque point à son altitude, puis les relier par une courbe régulière compatible avec les données.\n6. Ajouter les noms A et B, les unités et les échelles."
          },
          {
            type: "schema",
            titre: "Exemple de profil topographique",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 350' role='img' aria-label='Profil d'une colline entre A et B avec altitudes de 100 à 160 mètres'><rect width='700' height='350' fill='#fffdf8'/><path d='M90 280 H650 M90 280 V40' stroke='#333' stroke-width='3'/><text x='32' y='158' text-anchor='middle' font-size='15' transform='rotate(-90 32 158)'>Altitude (m)</text><text x='370' y='330' text-anchor='middle' font-size='15'>Distance horizontale le long de AB</text><path d='M85 260 H95 M85 200 H95 M85 140 H95 M85 80 H95' stroke='#333' stroke-width='2'/><text x='75' y='265' text-anchor='end' font-size='14'>100</text><text x='75' y='205' text-anchor='end' font-size='14'>120</text><text x='75' y='145' text-anchor='end' font-size='14'>140</text><text x='75' y='85' text-anchor='end' font-size='14'>160</text><path d='M110 260 C175 245 220 180 285 140 C325 115 365 92 390 92 C430 92 465 135 510 175 C560 220 600 245 630 260' fill='none' stroke='#3a7d44' stroke-width='4'/><text x='110' y='305' text-anchor='middle' font-size='17'>A</text><text x='630' y='305' text-anchor='middle' font-size='17'>B</text><text x='390' y='65' text-anchor='middle' font-size='14'>Sommet inférieur à 160 m</text></svg>",
            legende: "Exemple qualitatif : le terrain monte depuis A, atteint un sommet puis descend vers B. Les échelles verticale et horizontale doivent être précisées sur un profil réalisé à partir d'une carte."
          },
          {
            type: "remarque",
            titre: "Exagération verticale",
            texte: "On choisit parfois une échelle verticale différente de l'échelle horizontale pour mieux voir le relief. Si la verticale est exagérée, les pentes dessinées paraissent plus fortes que dans la réalité. Il faut indiquer les deux échelles."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Qu'est-ce qu'une courbe de niveau ?",
        correction: "C'est une ligne qui relie sur la carte des points de même altitude."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définis l'équidistance entre courbes de niveau.",
        correction: "C'est la différence d'altitude entre deux courbes de niveau consécutives."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Des courbes consécutives sont cotées 200 m, 250 m et 300 m. Quelle est l'équidistance ?",
        correction: "L'écart entre deux courbes consécutives est de 250 − 200 = 50 m. L'équidistance est donc de 50 m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À même échelle et même équidistance, que révèle un rapprochement des courbes de niveau ?",
        correction: "Il indique une pente plus forte : l'altitude change sur une distance horizontale plus courte."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans une vallée, vers où pointe généralement le V formé par une courbe de niveau ?",
        correction: "La pointe du V est généralement dirigée vers l'amont, du côté des altitudes les plus élevées."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À l'échelle 1/100 000, quelle distance horizontale réelle représente 1 cm sur la carte ?",
        correction: "1 cm représente 100 000 cm sur le terrain, soit 1 000 m ou 1 km."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Sur une carte à 1/50 000, deux points sont distants de 6 cm. Calcule leur distance horizontale réelle.",
        correction: "Distance réelle = 6 × 50 000 = 300 000 cm = 3 000 m = 3 km."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une distance horizontale réelle est de 2 km. Quelle longueur lui correspond sur une carte à 1/25 000 ?",
        correction: "2 km = 200 000 cm. Longueur sur la carte = 200 000 ÷ 25 000 = 8 cm."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux courbes cotées 100 m et 180 m sont séparées par quatre intervalles égaux. Quelle est l'équidistance ?",
        correction: "La différence d'altitude est de 180 − 100 = 80 m. Elle correspond à quatre intervalles : 80 ÷ 4 = 20 m. L'équidistance est de 20 m."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans une zone sans sommet ni dépression intermédiaire représentés, un point se trouve entre deux courbes consécutives de 300 m et 320 m. Que peut-on dire de son altitude ?",
        correction: "Son altitude est comprise entre 300 m et 320 m. Sans information supplémentaire, on ne peut pas déterminer sa valeur exacte."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux courbes fermées portent les altitudes 200 m à l'extérieur et 220 m à l'intérieur. Que suggèrent-elles ?",
        correction: "L'altitude augmente vers le centre : ces courbes suggèrent une élévation, par exemple une colline. Pour connaître précisément le sommet, il faut des informations supplémentaires, comme un point coté."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Deux points sont aux altitudes 240 m et 330 m. Leur distance horizontale est de 600 m. Calcule la pente moyenne en pourcentage.",
        correction: "Différence d'altitude = 330 − 240 = 90 m. Pente moyenne = (90 ÷ 600) × 100 = 15 %. Dans le sens allant de 240 m à 330 m, c'est une montée moyenne de 15 %."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Explique comment construire un profil topographique le long d'une ligne AB.",
        correction: "On place une bande de papier le long de AB et on y marque les intersections avec les courbes de niveau en notant leurs altitudes. On reporte ces positions sur l'axe horizontal d'un graphique, puis on place les points selon une échelle verticale d'altitude. On les relie par une courbe régulière compatible avec les données et on indique A, B, les unités et les échelles."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : sur une carte à 1/50 000, A est à 100 m d'altitude et B à 200 m. Ils sont séparés de 4 cm en ligne droite. Calcule la distance horizontale réelle et la pente moyenne de A vers B. Sur un versant voisin, les courbes sont plus rapprochées, à la même équidistance : que peux-tu en déduire ?",
        correction: "Distance horizontale réelle : 4 × 50 000 = 200 000 cm = 2 000 m, soit 2 km.\nDifférence d'altitude : 200 − 100 = 100 m.\nPente moyenne de A vers B : (100 ÷ 2 000) × 100 = 5 %. C'est une montée moyenne de 5 %.\nÀ même échelle et même équidistance, les courbes plus rapprochées indiquent une pente plus forte sur le versant voisin. La distance calculée sur la carte est horizontale : elle ne donne pas directement la longueur parcourue sur la pente."
      }
    ]
  }
]);
