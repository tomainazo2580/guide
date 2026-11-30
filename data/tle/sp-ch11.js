enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch11",
    titre: "Chapitre 11 : Champ électrique et particules chargées",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch11-l1",
        titre: "Leçon 1 : Charge et champ électriques",
        blocs: [
          {
            type: "introduction",
            titre: "Une action à distance",
            texte: "Des objets électrisés peuvent s’attirer ou se repousser sans contact. Pour décrire cette action, on utilise la notion de champ électrique. Le champ créé par des charges permet de déterminer la force exercée sur une autre charge placée dans la région étudiée."
          },
          {
            type: "definition",
            titre: "Charge électrique",
            texte: "La charge électrique q s’exprime en coulombs (C). Elle peut être positive ou négative. La charge élémentaire vaut e = 1,60 × 10⁻¹⁹ C. Un proton porte la charge +e et un électron la charge −e. Dans un système isolé, la charge électrique totale se conserve."
          },
          {
            type: "texte",
            titre: "Attraction et répulsion",
            texte: "Deux charges de même signe se repoussent ; deux charges de signes opposés s’attirent. Cette règle indique le sens de leur interaction électrique, mais ne suffit pas à déterminer sa valeur."
          },
          {
            type: "definition",
            titre: "Champ électrique",
            texte: "Le champ électrique E en un point est une grandeur vectorielle. Une particule de charge q placée en ce point subit la force électrique F = qE. En unités SI, E s’exprime en newtons par coulomb (N/C), ou de manière équivalente en volts par mètre (V/m)."
          },
          {
            type: "remarque",
            titre: "Sens de la force",
            texte: "Si q est positive, F a le même sens que E. Si q est négative, F a le sens opposé à E. Pour sa valeur, on utilise F = |q|E, où E désigne la valeur positive du champ."
          },
          {
            type: "schema",
            titre: "Force sur une charge positive ou négative",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><text x='25' y='35' font-size='16'>Champ électrique uniforme :</text><line x1='55' y1='65' x2='175' y2='65' stroke='#2563eb' stroke-width='3'/><path d='M 182 65 L 170 59 L 170 71 Z' fill='#2563eb'/><text x='115' y='55' font-size='16'>E</text><circle cx='110' cy='135' r='18' fill='#fee2e2' stroke='#dc2626' stroke-width='2'/><text x='104' y='141' font-size='18'>+</text><line x1='130' y1='135' x2='205' y2='135' stroke='#dc2626' stroke-width='3'/><path d='M 212 135 L 200 129 L 200 141 Z' fill='#dc2626'/><text x='155' y='125' font-size='15'>F</text><circle cx='325' cy='135' r='18' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='319' y='141' font-size='18'>−</text><line x1='305' y1='135' x2='230' y2='135' stroke='#dc2626' stroke-width='3'/><path d='M 223 135 L 235 129 L 235 141 Z' fill='#dc2626'/><text x='260' y='125' font-size='15'>F</text><text x='45' y='190' font-size='15'>q positive</text><text x='290' y='190' font-size='15'>q négative</text></svg>",
            legende: "Dans un même champ dirigé vers la droite, la force sur une charge positive est vers la droite ; celle sur une charge négative est vers la gauche."
          },
          {
            type: "exemple",
            titre: "Force sur une charge",
            texte: "Une charge q = +2,0 × 10⁻⁶ C est placée dans un champ de valeur E = 3,0 × 10³ N/C. La valeur de la force est F = |q|E = 6,0 × 10⁻³ N. Comme q est positive, la force a le même sens que le champ."
          }
        ]
      },

      {
        id: "tle-sp-ch11-l2",
        titre: "Leçon 2 : Champ entre deux plaques",
        blocs: [
          {
            type: "introduction",
            titre: "Un champ approximativement uniforme",
            texte: "Entre deux plaques planes parallèles suffisamment grandes, soumises à une tension constante, le champ est approximativement uniforme dans la région centrale, loin des bords. Il est perpendiculaire aux plaques et dirigé de la plaque positive vers la plaque négative."
          },
          {
            type: "schema",
            titre: "Champ entre deux plaques parallèles",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='90' y1='35' x2='90' y2='185' stroke='#dc2626' stroke-width='6'/><line x1='370' y1='35' x2='370' y2='185' stroke='#2563eb' stroke-width='6'/><text x='55' y='115' font-size='22'>+</text><text x='390' y='115' font-size='22'>−</text><line x1='125' y1='70' x2='330' y2='70' stroke='#16a34a' stroke-width='2'/><path d='M 337 70 L 325 64 L 325 76 Z' fill='#16a34a'/><line x1='125' y1='110' x2='330' y2='110' stroke='#16a34a' stroke-width='2'/><path d='M 337 110 L 325 104 L 325 116 Z' fill='#16a34a'/><line x1='125' y1='150' x2='330' y2='150' stroke='#16a34a' stroke-width='2'/><path d='M 337 150 L 325 144 L 325 156 Z' fill='#16a34a'/><text x='220' y='100' font-size='16'>E</text><line x1='90' y1='200' x2='370' y2='200' stroke='#374151' stroke-width='2'/><line x1='90' y1='194' x2='90' y2='206' stroke='#374151' stroke-width='2'/><line x1='370' y1='194' x2='370' y2='206' stroke='#374151' stroke-width='2'/><text x='225' y='216' font-size='16'>d</text></svg>",
            legende: "Dans la région centrale, les lignes de champ sont parallèles et orientées de la plaque positive vers la plaque négative. d est la distance entre les plaques."
          },
          {
            type: "definition",
            titre: "Champ et tension",
            texte: "Si la différence de potentiel entre les plaques est U en valeur absolue et si leur distance est d, la valeur du champ uniforme est E = U/d. On utilise U en volts et d en mètres pour obtenir E en V/m. Le potentiel diminue dans le sens du champ électrique."
          },
          {
            type: "exemple",
            titre: "Calcul du champ",
            texte: "Deux plaques sont séparées de 4,0 cm et la valeur de leur tension est 200 V. On convertit d = 0,040 m, puis E = U/d = 200/0,040 = 5,0 × 10³ V/m."
          },
          {
            type: "methode",
            titre: "Déterminer le sens d’une force",
            texte: "1. Repérer la plaque au potentiel le plus élevé et celle au potentiel le plus faible.\n2. Orienter le champ de la première vers la seconde.\n3. Appliquer F = qE : même sens que E si q > 0, sens opposé si q < 0.\n4. Calculer la valeur de la force avec F = |q|E."
          },
          {
            type: "remarque",
            titre: "Sécurité et modèle",
            texte: "Les tensions indiquées dans les exercices sont des données de calcul, pas des consignes de montage. Certaines tensions peuvent être dangereuses. Toute manipulation doit être réalisée uniquement avec un équipement adapté et sous supervision. Le modèle du champ uniforme devient moins précis près des bords des plaques."
          }
        ]
      },

      {
        id: "tle-sp-ch11-l3",
        titre: "Leçon 3 : Travail et énergie électrique",
        blocs: [
          {
            type: "definition",
            titre: "Travail de la force électrique",
            texte: "Dans un champ électrostatique, le travail de la force électrique lors du déplacement d’une charge q de A vers B vaut WAB = q(VA − VB) = qUAB. La charge est en coulombs, la tension en volts et le travail en joules. La valeur algébrique du travail dépend de q et du sens du déplacement."
          },
          {
            type: "texte",
            titre: "Énergie potentielle électrique",
            texte: "L’énergie potentielle électrique d’une charge est Ep = qV, à une constante de référence près. Sa variation entre A et B vaut ΔEp = q(VB − VA) = −WAB. Si seule la force électrique travaille, l’énergie mécanique Ec + Ep se conserve et ΔEc = WAB."
          },
          {
            type: "methode",
            titre: "Trouver une vitesse à partir d’une tension",
            texte: "1. Identifier la charge q, la masse m et les potentiels initial et final.\n2. Calculer UAB = VA − VB et le travail WAB = qUAB.\n3. Si les autres travaux sont négligeables, écrire ½mvB² − ½mvA² = qUAB.\n4. Résoudre pour la valeur de vB et vérifier que l’énergie cinétique obtenue est positive ou nulle.\n5. Vérifier les hypothèses du modèle et les unités."
          },
          {
            type: "exemple",
            titre: "Particule positive accélérée",
            texte: "Une particule de charge +1,0 × 10⁻⁶ C et de masse 2,0 × 10⁻⁶ kg part du repos. Elle se déplace de A vers B avec VA − VB = 100 V. Si seule la force électrique travaille, son énergie cinétique finale vaut qUAB = 1,0 × 10⁻⁴ J. Donc vB = √(2Ec/m) = √100 = 10 m/s."
          },
          {
            type: "remarque",
            titre: "Électronvolt",
            texte: "L’électronvolt (eV) est une unité d’énergie : 1 eV = 1,60 × 10⁻¹⁹ J environ. Ce n’est pas une unité de tension. Une charge de valeur e qui traverse une différence de potentiel de valeur 1 V échange une énergie de valeur 1 eV."
          },
          {
            type: "remarque",
            titre: "Attention au signe",
            texte: "Pour un électron, q = −e. Il ne faut pas remplacer systématiquement q par +e dans WAB = qUAB. Une énergie cinétique ne peut pas devenir négative : une telle conclusion indique une erreur ou un déplacement impossible avec les conditions supposées."
          }
        ]
      },

      {
        id: "tle-sp-ch11-l4",
        titre: "Leçon 4 : Mouvement dans un champ uniforme",
        blocs: [
          {
            type: "introduction",
            titre: "Hypothèses du modèle",
            texte: "On étudie une particule de masse m et de charge q dans un champ électrique uniforme et constant. On suppose le référentiel galiléen, la force électrique dominante, les autres forces négligeables et la vitesse suffisamment faible devant celle de la lumière pour utiliser la mécanique classique."
          },
          {
            type: "texte",
            titre: "Accélération",
            texte: "La deuxième loi de Newton donne ma = qE, où a et E sont des vecteurs. Donc a = (q/m)E. Le vecteur accélération est constant : il a le sens de E pour q positive et le sens opposé pour q négative."
          },
          {
            type: "schema",
            titre: "Déviation d’une particule positive",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 230'><line x1='55' y1='30' x2='400' y2='30' stroke='#dc2626' stroke-width='5'/><line x1='55' y1='200' x2='400' y2='200' stroke='#2563eb' stroke-width='5'/><text x='20' y='36' font-size='18'>+</text><text x='20' y='206' font-size='18'>−</text><line x1='370' y1='55' x2='370' y2='95' stroke='#16a34a' stroke-width='2'/><path d='M 370 102 L 364 90 L 376 90 Z' fill='#16a34a'/><text x='380' y='85' font-size='16'>E</text><path d='M 75 85 Q 200 85 330 170' fill='none' stroke='#2563eb' stroke-width='3'/><circle cx='75' cy='85' r='5' fill='#dc2626'/><line x1='75' y1='75' x2='135' y2='75' stroke='#374151' stroke-width='2'/><path d='M 142 75 L 130 69 L 130 81 Z' fill='#374151'/><text x='100' y='65' font-size='16'>v₀</text><text x='170' y='215' font-size='15'>Trajectoire dans la région de champ</text></svg>",
            legende: "Une charge positive entrant horizontalement est accélérée dans le sens du champ : sa trajectoire est parabolique tant qu’elle reste dans la région de champ."
          },
          {
            type: "texte",
            titre: "Entrée perpendiculaire au champ",
            texte: "Choisissons Ox dans le sens de la vitesse initiale et Oy dans le sens du champ. Si la particule entre en O avec vx(0) = v₀ et vy(0) = 0, alors ax = 0 et ay = qE/m. Ainsi x(t) = v₀t et y(t) = ½(qE/m)t². En éliminant t, on obtient y = (qE/(2mv₀²))x². Le signe de q donne le côté de la déviation."
          },
          {
            type: "methode",
            titre: "Étudier une déviation",
            texte: "1. Faire un schéma avec le champ, la charge et les axes choisis.\n2. Déterminer le sens de la force électrique puis écrire a = qE/m vectoriellement.\n3. Projeter sur les axes et intégrer avec les conditions initiales.\n4. Pour une longueur de plaques ℓ et une vitesse horizontale constante v₀, calculer le temps de parcours t = ℓ/v₀.\n5. Vérifier que la particule reste entre les plaques pendant ce temps et que les hypothèses sont adaptées."
          },
          {
            type: "remarque",
            titre: "Au-delà des plaques",
            texte: "Dans le modèle où le champ est négligeable après les plaques et où aucune autre force n’agit, la particule poursuit ensuite un mouvement rectiligne uniforme avec la vitesse qu’elle avait à la sortie. Le raccordement réel peut être modifié par les effets de bord."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Donner la charge électrique d’un électron et celle d’un proton. Prendre e = 1,60 × 10⁻¹⁹ C.",
        correction: "L’électron porte q = −e = −1,60 × 10⁻¹⁹ C. Le proton porte q = +e = +1,60 × 10⁻¹⁹ C."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une charge négative est placée dans un champ électrique dirigé vers la droite. Dans quel sens est dirigée la force électrique ?",
        correction: "F = qE vectoriellement. Comme q est négative, la force est dirigée dans le sens opposé au champ : vers la gauche."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une charge de valeur 2,0 × 10⁻⁶ C est placée dans un champ de valeur 500 N/C. Calculer la valeur de la force électrique.",
        correction: "F = |q|E = 2,0 × 10⁻⁶ × 500 = 1,0 × 10⁻³ N. Le sens dépend du signe de la charge."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Deux plaques sont séparées de 2,0 cm et soumises à une tension de valeur 100 V. Calculer la valeur du champ uniforme au centre.",
        correction: "d = 0,020 m. Donc E = U/d = 100/0,020 = 5,0 × 10³ V/m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Entre deux plaques, de quel potentiel vers quel potentiel le champ électrique est-il dirigé ?",
        correction: "Le champ est dirigé de la plaque au potentiel le plus élevé vers celle au potentiel le plus faible : le potentiel diminue dans le sens du champ."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une particule de charge +3,0 × 10⁻⁶ C passe de A vers B avec UAB = VA − VB = 20 V. Calculer le travail de la force électrique.",
        correction: "WAB = qUAB = 3,0 × 10⁻⁶ × 20 = +6,0 × 10⁻⁵ J. Le travail est positif."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une charge q = −2,0 × 10⁻⁶ C passe de A vers B avec VA − VB = −50 V. Calculer le travail de la force électrique.",
        correction: "WAB = q(VA − VB) = (−2,0 × 10⁻⁶) × (−50) = +1,0 × 10⁻⁴ J. Malgré la charge négative, le travail est positif car la tension orientée est également négative."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une particule de masse 2,0 × 10⁻⁶ kg et de charge +4,0 × 10⁻⁶ C est soumise uniquement à un champ uniforme de valeur 100 N/C. Calculer la valeur de son accélération.",
        correction: "F = |q|E = 4,0 × 10⁻⁶ × 100 = 4,0 × 10⁻⁴ N. Puis a = F/m = 4,0 × 10⁻⁴/(2,0 × 10⁻⁶) = 200 m/s². L’accélération a le même sens que le champ."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une particule positive de charge 2,0 × 10⁻⁶ C part du repos et traverse une différence de potentiel telle que VA − VB = 50 V. Sa masse vaut 5,0 × 10⁻⁶ kg. Les autres travaux sont négligeables. Calculer sa vitesse en B.",
        correction: "Le travail électrique vaut W = qUAB = 2,0 × 10⁻⁶ × 50 = 1,0 × 10⁻⁴ J. Comme elle part du repos, ½mvB² = W. Donc vB = √(2W/m) = √(2 × 10⁻⁴/(5,0 × 10⁻⁶)) = √40 ≈ 6,3 m/s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Convertir une énergie de 200 eV en joules. Prendre 1 eV = 1,60 × 10⁻¹⁹ J.",
        correction: "E = 200 × 1,60 × 10⁻¹⁹ = 3,20 × 10⁻¹⁷ J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une particule positive entre horizontalement à la vitesse de 100 m/s dans une région où son accélération verticale constante vaut 20 m/s². Sa vitesse verticale initiale est nulle. Calculer sa déviation verticale après 0,10 s.",
        correction: "Avec y₀ = 0 et vy₀ = 0, y = ½at² = ½ × 20 × 0,10² = 0,10 m. La déviation est dans le sens de l’accélération."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une particule entre horizontalement entre des plaques de longueur 0,20 m avec une vitesse horizontale constante de 200 m/s. Calculer la durée de traversée si elle ne touche pas les plaques.",
        correction: "t = ℓ/v₀ = 0,20/200 = 1,0 × 10⁻³ s."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un électron part du repos de A vers B. On donne VB − VA = 100 V, e = 1,60 × 10⁻¹⁹ C et me = 9,11 × 10⁻³¹ kg. Les autres travaux sont négligeables. Calculer le travail électrique et estimer sa vitesse finale avec la mécanique classique.",
        correction: "Pour l’électron, q = −e et UAB = VA − VB = −100 V. Donc WAB = qUAB = (−1,60 × 10⁻¹⁹) × (−100) = +1,60 × 10⁻¹⁷ J.\nL’électron part du repos : ½mev² = WAB. Ainsi v = √(2WAB/me) = √(3,20 × 10⁻¹٧/9,11 × 10⁻³¹) ≈ 5,93 × 10⁶ m/s. Cette vitesse est faible devant celle de la lumière, ce qui rend ici l’approximation classique adaptée."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une particule de charge q = +2,0 × 10⁻⁶ C et de masse m = 1,0 × 10⁻⁶ kg entre horizontalement au milieu de deux plaques. Le champ uniforme est vertical vers le bas, de valeur 100 N/C. La vitesse d’entrée est v₀ = 10 m/s et la longueur des plaques est 0,20 m. La distance entre les plaques est 0,10 m. Négliger les autres forces. Calculer l’accélération verticale, la durée de traversée, la déviation et la vitesse verticale à la sortie. Vérifier que la particule ne touche pas une plaque.",
        correction: "Choisissons Oy vers le bas, comme le champ. La charge est positive, donc ay = qE/m = (2,0 × 10⁻⁶ × 100)/(1,0 × 10⁻⁶) = +200 m/s². Horizontalement, ax = 0 et vx = 10 m/s.\nLa durée de traversée est t = ℓ/v₀ = 0,20/10 = 0,020 s. Comme vy₀ = 0, la déviation vaut y = ½ayt² = ½ × 200 × 0,020² = +0,040 m, soit 4,0 cm vers le bas. La vitesse verticale de sortie est vy = ayt = 200 × 0,020 = +4,0 m/s.\nLa particule part du milieu : chaque plaque est à 0,050 m. La déviation maximale avant la sortie est 0,040 m, inférieure à 0,050 m ; dans ce modèle, elle ne touche donc pas une plaque."
      }
    ]
  }
]);
