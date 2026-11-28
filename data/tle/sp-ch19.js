enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch19",
    titre: "Chapitre 19 : Ondes : propagation et caractéristiques",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch19-l1",
        titre: "Leçon 1 : Qu’est-ce qu’une onde ?",
        blocs: [
          {
            type: "introduction",
            titre: "Une perturbation qui se propage",
            texte: "Lorsqu’on agite l’extrémité d’une corde tendue, une déformation se propage le long de la corde. De même, une perturbation peut se propager à la surface de l’eau ou dans l’air. Une onde est la propagation d’une perturbation de proche en proche ou à travers l’espace selon le phénomène considéré."
          },
          {
            type: "definition",
            titre: "Onde progressive",
            texte: "Une onde progressive transporte de l’énergie sans transport global de matière avec elle. Dans une onde mécanique, les éléments du milieu peuvent se déplacer localement autour de leur position d’équilibre, tandis que la perturbation se propage."
          },
          {
            type: "texte",
            titre: "Ondes mécaniques et électromagnétiques",
            texte: "Une onde mécanique a besoin d’un milieu matériel pour se propager : corde, eau ou air, par exemple. Une onde électromagnétique, comme la lumière, peut se propager dans le vide. Ces deux familles seront étudiées plus en détail dans les chapitres suivants."
          },
          {
            type: "schema",
            titre: "Propagation sur une corde",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 200'><line x1='35' y1='105' x2='425' y2='105' stroke='#9ca3af' stroke-dasharray='5 4'/><path d='M 35 105 L 120 105 C 145 105 150 45 180 45 C 210 45 215 105 240 105 L 425 105' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='280' y1='55' x2='370' y2='55' stroke='#16a34a' stroke-width='2'/><path d='M 378 55 L 366 49 L 366 61 Z' fill='#16a34a'/><text x='295' y='45' font-size='15'>Propagation</text><line x1='180' y1='105' x2='180' y2='55' stroke='#dc2626' stroke-width='2'/><path d='M 180 47 L 174 59 L 186 59 Z' fill='#dc2626'/><text x='190' y='85' font-size='15'>Déplacement local</text><text x='105' y='160' font-size='15'>Position d’équilibre de la corde</text></svg>",
            legende: "La perturbation se propage vers la droite. Les points de la corde se déplacent localement, ici essentiellement perpendiculairement à la propagation."
          },
          {
            type: "definition",
            titre: "Onde transversale ou longitudinale",
            texte: "Une onde mécanique est dite transversale lorsque le déplacement local du milieu est perpendiculaire à la direction de propagation. Elle est longitudinale lorsque ce déplacement est parallèle à la direction de propagation. Le son dans l’air est essentiellement longitudinal ; une déformation d’une corde tendue est un exemple d’onde transversale."
          },
          {
            type: "remarque",
            titre: "Vitesse de propagation",
            texte: "La vitesse de propagation d’une onde est appelée célérité et notée v. Elle dépend du milieu et des conditions physiques. Elle ne doit pas être confondue avec la vitesse de déplacement d’un point du milieu."
          },
          {
            type: "exemple",
            titre: "Temps de propagation",
            texte: "Une perturbation parcourt 12 m sur une corde à la célérité de 3,0 m/s. Sa durée de propagation est Δt = distance/v = 12/3,0 = 4,0 s."
          }
        ]
      },

      {
        id: "tle-sp-ch19-l2",
        titre: "Leçon 2 : Période, fréquence et longueur d’onde",
        blocs: [
          {
            type: "definition",
            titre: "Onde périodique",
            texte: "Une onde est périodique dans le temps si la perturbation se répète identiquement après une durée T appelée période. Sa fréquence est f = 1/T, en hertz. Une fréquence de 5 Hz signifie que la perturbation effectue 5 cycles par seconde à un point du milieu."
          },
          {
            type: "definition",
            titre: "Longueur d’onde",
            texte: "Pour une onde progressive périodique de célérité constante v, la longueur d’onde λ est la distance parcourue par l’onde pendant une période : λ = vT = v/f. Elle s’exprime en mètres."
          },
          {
            type: "schema",
            titre: "Périodicité spatiale",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='40' y1='110' x2='425' y2='110' stroke='#9ca3af' stroke-dasharray='5 4'/><path d='M 40 110 C 65 110 65 45 90 45 C 115 45 115 110 140 110 C 165 110 165 175 190 175 C 215 175 215 110 240 110 C 265 110 265 45 290 45 C 315 45 315 110 340 110 C 365 110 365 175 390 175 C 410 175 415 140 425 120' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='90' y1='30' x2='290' y2='30' stroke='#16a34a' stroke-width='2'/><path d='M 90 30 L 102 24 L 102 36 Z M 290 30 L 278 24 L 278 36 Z' fill='#16a34a'/><text x='185' y='22' font-size='17'>λ</text><line x1='90' y1='110' x2='90' y2='45' stroke='#dc2626' stroke-width='2'/><text x='98' y='85' font-size='16'>A</text><text x='120' y='205' font-size='15'>Profil à un instant donné</text></svg>",
            legende: "Pour cette onde sinusoïdale, deux crêtes successives sont séparées par une longueur d’onde λ. A représente l’amplitude."
          },
          {
            type: "texte",
            titre: "Amplitude",
            texte: "L’amplitude caractérise l’écart maximal de la grandeur oscillante par rapport à sa valeur d’équilibre. Son unité dépend de la grandeur étudiée. Pour une corde, l’amplitude d’une déformation peut s’exprimer en mètres."
          },
          {
            type: "methode",
            titre: "Utiliser λ = v/f",
            texte: "1. Identifier la célérité v et la fréquence f.\n2. Convertir les grandeurs en m/s et en Hz.\n3. Calculer λ = v/f en mètres.\n4. Vérifier que la relation s’applique à l’onde périodique étudiée dans le milieu considéré."
          },
          {
            type: "exemple",
            titre: "Longueur d’onde sonore",
            texte: "Une onde sonore de fréquence 170 Hz se propage dans l’air à 340 m/s. Sa longueur d’onde vaut λ = v/f = 340/170 = 2,0 m."
          },
          {
            type: "remarque",
            titre: "Changement de milieu",
            texte: "Lorsqu’une onde passe d’un milieu à un autre, sa fréquence reste imposée par la source dans les situations usuelles. Si sa célérité change, sa longueur d’onde change également selon λ = v/f."
          }
        ]
      },

      {
        id: "tle-sp-ch19-l3",
        titre: "Leçon 3 : Retard et représentation d’une onde",
        blocs: [
          {
            type: "texte",
            titre: "Retard de propagation",
            texte: "Si une perturbation parcourt une distance d à célérité constante v, le retard de propagation est τ = d/v. Un point situé à la distance d de la source reproduit la perturbation après ce retard, dans le modèle d’une propagation sans déformation ni atténuation."
          },
          {
            type: "definition",
            titre: "Relation entre deux points",
            texte: "Pour une onde se propageant de A vers B sans déformation, la perturbation en B à l’instant t est celle qui existait en A à l’instant t − τ : yB(t) = yA(t − τ), avec τ = AB/v. Cette relation suppose que les deux points sont sur le trajet de propagation considéré."
          },
          {
            type: "exemple",
            titre: "Retard sur une corde",
            texte: "Deux points A et B sont séparés de 6,0 m dans le sens de propagation. La célérité est 3,0 m/s. Le retard vaut τ = 6,0/3,0 = 2,0 s. Si A atteint une crête à t = 4,0 s, la même crête atteint B à t = 6,0 s."
          },
          {
            type: "texte",
            titre: "Onde sinusoïdale progressive",
            texte: "Pour une onde sinusoïdale se propageant vers les x croissants sans atténuation, on peut écrire y(x,t) = A cos(ωt − kx + φ), avec ω = 2πf et k = 2π/λ. Ici k est le nombre d’onde angulaire, en rad/m. Cette écriture représente un profil qui avance vers les x croissants à la célérité v = ω/k."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre les deux lectures",
            texte: "À position x fixée, y varie périodiquement avec le temps : on mesure T. À instant t fixé, le profil varie périodiquement avec la position : on mesure λ. Une courbe temporelle et un profil spatial ne portent pas la même unité sur leur axe horizontal."
          },
          {
            type: "methode",
            titre: "Déterminer une grandeur sur un graphique",
            texte: "1. Lire le titre et les unités des axes.\n2. Si l’axe horizontal est le temps, mesurer une période T entre deux états identiques successifs.\n3. Si l’axe horizontal est une distance, mesurer λ entre deux points successifs de même phase, par exemple deux crêtes.\n4. Utiliser f = 1/T et v = λf lorsque les données nécessaires sont disponibles."
          }
        ]
      },

      {
        id: "tle-sp-ch19-l4",
        titre: "Leçon 4 : Phénomènes liés aux ondes",
        blocs: [
          {
            type: "texte",
            titre: "Réflexion",
            texte: "Une onde peut être réfléchie lorsqu’elle rencontre une limite entre deux milieux ou un obstacle. Une partie de l’onde repart alors dans le premier milieu. Selon le système et les conditions à la limite, la perturbation réfléchie peut être inversée ou non."
          },
          {
            type: "texte",
            titre: "Réfraction",
            texte: "Lorsqu’une onde passe d’un milieu à un autre et que sa célérité change, sa direction de propagation peut changer : c’est la réfraction. La fréquence reste la même dans les situations usuelles, tandis que la longueur d’onde change. À incidence normale, la direction ne change pas, même si la célérité change."
          },
          {
            type: "texte",
            titre: "Diffraction et interférences",
            texte: "La diffraction est l’étalement d’une onde après son passage par une ouverture ou au voisinage d’un obstacle. Elle est particulièrement marquée lorsque la dimension de l’ouverture ou de l’obstacle est du même ordre de grandeur que la longueur d’onde. Des ondes qui se superposent peuvent produire des interférences : le résultat dépend de leurs phases et de leurs amplitudes."
          },
          {
            type: "remarque",
            titre: "Principe de superposition",
            texte: "Dans un milieu où l’approximation linéaire est valable, les perturbations produites par plusieurs ondes s’additionnent algébriquement. Les interférences seront appliquées aux ondes sonores dans le chapitre suivant."
          },
          {
            type: "methode",
            titre: "Démarche pour résoudre un problème d’onde",
            texte: "1. Identifier la nature de l’onde et le milieu de propagation.\n2. Distinguer célérité, fréquence, période et longueur d’onde.\n3. Choisir la relation adaptée : v = d/τ, f = 1/T ou λ = v/f.\n4. Convertir les unités et calculer.\n5. Vérifier la cohérence du résultat et les hypothèses de propagation."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Les situations de cours sont des modèles. Les expériences avec des sources sonores puissantes, des lasers ou des appareils électriques nécessitent du matériel adapté et une supervision. Ne jamais diriger un laser vers les yeux."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Une onde mécanique peut-elle se propager dans le vide ?",
        correction: "Non. Une onde mécanique a besoin d’un milieu matériel pour se propager. Une onde électromagnétique, elle, peut se propager dans le vide."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une onde transporte-t-elle nécessairement de la matière avec elle ?",
        correction: "Une onde progressive transporte de l’énergie sans transport global de matière avec la perturbation. Dans un milieu matériel, les éléments du milieu peuvent néanmoins se déplacer localement."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une onde effectue 20 cycles en 4,0 s. Calculer sa fréquence et sa période.",
        correction: "f = 20/4,0 = 5,0 Hz. Puis T = 1/f = 0,20 s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une perturbation parcourt 15 m en 3,0 s à vitesse constante. Calculer sa célérité.",
        correction: "v = d/Δt = 15/3,0 = 5,0 m/s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une onde périodique se propage à 12 m/s avec une fréquence de 3,0 Hz. Calculer sa longueur d’onde.",
        correction: "λ = v/f = 12/3,0 = 4,0 m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Le son dans l’air est-il essentiellement transversal ou longitudinal ?",
        correction: "Il est essentiellement longitudinal : le déplacement local des éléments d’air est parallèle à la direction de propagation."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une onde sonore de fréquence 500 Hz se propage à 340 m/s. Calculer sa période et sa longueur d’onde.",
        correction: "T = 1/f = 1/500 = 2,0 × 10⁻³ s. La longueur d’onde est λ = v/f = 340/500 = 0,68 m."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux points d’une corde sont séparés de 8,0 m dans le sens de propagation. La célérité est 4,0 m/s. Calculer le retard entre eux.",
        correction: "τ = d/v = 8,0/4,0 = 2,0 s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une onde périodique passe d’un milieu où sa célérité vaut 300 m/s à un milieu où elle vaut 450 m/s. Sa fréquence est 150 Hz et reste constante. Calculer la longueur d’onde dans chaque milieu.",
        correction: "Dans le premier milieu, λ₁ = v₁/f = 300/150 = 2,0 m. Dans le second, λ₂ = v₂/f = 450/150 = 3,0 m. La fréquence reste la même, mais la longueur d’onde change."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Sur le profil spatial d’une onde sinusoïdale, deux crêtes successives sont séparées de 0,40 m. La fréquence vaut 5,0 Hz. Calculer la célérité.",
        correction: "La distance entre deux crêtes successives est λ = 0,40 m. Donc v = λf = 0,40 × 5,0 = 2,0 m/s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une onde se propage sur une corde sans déformation à 2,0 m/s. Le point B est situé 3,0 m après A dans le sens de propagation. Si une crête passe en A à t = 1,0 s, quand passe-t-elle en B ?",
        correction: "Le retard vaut τ = AB/v = 3,0/2,0 = 1,5 s. La crête passe donc en B à t = 1,0 + 1,5 = 2,5 s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans quel cas la diffraction par une ouverture est-elle particulièrement marquée ?",
        correction: "Elle est particulièrement marquée lorsque la dimension de l’ouverture est du même ordre de grandeur que la longueur d’onde."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une onde est décrite par y(x,t) = 0,02 cos(20πt − 5πx), en unités SI. Déterminer l’amplitude, la fréquence, la longueur d’onde, la célérité et le sens de propagation.",
        correction: "Par identification avec y = A cos(ωt − kx), A = 0,02 m, ω = 20π rad/s et k = 5π rad/m.\nLa fréquence est f = ω/(2π) = 10 Hz. La longueur d’onde vaut λ = 2π/k = 0,40 m. La célérité est v = λf = 0,40 × 10 = 4,0 m/s, ou ω/k = 4,0 m/s. Le signe de la phase indique une propagation vers les x croissants."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une source crée une onde sinusoïdale sur une corde. Elle effectue 30 oscillations en 6,0 s. À un instant donné, la distance entre deux crêtes successives est 0,80 m. Un point B est situé 6,0 m après la source dans le sens de propagation. Calculer la fréquence, la période, la célérité et le retard jusqu’à B. Si une crête quitte la source à t = 2,0 s, quand atteint-elle B ?",
        correction: "La fréquence est f = 30/6,0 = 5,0 Hz. La période est T = 1/f = 0,20 s.\nLa distance entre deux crêtes successives vaut λ = 0,80 m. La célérité est donc v = λf = 0,80 × 5,0 = 4,0 m/s.\nLe retard jusqu’à B vaut τ = d/v = 6,0/4,0 = 1,5 s. La crête quittant la source à t = 2,0 s atteint B à t = 2,0 + 1,5 = 3,5 s, en supposant une propagation sans déformation."
      }
    ]
  }
]);
