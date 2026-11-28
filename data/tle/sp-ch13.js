enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch13",
    titre: "Chapitre 13 : Particule chargée dans un champ magnétique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch13-l1",
        titre: "Leçon 1 : Force magnétique sur une particule",
        blocs: [
          {
            type: "introduction",
            titre: "Une particule en mouvement",
            texte: "Une particule chargée en mouvement dans un champ magnétique peut subir une force qui modifie sa trajectoire. Cette force est distincte de la force électrique étudiée au chapitre 11. Nous travaillons ici dans un référentiel galiléen et utilisons la mécanique classique."
          },
          {
            type: "definition",
            titre: "Force magnétique",
            texte: "Une particule de charge q, de vitesse vectorielle v, placée dans un champ magnétique B subit la force Fm = q(v × B). Le symbole × désigne le produit vectoriel. La valeur de cette force est Fm = |q|vB|sin θ|, où θ est l’angle entre v et B."
          },
          {
            type: "texte",
            titre: "Direction et sens",
            texte: "La force magnétique est perpendiculaire à v et à B lorsqu’elle est non nulle. Pour une charge positive, son sens est celui de v × B : la règle de la main droite donne ce sens. Pour une charge négative, il est opposé. Si v est parallèle ou antiparallèle à B, ou si la particule est immobile dans le référentiel étudié, la force magnétique est nulle."
          },
          {
            type: "schema",
            titre: "Déviation selon le signe de la charge",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 230'><text x='25' y='30' font-size='16'>Champ entrant dans le plan : ×</text><text x='70' y='65' font-size='20' fill='#2563eb'>×</text><text x='180' y='65' font-size='20' fill='#2563eb'>×</text><text x='290' y='65' font-size='20' fill='#2563eb'>×</text><text x='400' y='65' font-size='20' fill='#2563eb'>×</text><line x1='55' y1='115' x2='155' y2='115' stroke='#374151' stroke-width='3'/><path d='M 163 115 L 150 109 L 150 121 Z' fill='#374151'/><text x='100' y='105' font-size='16'>v</text><circle cx='210' cy='115' r='15' fill='#fee2e2' stroke='#dc2626' stroke-width='2'/><text x='204' y='121' font-size='18'>+</text><line x1='210' y1='98' x2='210' y2='60' stroke='#dc2626' stroke-width='3'/><path d='M 210 52 L 204 64 L 216 64 Z' fill='#dc2626'/><text x='220' y='65' font-size='16'>F pour q &gt; 0</text><line x1='210' y1='132' x2='210' y2='170' stroke='#2563eb' stroke-width='3'/><path d='M 210 178 L 204 166 L 216 166 Z' fill='#2563eb'/><text x='220' y='170' font-size='16'>F pour q &lt; 0</text><text x='45' y='210' font-size='15'>Même vitesse initiale et même champ dans les deux cas.</text></svg>",
            legende: "Pour une vitesse vers la droite et un champ entrant dans le dessin, la force est vers le haut si q est positive et vers le bas si q est négative."
          },
          {
            type: "remarque",
            titre: "Attention au référentiel",
            texte: "La vitesse v utilisée dans la formule est mesurée dans le référentiel où le champ est décrit. Une particule immobile dans ce référentiel ne subit pas de force magnétique, mais elle peut subir une force électrique si un champ électrique est présent."
          },
          {
            type: "exemple",
            titre: "Calcul de la valeur de la force",
            texte: "Une particule de charge +2,0 × 10⁻⁶ C se déplace à 100 m/s perpendiculairement à un champ de 0,20 T. La valeur de la force est Fm = |q|vB = 2,0 × 10⁻⁶ × 100 × 0,20 = 4,0 × 10⁻⁵ N."
          }
        ]
      },

      {
        id: "tle-sp-ch13-l2",
        titre: "Leçon 2 : Mouvement circulaire uniforme",
        blocs: [
          {
            type: "introduction",
            titre: "Conditions de l’étude",
            texte: "On considère une particule chargée entrant dans un champ magnétique uniforme et constant avec une vitesse initiale perpendiculaire au champ. On suppose la force magnétique seule importante, la particule suffisamment lente devant la lumière et la région de champ assez grande pour contenir la trajectoire."
          },
          {
            type: "texte",
            titre: "Une vitesse de valeur constante",
            texte: "La force magnétique est toujours perpendiculaire à la vitesse. Sa puissance instantanée est donc nulle : P = Fm · v = 0. Elle ne modifie pas l’énergie cinétique ni la valeur de la vitesse ; elle en modifie la direction. Dans les conditions indiquées, le mouvement est circulaire uniforme."
          },
          {
            type: "definition",
            titre: "Rayon de la trajectoire",
            texte: "La force magnétique joue le rôle de force centripète. On écrit |q|vB = mv²/R, d’où R = mv/(|q|B), pour v perpendiculaire à B et non nulle. Le rayon est en mètres si m est en kg, v en m/s, |q| en C et B en T."
          },
          {
            type: "schema",
            titre: "Trajectoire circulaire d’une charge positive",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 240'><circle cx='170' cy='120' r='70' fill='none' stroke='#2563eb' stroke-width='3'/><circle cx='170' cy='120' r='4' fill='#374151'/><circle cx='170' cy='190' r='6' fill='#dc2626'/><line x1='170' y1='190' x2='245' y2='190' stroke='#374151' stroke-width='2'/><path d='M 253 190 L 240 184 L 240 196 Z' fill='#374151'/><line x1='170' y1='184' x2='170' y2='135' stroke='#dc2626' stroke-width='2'/><path d='M 170 127 L 164 139 L 176 139 Z' fill='#dc2626'/><text x='155' y='113' font-size='16'>O</text><text x='180' y='160' font-size='16'>R</text><text x='215' y='180' font-size='16'>v</text><text x='180' y='140' font-size='16'>F</text><text x='280' y='75' font-size='16'>q positive</text><text x='280' y='105' font-size='16'>× B entrant</text><text x='280' y='135' font-size='16'>F dirigée vers O</text><text x='280' y='165' font-size='16'>v tangente au cercle</text></svg>",
            legende: "Au point représenté, la vitesse est tangente au cercle et la force est dirigée vers son centre. Le champ entre dans le plan du dessin."
          },
          {
            type: "definition",
            titre: "Période et fréquence",
            texte: "La durée d’un tour est T = 2πR/v = 2πm/(|q|B). La fréquence est f = 1/T = |q|B/(2πm). Dans ce modèle classique et pour un champ uniforme, T ne dépend pas de la valeur de la vitesse."
          },
          {
            type: "exemple",
            titre: "Rayon et période",
            texte: "Une particule de masse 2,0 × 10⁻⁶ kg et de charge de valeur 4,0 × 10⁻⁶ C entre perpendiculairement dans un champ de 0,50 T à 10 m/s. Son rayon vaut R = mv/(|q|B) = 10 m. Sa période est T = 2πm/(|q|B) = 2π s ≈ 6,3 s."
          },
          {
            type: "remarque",
            titre: "Sens de rotation",
            texte: "À vitesse initiale et champ identiques, deux particules de charges de signes opposés se courbent initialement en sens opposés. Le rayon dépend de la masse, de la valeur de la charge, de la vitesse et du champ."
          }
        ]
      },

      {
        id: "tle-sp-ch13-l3",
        titre: "Leçon 3 : Vitesse oblique et mouvement hélicoïdal",
        blocs: [
          {
            type: "introduction",
            titre: "Décomposer la vitesse",
            texte: "Si la vitesse initiale n’est ni perpendiculaire ni parallèle au champ, on la décompose en une composante v∥ parallèle à B et une composante v⊥ perpendiculaire à B. Dans un champ uniforme et constant, la force magnétique agit sur la composante perpendiculaire."
          },
          {
            type: "texte",
            titre: "Mouvement en hélice",
            texte: "Si seule la force magnétique agit et si les deux composantes sont non nulles, la particule décrit une hélice autour d’une droite parallèle au champ. La composante parallèle de la vitesse reste constante. La composante perpendiculaire produit un mouvement circulaire uniforme."
          },
          {
            type: "schema",
            titre: "Principe d’une trajectoire hélicoïdale",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 200'><line x1='35' y1='100' x2='420' y2='100' stroke='#9ca3af' stroke-width='2' stroke-dasharray='5 4'/><path d='M 45 100 C 65 25 85 25 105 100 C 125 175 145 175 165 100 C 185 25 205 25 225 100 C 245 175 265 175 285 100 C 305 25 325 25 345 100 C 365 175 385 175 405 100' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='55' y1='165' x2='140' y2='165' stroke='#16a34a' stroke-width='2'/><path d='M 148 165 L 136 159 L 136 171 Z' fill='#16a34a'/><text x='95' y='158' font-size='16'>B</text><text x='175' y='190' font-size='15'>Projection schématique de l’hélice</text></svg>",
            legende: "La particule tourne autour d’un axe parallèle au champ tout en progressant le long de cet axe. Le dessin est une projection schématique."
          },
          {
            type: "definition",
            titre: "Rayon et pas de l’hélice",
            texte: "Le rayon dépend de la composante perpendiculaire : R = mv⊥/(|q|B). La période de rotation est T = 2πm/(|q|B). La distance parcourue parallèlement au champ pendant une période, appelée pas en valeur, est p = |v∥|T."
          },
          {
            type: "remarque",
            titre: "Cas particuliers",
            texte: "Si v∥ = 0 et v⊥ ≠ 0, la trajectoire est circulaire. Si v⊥ = 0, la force magnétique est nulle et la trajectoire est rectiligne uniforme, en l’absence d’autres forces. Si les deux composantes sont non nulles, la trajectoire est hélicoïdale dans le modèle étudié."
          },
          {
            type: "exemple",
            titre: "Pas d’une hélice",
            texte: "Si la composante parallèle de la vitesse a pour valeur 20 m/s et si la période de rotation est 0,50 s, le pas vaut p = |v∥|T = 20 × 0,50 = 10 m."
          }
        ]
      },

      {
        id: "tle-sp-ch13-l4",
        titre: "Leçon 4 : Applications et méthode",
        blocs: [
          {
            type: "texte",
            titre: "Sélection de particules",
            texte: "Dans certains dispositifs, un champ électrique et un champ magnétique sont perpendiculaires. Pour une particule de vitesse perpendiculaire aux deux champs et de sens approprié, les forces électrique et magnétique peuvent être opposées. Si elles se compensent, la particule n’est pas déviée dans le modèle : |q|E = |q|vB, donc v = E/B, pour q non nulle."
          },
          {
            type: "remarque",
            titre: "La direction est essentielle",
            texte: "L’égalité v = E/B ne suffit pas à elle seule : il faut aussi que les deux forces soient opposées et que les vitesses et champs aient les directions supposées. La force totale s’écrit F = q(E + v × B)."
          },
          {
            type: "texte",
            titre: "Spectromètre de masse : principe",
            texte: "Un spectromètre de masse peut utiliser la déviation magnétique pour distinguer des ions. Pour une vitesse perpendiculaire connue et un champ uniforme connu, la mesure du rayon donne m/|q| = BR/v. Les appareils réels comprennent d’autres dispositifs, notamment pour produire et sélectionner les ions."
          },
          {
            type: "methode",
            titre: "Résoudre un problème de particule dans B",
            texte: "1. Identifier le signe de q et tracer v et B.\n2. Trouver le sens de Fm avec v × B, puis inverser ce sens si q est négative.\n3. Vérifier si v est perpendiculaire, parallèle ou oblique à B.\n4. Si v est perpendiculaire et si seule la force magnétique agit, utiliser R = mv/(|q|B) et T = 2πm/(|q|B).\n5. Vérifier les unités, les hypothèses et la taille de la région de champ."
          },
          {
            type: "exemple",
            titre: "Comparer deux ions",
            texte: "Deux ions de même vitesse perpendiculaire entrent dans le même champ. Leurs charges ont la même valeur absolue, mais la masse du second est double. Comme R = mv/(|q|B), le rayon du second est double. Le sens de courbure dépend séparément du signe de chaque charge."
          },
          {
            type: "remarque",
            titre: "Limites du modèle",
            texte: "Les formules du chapitre supposent notamment un champ uniforme, l’absence de forces supplémentaires importantes et une vitesse adaptée à la mécanique classique. Les dispositifs réels peuvent inclure des champs non uniformes, des collisions ou des effets de bord."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Une particule est immobile dans un référentiel où existe un champ magnétique. Quelle force magnétique subit-elle dans ce référentiel ?",
        correction: "Sa vitesse est nulle. Dans Fm = q(v × B), on a donc Fm = 0. Une éventuelle force électrique n’est pas étudiée ici."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une particule se déplace parallèlement à un champ magnétique uniforme. Quelle est la valeur de la force magnétique ?",
        correction: "L’angle entre v et B vaut 0° ou 180°. Comme |sin θ| = 0, la force magnétique est nulle."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une charge positive se déplace vers la droite dans un champ entrant dans le plan de la feuille. Donner le sens de la force magnétique.",
        correction: "La règle de la main droite appliquée à v × B donne une force vers le haut. La charge étant positive, la force a ce même sens."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans la situation précédente, la charge est négative au lieu d’être positive. Quel est le sens de la force ?",
        correction: "Une charge négative subit une force opposée à v × B. Elle est donc dirigée vers le bas de la feuille."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une particule de charge de valeur 2,0 × 10⁻⁶ C se déplace à 50 m/s perpendiculairement à un champ de 0,10 T. Calculer la valeur de la force magnétique.",
        correction: "Fm = |q|vB = 2,0 × 10⁻⁶ × 50 × 0,10 = 1,0 × 10⁻⁵ N."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "La force magnétique seule agit sur une particule. Modifie-t-elle la valeur de sa vitesse ? Justifier.",
        correction: "Non. La force magnétique est perpendiculaire à la vitesse : sa puissance est nulle. L’énergie cinétique et la valeur de la vitesse restent donc constantes, même si la direction de la vitesse change."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une particule de masse 1,0 × 10⁻⁶ kg et de charge de valeur 2,0 × 10⁻⁶ C entre perpendiculairement dans un champ uniforme de 0,50 T à 20 m/s. Calculer le rayon de sa trajectoire.",
        correction: "R = mv/(|q|B) = (1,0 × 10⁻⁶ × 20)/(2,0 × 10⁻⁶ × 0,50) = 20 m."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour la particule de l’exercice précédent, calculer la période du mouvement circulaire.",
        correction: "T = 2πm/(|q|B) = 2π × 1,0 × 10⁻⁶/(2,0 × 10⁻⁶ × 0,50) = 2π s ≈ 6,3 s. On retrouve le résultat avec T = 2πR/v = 2π × 20/20."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une particule entre perpendiculairement dans un champ uniforme. Si sa vitesse est doublée sans changer m, |q| ni B, que deviennent le rayon et la période dans le modèle classique ?",
        correction: "R = mv/(|q|B) : le rayon double. T = 2πm/(|q|B) : la période reste inchangée dans ce modèle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux ions entrent perpendiculairement dans le même champ avec la même vitesse et la même valeur absolue de charge. Le second a une masse trois fois plus grande. Comparer leurs rayons.",
        correction: "R est proportionnel à m si v, |q| et B sont identiques. Le rayon du second ion est donc trois fois plus grand."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une particule décrit une hélice avec une période de 0,20 s et une composante de vitesse parallèle au champ de valeur 15 m/s. Calculer le pas de l’hélice.",
        correction: "p = |v∥|T = 15 × 0,20 = 3,0 m."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un sélecteur de vitesse, les champs perpendiculaires ont pour valeurs E = 2,0 × 10³ V/m et B = 0,20 T. Calculer la vitesse sélectionnée lorsque les forces sont opposées.",
        correction: "À la compensation, |q|E = |q|vB, donc v = E/B = 2,0 × 10³/0,20 = 1,0 × 10⁴ m/s. Ce résultat suppose les directions et les sens appropriés."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un proton de masse 1,67 × 10⁻²⁷ kg et de charge +1,60 × 10⁻¹⁹ C entre à 2,0 × 10⁵ m/s perpendiculairement dans un champ uniforme de 0,10 T. Calculer le rayon et la période de sa trajectoire. Négliger les autres forces.",
        correction: "R = mv/(|q|B) = (1,67 × 10⁻²⁷ × 2,0 × 10⁵)/(1,60 × 10⁻¹⁹ × 0,10) ≈ 2,09 × 10⁻² m, soit 2,1 cm.\nT = 2πm/(|q|B) = 2π × 1,67 × 10⁻²⁷/(1,60 × 10⁻¹⁹ × 0,10) ≈ 6,56 × 10⁻⁷ s."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un ion positif de masse 4,0 × 10⁻²⁶ kg et de charge +1,6 × 10⁻¹⁹ C entre à 2,0 × 10⁵ m/s dans un champ uniforme de 0,50 T. Sa vitesse est perpendiculaire au champ. Le champ entre dans le plan de la feuille et la vitesse initiale est dirigée vers la droite. Négliger les autres forces. Déterminer le sens initial de la force, sa valeur, le rayon et la période. Expliquer pourquoi la vitesse garde une valeur constante.",
        correction: "La charge est positive. Pour v vers la droite et B entrant dans la feuille, v × B est dirigé vers le haut : la force initiale est donc vers le haut.\nSa valeur est Fm = |q|vB = 1,6 × 10⁻¹⁹ × 2,0 × 10⁵ × 0,50 = 1,6 × 10⁻¹⁴ N.\nLe rayon vaut R = mv/(|q|B) = (4,0 × 10⁻²⁶ × 2,0 × 10⁵)/(1,6 × 10⁻¹⁹ × 0,50) = 0,10 m.\nLa période est T = 2πm/(|q|B) = 2π × 4,0 × 10⁻²⁶/(1,6 × 10⁻¹⁹ × 0,50) = π × 10⁻⁶ s ≈ 3,14 × 10⁻⁶ s.\nLa force magnétique est toujours perpendiculaire à la vitesse : sa puissance est nulle. Elle change la direction de la vitesse, mais pas sa valeur."
      }
    ]
  }
]);
