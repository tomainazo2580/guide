enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch8",
    titre: "Chapitre 8 : Rotation d’un solide autour d’un axe",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch8-l1",
        titre: "Leçon 1 : Décrire une rotation",
        blocs: [
          {
            type: "introduction",
            titre: "Un mouvement autour d’un axe",
            texte: "Une porte tourne autour de ses gonds, une roue autour de son axe et une poulie autour de son support. Dans ce chapitre, nous étudions un solide indéformable en rotation autour d’un axe fixe dans un référentiel terrestre supposé galiléen. Chaque point du solide situé hors de l’axe décrit un cercle dont le centre appartient à l’axe."
          },
          {
            type: "definition",
            titre: "Position et vitesse angulaires",
            texte: "On repère la position du solide par un angle orienté θ, exprimé en radians (rad). La vitesse angulaire est ω = dθ/dt, en rad/s. L’accélération angulaire est α = dω/dt = d²θ/dt², en rad/s². Leurs signes dépendent du sens positif choisi pour les angles."
          },
          {
            type: "remarque",
            titre: "Tour et radian",
            texte: "Un tour correspond à 2π rad et un demi-tour à π rad. Pour convertir une fréquence de rotation n en tours par minute en vitesse angulaire, on utilise |ω| = 2πn/60. La valeur de n est ici positive : le signe de ω est ensuite fixé par le sens de rotation choisi."
          },
          {
            type: "schema",
            titre: "Point d’une roue en rotation",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 220'><circle cx='150' cy='110' r='75' fill='none' stroke='#2563eb' stroke-width='3'/><circle cx='150' cy='110' r='4' fill='#111827'/><circle cx='210' cy='65' r='5' fill='#dc2626'/><line x1='150' y1='110' x2='210' y2='65' stroke='#111827' stroke-width='2'/><line x1='150' y1='110' x2='240' y2='110' stroke='#9ca3af' stroke-dasharray='5 4'/><path d='M 195 110 A 45 45 0 0 0 186 83' fill='none' stroke='#16a34a' stroke-width='2'/><path d='M 183 84 L 187 78 L 190 86' fill='#16a34a'/><text x='128' y='130' font-size='16'>O</text><text x='217' y='63' font-size='16'>M</text><text x='176' y='79' font-size='16'>r</text><text x='192' y='99' font-size='16'>θ</text><text x='255' y='85' font-size='15'>Axe fixe passant</text><text x='255' y='105' font-size='15'>par O, perpendiculaire</text><text x='255' y='125' font-size='15'>au dessin</text><text x='65' y='210' font-size='15'>La trajectoire de M est un cercle.</text></svg>",
            legende: "Le point M reste à la distance r de l’axe. Son angle θ repère sa position dans le plan de rotation."
          },
          {
            type: "texte",
            titre: "Vitesse d’un point du solide",
            texte: "Tous les points du solide ont la même vitesse angulaire ω. En revanche, la valeur de la vitesse d’un point M situé à la distance r de l’axe est v = r|ω|. Le vecteur vitesse est tangent à la trajectoire circulaire et orienté dans le sens du mouvement. Un point de l’axe reste immobile."
          },
          {
            type: "texte",
            titre: "Rotation uniforme ou uniformément accélérée",
            texte: "Si ω est constante, θ(t) = θ₀ + ωt : le mouvement est uniforme. Si α est constante, alors ω(t) = ω₀ + αt et θ(t) = θ₀ + ω₀t + ½αt², pour un temps initial choisi égal à zéro. Ces relations sont algébriques : il faut conserver les signes de ω₀ et de α."
          },
          {
            type: "exemple",
            titre: "Vitesse au bord d’une roue",
            texte: "Une roue de rayon 0,20 m tourne à 120 tours/min. Sa vitesse angulaire en valeur absolue vaut |ω| = 2π × 120/60 = 4π rad/s. Au bord, v = 0,20 × 4π = 0,8π m/s, soit environ 2,51 m/s."
          }
        ]
      },

      {
        id: "tle-sp-ch8-l2",
        titre: "Leçon 2 : Moment d’une force",
        blocs: [
          {
            type: "introduction",
            titre: "Pourquoi pousser loin des gonds ?",
            texte: "Pour ouvrir une porte, il est généralement plus facile de pousser près de la poignée que près des gonds. L’effet de rotation d’une force dépend de son intensité, mais aussi de sa direction et de sa position par rapport à l’axe."
          },
          {
            type: "definition",
            titre: "Moment d’une force par rapport à un axe",
            texte: "Le moment algébrique MΔ(F) mesure l’effet de rotation de la force F autour de l’axe Δ. Dans le cas d’une force perpendiculaire à l’axe, sa valeur absolue est |MΔ(F)| = Fd, où d est la distance perpendiculaire entre l’axe et la droite d’action de la force. L’unité est le newton-mètre (N·m). Le signe est positif si la force tend à faire tourner dans le sens positif choisi, négatif dans le cas contraire."
          },
          {
            type: "remarque",
            titre: "Cas d’une force oblique",
            texte: "Si le point d’application est à la distance r de l’axe et si φ est l’angle entre le rayon et la force, tous deux dans un plan perpendiculaire à l’axe, alors |MΔ(F)| = rF|sin φ|. La force tangentielle donne le moment maximal rF. Une force dont la droite d’action passe par l’axe a un moment nul."
          },
          {
            type: "schema",
            titre: "Force tangentielle et bras de levier",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 200'><circle cx='70' cy='120' r='5' fill='#111827'/><line x1='70' y1='120' x2='260' y2='120' stroke='#2563eb' stroke-width='6'/><line x1='260' y1='120' x2='260' y2='35' stroke='#dc2626' stroke-width='3'/><path d='M 260 25 L 252 40 L 268 40 Z' fill='#dc2626'/><line x1='70' y1='150' x2='260' y2='150' stroke='#16a34a' stroke-width='2'/><line x1='70' y1='143' x2='70' y2='157' stroke='#16a34a' stroke-width='2'/><line x1='260' y1='143' x2='260' y2='157' stroke='#16a34a' stroke-width='2'/><text x='55' y='112' font-size='16'>O</text><text x='269' y='45' font-size='16'>F</text><text x='155' y='173' font-size='16'>d = r</text><text x='55' y='195' font-size='15'>L’axe passe par O, perpendiculairement au dessin.</text></svg>",
            legende: "La force est perpendiculaire au rayon : son bras de levier vaut r et son moment a pour valeur absolue Fr."
          },
          {
            type: "methode",
            titre: "Calculer un moment",
            texte: "1. Choisir et indiquer le sens positif de rotation.\n2. Repérer la droite d’action de la force.\n3. Déterminer le bras de levier d, distance perpendiculaire à l’axe, ou utiliser rF|sin φ| dans le cas plan.\n4. Calculer la valeur absolue du moment.\n5. Lui attribuer le signe correspondant au sens de rotation produit."
          },
          {
            type: "exemple",
            titre: "Ouvrir une porte",
            texte: "On pousse perpendiculairement une porte à 0,80 m de l’axe des gonds avec une force de 25 N. Le moment vaut en valeur absolue 25 × 0,80 = 20 N·m. Si l’ouverture est le sens positif, le moment de cette force est +20 N·m."
          },
          {
            type: "texte",
            titre: "Équilibre en rotation",
            texte: "Pour un solide soumis à des forces et à d’éventuels couples, maintenu en équilibre autour d’un axe fixe, la somme algébrique des moments extérieurs par rapport à cet axe est nulle : ΣMΔ = 0. Dans ce modèle, la réaction d’un axe idéal a un moment nul autour de cet axe. Cette condition concerne la rotation autour de l’axe ; elle ne suffit pas, à elle seule, pour établir l’équilibre d’un solide libre."
          }
        ]
      },

      {
        id: "tle-sp-ch8-l3",
        titre: "Leçon 3 : Dynamique de rotation",
        blocs: [
          {
            type: "definition",
            titre: "Moment d’inertie",
            texte: "Le moment d’inertie JΔ caractérise la répartition de la masse d’un solide par rapport à l’axe Δ. Son unité est le kg·m². Pour des masses ponctuelles mi situées à des distances ri de l’axe : JΔ = Σmi ri². Plus la masse est éloignée de l’axe, plus elle contribue au moment d’inertie."
          },
          {
            type: "tableau",
            titre: "Moments d’inertie usuels",
            entetes: ["Système et axe", "Moment d’inertie"],
            lignes: [
              ["Point matériel de masse m à la distance r de l’axe", "J = mr²"],
              ["Disque homogène de masse m et de rayon R, autour de son axe central", "J = ½mR²"],
              ["Anneau mince de masse m et de rayon R, autour de son axe central", "J = mR²"],
              ["Tige mince homogène de longueur L, autour d’un axe passant par son centre et perpendiculaire à la tige", "J = mL²/12"]
            ]
          },
          {
            type: "remarque",
            titre: "Attention à l’axe",
            texte: "Le moment d’inertie dépend du solide et de l’axe choisi. Les formules du tableau ne sont valables que pour les axes et les modèles indiqués. Pour le disque et l’anneau, l’axe central est perpendiculaire à leur plan."
          },
          {
            type: "texte",
            titre: "Relation fondamentale de la dynamique de rotation",
            texte: "Pour un solide indéformable tournant autour d’un axe fixe Δ dans un référentiel galiléen, la somme des moments extérieurs autour de cet axe vérifie ΣMΔ = JΔα. Les moments et α sont algébriques et utilisent le même sens positif. Si JΔ est constant et si le moment résultant est constant, α est constante."
          },
          {
            type: "methode",
            titre: "Résoudre un problème de rotation",
            texte: "1. Définir le système, le référentiel et le sens positif.\n2. Faire le bilan des actions extérieures et calculer leurs moments autour de l’axe.\n3. Écrire ΣMΔ = JΔα avec les signes.\n4. En déduire α, puis utiliser les relations horaires si α est constante.\n5. Vérifier les unités et la cohérence du sens du mouvement."
          },
          {
            type: "exemple",
            titre: "Mise en rotation d’un disque",
            texte: "Un disque homogène de masse 2,0 kg et de rayon 0,50 m tourne autour de son axe central fixe. Son moment d’inertie est J = ½ × 2,0 × 0,50² = 0,25 kg·m². Si le moment extérieur résultant constant est +1,0 N·m, alors α = 1,0/0,25 = +4,0 rad/s². Partant du repos, il atteint ω = 4,0 × 3,0 = 12 rad/s après 3,0 s."
          },
          {
            type: "remarque",
            titre: "Moment nul ne signifie pas toujours arrêt",
            texte: "Si ΣMΔ = 0, alors α = 0 : la vitesse angulaire reste constante. Le solide peut donc rester immobile ou poursuivre une rotation uniforme."
          }
        ]
      },

      {
        id: "tle-sp-ch8-l4",
        titre: "Leçon 4 : Travail et énergie de rotation",
        blocs: [
          {
            type: "definition",
            titre: "Énergie cinétique de rotation",
            texte: "Pour un solide indéformable tournant autour d’un axe fixe : Ec = ½JΔω². Elle s’exprime en joules (J) si JΔ est en kg·m² et ω en rad/s. L’énergie cinétique est positive ou nulle, quel que soit le sens de rotation."
          },
          {
            type: "texte",
            titre: "Travail d’un moment",
            texte: "Si un moment algébrique MΔ est constant pendant un déplacement angulaire Δθ, son travail est W = MΔΔθ, avec Δθ en radians. Le travail est positif si le moment accompagne le déplacement et négatif s’il s’y oppose. Pour un moment variable, il faut tenir compte de ses valeurs au cours du déplacement ; la formule du produit avec une seule valeur constante ne s’applique pas directement."
          },
          {
            type: "texte",
            titre: "Puissance et théorème de l’énergie cinétique",
            texte: "La puissance instantanée d’un moment est P = MΔω, en watts. Pour le solide en rotation autour de son axe fixe, la variation d’énergie cinétique entre deux positions est égale à la somme des travaux des actions extérieures : ΔEc = ΣWext. Un frottement qui s’oppose au mouvement fournit un travail négatif."
          },
          {
            type: "methode",
            titre: "Utiliser l’énergie",
            texte: "1. Identifier les états initial et final ainsi que le déplacement angulaire signé.\n2. Calculer Ec au début et à la fin avec ½Jω².\n3. Évaluer le travail de chaque moment extérieur, en tenant compte de son signe.\n4. Écrire Ec finale − Ec initiale = ΣWext.\n5. Résoudre et vérifier que l’énergie et la valeur de ω obtenues sont cohérentes."
          },
          {
            type: "exemple",
            titre: "Rotation sous l’action d’un moment constant",
            texte: "Un solide de moment d’inertie 0,40 kg·m² part du repos. Le moment extérieur résultant est constant et vaut +2,0 N·m pendant une rotation de +5,0 rad. Son travail est W = 2,0 × 5,0 = 10 J. Donc ½ × 0,40 × ω² = 10, d’où |ω| = √50 ≈ 7,1 rad/s. Comme le solide part du repos et accélère dans le sens positif, ω ≈ +7,1 rad/s."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre les unités",
            texte: "Un moment s’exprime en N·m et un travail en joules. Même si 1 N·m a les mêmes dimensions que 1 J, le moment et le travail sont des grandeurs physiques différentes. Le radian est sans dimension, mais le préciser aide à comprendre le calcul."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Une roue effectue 60 tours par minute. Calculer la valeur de sa vitesse angulaire en rad/s.",
        correction: "La roue effectue 60/60 = 1 tour par seconde. Donc |ω| = 2π × 1 = 2π rad/s, soit environ 6,28 rad/s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un point est situé à 0,30 m de l’axe d’une roue. La valeur de la vitesse angulaire de la roue est 10 rad/s. Calculer la vitesse du point.",
        correction: "On utilise v = r|ω|. Ainsi v = 0,30 × 10 = 3,0 m/s. Le vecteur vitesse est tangent au cercle décrit par le point."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une roue part du repos avec une accélération angulaire constante de +2,0 rad/s². Calculer sa vitesse angulaire après 4,0 s et l’angle parcouru pendant cette durée.",
        correction: "Avec ω₀ = 0, ω = ω₀ + αt = 2,0 × 4,0 = +8,0 rad/s. Le déplacement angulaire vaut Δθ = ω₀t + ½αt² = ½ × 2,0 × 4,0² = +16 rad."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une force tangentielle de 12 N s’exerce à 0,25 m d’un axe. Elle tend à faire tourner dans le sens positif. Calculer son moment.",
        correction: "Le bras de levier vaut 0,25 m. Le moment est positif : MΔ = +Fd = +12 × 0,25 = +3,0 N·m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une force de 20 N est appliquée dans le plan de rotation à 0,40 m de l’axe. Elle fait un angle de 30° avec le rayon. Calculer la valeur absolue de son moment.",
        correction: "|MΔ| = rF|sin 30°| = 0,40 × 20 × 0,5 = 4,0 N·m. Le signe dépend du sens de rotation que la force tend à produire."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un disque homogène de masse 4,0 kg et de rayon 0,20 m tourne autour de son axe central perpendiculaire à son plan. Calculer son moment d’inertie.",
        correction: "Pour ce disque, J = ½mR² = ½ × 4,0 × 0,20² = 0,080 kg·m²."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une barre est en équilibre autour d’un axe fixe. Une force tangentielle de 10 N appliquée à 0,30 m de l’axe crée un moment positif. Une autre force tangentielle, appliquée à 0,50 m de l’axe, crée un moment négatif. En négligeant les autres moments, calculer l’intensité de cette seconde force.",
        correction: "À l’équilibre, la somme des moments est nulle : 10 × 0,30 − F × 0,50 = 0. Donc F = 3,0/0,50 = 6,0 N."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux masses ponctuelles de 2,0 kg et 1,0 kg sont fixées respectivement à 0,20 m et 0,40 m d’un axe. La masse du support est négligeable. Calculer le moment d’inertie total.",
        correction: "J = m₁r₁² + m₂r₂² = 2,0 × 0,20² + 1,0 × 0,40² = 0,080 + 0,160 = 0,240 kg·m²."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un solide de moment d’inertie 0,50 kg·m² subit un moment extérieur résultant constant de +2,0 N·m. Il part du repos. Calculer son accélération angulaire et sa vitesse angulaire après 5,0 s.",
        correction: "ΣMΔ = Jα, donc α = 2,0/0,50 = +4,0 rad/s². Comme le solide part du repos, ω = αt = 4,0 × 5,0 = +20 rad/s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un solide tourne à +12 rad/s. Son accélération angulaire constante est de −3,0 rad/s². Après combien de temps s’arrête-t-il pour la première fois ? Quel angle a-t-il parcouru avant cet arrêt ?",
        correction: "À l’arrêt, 0 = 12 − 3,0t, donc t = 4,0 s. Le déplacement angulaire vaut Δθ = 12 × 4,0 + ½ × (−3,0) × 4,0² = 48 − 24 = +24 rad. Jusqu’à cet instant, le mouvement se fait dans le sens positif."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un disque possède un moment d’inertie de 0,25 kg·m² et tourne à 8,0 rad/s. Calculer son énergie cinétique de rotation.",
        correction: "Ec = ½Jω² = ½ × 0,25 × 8,0² = 8,0 J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un moteur exerce un moment constant de +5,0 N·m sur un arbre. Celui-ci tourne de +6,0 rad. Calculer le travail du moment moteur. Calculer aussi sa puissance instantanée lorsque ω = +4,0 rad/s.",
        correction: "W = MΔθ = 5,0 × 6,0 = +30 J. À l’instant où ω = +4,0 rad/s, P = Mω = 5,0 × 4,0 = +20 W."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un volant de moment d’inertie 2,0 kg·m² tourne à +10 rad/s. Un moment de freinage constant de −4,0 N·m agit seul autour de l’axe. Déterminer l’accélération angulaire, le temps d’arrêt et le déplacement angulaire jusqu’à l’arrêt.",
        correction: "La dynamique donne α = ΣMΔ/J = −4,0/2,0 = −2,0 rad/s². À l’arrêt, 0 = 10 − 2,0t, donc t = 5,0 s. Le déplacement est Δθ = 10 × 5,0 + ½ × (−2,0) × 5,0² = +25 rad. Vérification énergétique : l’énergie initiale vaut ½ × 2,0 × 10² = 100 J et le travail du frein vaut −4,0 × 25 = −100 J."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une poulie assimilée à un disque homogène de masse 4,0 kg et de rayon 0,50 m tourne autour de son axe fixe. Elle part du repos. Une force tangentielle constante de 6,0 N agit au bord dans le sens positif. Un frottement exerce un moment constant de −1,0 N·m. Calculer le moment d’inertie, le moment résultant et l’accélération angulaire. Déterminer la vitesse angulaire et l’angle parcouru après 3,0 s. Vérifier le résultat avec l’énergie.",
        correction: "Le moment d’inertie de la poulie est J = ½mR² = ½ × 4,0 × 0,50² = 0,50 kg·m².\nLe moment de la force vaut +FR = +6,0 × 0,50 = +3,0 N·m. Le moment résultant est donc +3,0 − 1,0 = +2,0 N·m.\nAinsi α = 2,0/0,50 = +4,0 rad/s². Après 3,0 s, ω = αt = +12 rad/s et Δθ = ½αt² = ½ × 4,0 × 3,0² = +18 rad.\nVérification : ΔEc = ½Jω² − 0 = ½ × 0,50 × 12² = 36 J. La somme des travaux vaut (3,0 − 1,0) × 18 = 36 J. Les résultats concordent."
      }
    ]
  }
]);
