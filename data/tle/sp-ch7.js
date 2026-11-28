enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch7",
    titre: "Chapitre 7 : Gravitation et satellites",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch7-l1",
        titre: "Leçon 1 : Interaction gravitationnelle",
        blocs: [
          {
            type: "introduction",
            titre: "Une attraction à distance",
            texte: "Deux corps possédant une masse exercent l’un sur l’autre une attraction gravitationnelle. Cette interaction explique notamment la chute des objets et le mouvement des satellites.\n\nPour établir les formules de ce chapitre, on modélise les corps par des points matériels ou par des corps sphériques dont la masse est répartie avec une symétrie sphérique."
          },
          {
            type: "definition",
            titre: "Loi de la gravitation universelle",
            texte: "Deux corps de masses m₁ et m₂, dont les centres sont séparés par une distance r, exercent l’un sur l’autre des forces attractives de même norme :\n\nF = Gm₁m₂/r².\n\nLa constante gravitationnelle vaut environ G = 6,67 × 10⁻¹¹ N·m²/kg². Les masses sont en kg, la distance entre les centres en m et la force en N."
          },
          {
            type: "texte",
            titre: "Direction et sens",
            texte: "La force exercée sur chaque corps est dirigée suivant la droite reliant les deux centres, vers l’autre corps.\n\nLes deux forces ont la même norme et des sens opposés, mais elles agissent sur deux corps différents : elles forment une paire d’actions réciproques."
          },
          {
            type: "exemple",
            titre: "Effet de la distance",
            texte: "Si les masses restent les mêmes et si la distance entre les centres est multipliée par 2, alors la force devient :\n\nF' = Gm₁m₂/(2r)² = F/4.\n\nLa force est donc divisée par 4."
          },
          {
            type: "remarque",
            titre: "Distance à utiliser",
            texte: "Dans cette formule, r est la distance entre les centres des corps modélisés. Pour un satellite à l’altitude h au-dessus d’une planète sphérique de rayon R, cette distance est r = R + h, et non simplement h."
          }
        ]
      },

      {
        id: "tle-sp-ch7-l2",
        titre: "Leçon 2 : Champ de pesanteur et altitude",
        blocs: [
          {
            type: "definition",
            titre: "Champ gravitationnel",
            texte: "À une distance r du centre d’un astre sphérique de masse M, la norme du champ gravitationnel créé par cet astre est :\n\ng(r) = GM/r².\n\nLe vecteur champ est dirigé vers le centre de l’astre. Dans ce modèle, une masse m placée en ce point subit une force gravitationnelle de norme F = mg(r)."
          },
          {
            type: "texte",
            titre: "À la surface et en altitude",
            texte: "Pour un astre de rayon R :\n\nÀ la surface : g₀ = GM/R².\nÀ l’altitude h : g(h) = GM/(R + h)².\n\nEn divisant ces deux expressions :\n\ng(h) = g₀[R/(R + h)]².\n\nLe champ diminue lorsque l’altitude augmente."
          },
          {
            type: "schema",
            titre: "Rayon, altitude et orbite",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 260'><circle cx='130' cy='140' r='65' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><circle cx='130' cy='140' r='108' fill='none' stroke='#94a3b8' stroke-width='2' stroke-dasharray='6 5'/><circle cx='238' cy='140' r='6' fill='#dc2626'/><circle cx='130' cy='140' r='3' fill='#334155'/><line x1='130' y1='140' x2='195' y2='140' stroke='#16a34a' stroke-width='3'/><line x1='195' y1='140' x2='238' y2='140' stroke='#f59e0b' stroke-width='3'/><text x='113' y='159' font-size='13'>O</text><text x='157' y='130' font-size='14'>R</text><text x='211' y='130' font-size='14'>h</text><text x='250' y='144' font-size='14'>Satellite</text><text x='65' y='236' font-size='13'>Distance au centre : r = R + h</text></svg>",
            legende: "R est le rayon de l’astre, h l’altitude du satellite et r la distance entre leurs centres."
          },
          {
            type: "exemple",
            titre: "Comparer deux altitudes",
            texte: "À une altitude égale au rayon terrestre, h = R. La distance au centre vaut alors r = 2R.\n\nDans ce modèle : g(h) = g₀(R/2R)² = g₀/4.\n\nSi g₀ est approximativement égal à 9,8 m/s², alors g(h) ≈ 2,45 m/s²."
          },
          {
            type: "remarque",
            titre: "Pesanteur et gravitation",
            texte: "Près de la surface terrestre, le champ de pesanteur utilisé dans les exercices est souvent assimilé au champ gravitationnel terrestre. Cette approximation néglige notamment certains effets liés à la rotation de la Terre."
          }
        ]
      },

      {
        id: "tle-sp-ch7-l3",
        titre: "Leçon 3 : Satellites en orbite circulaire",
        blocs: [
          {
            type: "definition",
            titre: "Modèle étudié",
            texte: "On étudie un satellite de masse m en orbite circulaire de rayon r autour d’un astre de masse M. On suppose que la gravitation de cet astre est la seule force exercée sur le satellite.\n\nLe mouvement est étudié dans un référentiel centré sur l’astre et supposé galiléen. Le rayon r est mesuré depuis le centre de l’astre."
          },
          {
            type: "texte",
            titre: "Vitesse orbitale",
            texte: "La force gravitationnelle fournit l’accélération centripète. Sa norme vérifie :\n\nGMm/r² = mv²/r.\n\nPour m > 0, on simplifie par m et on obtient :\n\nv = √(GM/r).\n\nDans ce modèle, la vitesse orbitale ne dépend pas de la masse du satellite."
          },
          {
            type: "definition",
            titre: "Période orbitale",
            texte: "La période T est la durée nécessaire pour effectuer un tour. Sur une orbite circulaire :\n\nT = 2πr/v.\n\nEn utilisant v = √(GM/r), on obtient :\n\nT = 2π√(r³/GM), soit T² = 4π²r³/(GM).\n\nPour un même astre, plus le rayon de l’orbite circulaire est grand, plus la période est grande."
          },
          {
            type: "schema",
            titre: "Forces et mouvement orbital",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 250'><defs><marker id='sp7-f' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0 0 L6 3 L0 6 Z' fill='#dc2626'/></marker><marker id='sp7-v' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0 0 L6 3 L0 6 Z' fill='#16a34a'/></marker></defs><circle cx='160' cy='135' r='38' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><circle cx='160' cy='135' r='90' fill='none' stroke='#94a3b8' stroke-dasharray='6 5'/><circle cx='250' cy='135' r='6' fill='#334155'/><line x1='250' y1='135' x2='205' y2='135' stroke='#dc2626' stroke-width='3' marker-end='url(#sp7-f)'/><line x1='250' y1='135' x2='250' y2='65' stroke='#16a34a' stroke-width='3' marker-end='url(#sp7-v)'/><text x='151' y='140' font-size='14'>O</text><text x='260' y='140' font-size='14'>S</text><text x='214' y='125' font-size='14'>F</text><text x='260' y='72' font-size='14'>v</text><text x='55' y='235' font-size='12'>Sens représenté : antihoraire</text></svg>",
            legende: "La force gravitationnelle est dirigée vers le centre O ; la vitesse est tangente à l’orbite circulaire."
          },
          {
            type: "exemple",
            titre: "Évolution d’une orbite à l’autre",
            texte: "Deux satellites suivent des orbites circulaires autour du même astre. Si le rayon de la seconde orbite vaut 4 fois celui de la première :\n\nv₂/v₁ = √(r₁/r₂) = 1/2.\n\nT₂/T₁ = √((r₂/r₁)³) = √64 = 8.\n\nLe second satellite est donc plus lent et sa période est 8 fois plus longue."
          }
        ]
      },

      {
        id: "tle-sp-ch7-l4",
        titre: "Leçon 4 : Satellites géostationnaires et méthode",
        blocs: [
          {
            type: "definition",
            titre: "Satellite géostationnaire",
            texte: "Un satellite géostationnaire apparaît immobile par rapport à un point de la surface terrestre. Dans le modèle idéal, son orbite est circulaire, située dans le plan de l’équateur, et il tourne dans le même sens que la Terre.\n\nSa période est égale à la période de rotation sidérale de la Terre, soit environ 23 h 56 min, et non exactement 24 h."
          },
          {
            type: "texte",
            titre: "Géostationnaire ou géosynchrone ?",
            texte: "Un satellite géosynchrone a une période égale à celle de la rotation terrestre, mais il n’est pas nécessairement fixe au-dessus d’un même point : son orbite peut par exemple être inclinée.\n\nUne période correcte est donc nécessaire mais ne suffit pas pour être géostationnaire."
          },
          {
            type: "methode",
            titre: "Résoudre un problème d’orbite circulaire",
            texte: "1. Identifier la masse M et le rayon R de l’astre, ainsi que l’altitude h du satellite.\n2. Convertir les données en unités SI : kg, m et s.\n3. Calculer le rayon orbital r = R + h.\n4. Utiliser v = √(GM/r), puis T = 2πr/v ou T = 2π√(r³/GM).\n5. Vérifier que le modèle d’orbite circulaire et les hypothèses indiquées sont applicables."
          },
          {
            type: "exemple",
            titre: "Trouver un rayon à partir d’une période",
            texte: "Pour une orbite circulaire, T² = 4π²r³/(GM). Si la période T est connue, on isole r :\n\nr³ = GMT²/(4π²), donc r = [GMT²/(4π²)]^(1/3).\n\nL’altitude au-dessus de l’astre est ensuite h = r − R."
          },
          {
            type: "remarque",
            titre: "Impesanteur apparente",
            texte: "Dans un satellite en orbite, la gravitation terrestre n’est pas nulle. Les astronautes et le satellite sont en chute libre autour de la Terre : c’est cette chute commune qui explique l’impesanteur apparente."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Deux corps s’attirent par gravitation. Que devient la force si la distance entre leurs centres est multipliée par 3, les masses restant constantes ?",
        correction: "La force est inversement proportionnelle au carré de la distance. Elle est donc divisée par 3² = 9."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une planète a un rayon R = 6 000 km. Un satellite est à une altitude h = 400 km. Calculer la distance r entre le satellite et le centre de la planète.",
        correction: "r = R + h = 6 000 + 400 = 6 400 km, soit 6,4 × 10⁶ m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Vers où est dirigée la force gravitationnelle exercée par la Terre sur un satellite ?",
        correction: "Dans le modèle d’une Terre sphérique, elle est dirigée vers le centre de la Terre."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un satellite suit une orbite circulaire. Quelle est la direction de sa vitesse par rapport à son orbite ?",
        correction: "Sa vitesse est tangente à l’orbite au point où il se trouve."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pourquoi un satellite géosynchrone n’est-il pas nécessairement géostationnaire ?",
        correction: "Il possède la même période que la rotation terrestre, mais son orbite peut ne pas être circulaire dans le plan équatorial. Il ne reste alors pas nécessairement au-dessus du même point."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Calculer la force gravitationnelle entre deux masses de 10 kg et 20 kg distantes de 2 m. Prendre G = 6,67 × 10⁻¹¹ N·m²/kg² et assimiler les corps à des points matériels.",
        correction: "F = Gm₁m₂/r² = 6,67 × 10⁻¹¹ × 10 × 20/2² = 3,335 × 10⁻⁹ N."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "À une altitude h égale au rayon R d’une planète, comparer g(h) à g₀, sa valeur à la surface.",
        correction: "r = R + h = 2R. Donc g(h) = g₀(R/2R)² = g₀/4."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour deux orbites circulaires autour d’un même astre, le rayon de la deuxième est 4 fois celui de la première. Comparer les vitesses.",
        correction: "v = √(GM/r), donc v₂/v₁ = √(r₁/r₂) = √(1/4) = 1/2. Le deuxième satellite va deux fois moins vite."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un satellite parcourt une orbite circulaire de rayon r = 7 × 10⁶ m à la vitesse constante v = 7 × 10³ m/s. Calculer sa période en fonction de π.",
        correction: "T = 2πr/v = 2π × 7 × 10⁶/(7 × 10³) = 2 000π s, soit environ 6 283 s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux satellites sont sur des orbites circulaires de même rayon autour de la même planète. Le second a une masse deux fois plus grande. Comparer leurs vitesses orbitales dans le modèle du cours.",
        correction: "La formule v = √(GM/r) ne dépend pas de la masse du satellite. Leurs vitesses orbitales ont donc la même norme."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un satellite est-il nécessairement hors de l’attraction terrestre lorsqu’il est en orbite ? Expliquer.",
        correction: "Non. La gravitation terrestre agit sur le satellite et fournit l’accélération vers le centre nécessaire au mouvement orbital."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Pour une planète, on donne GM = 4 × 10¹⁴ m³/s². Un satellite suit une orbite circulaire de rayon 1 × 10⁷ m. Calculer sa vitesse.",
        correction: "v = √(GM/r) = √(4 × 10¹⁴/10⁷) = √(4 × 10⁷) = 2√10 × 10³ m/s, soit environ 6,32 × 10³ m/s."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Deux satellites suivent des orbites circulaires autour d’un même astre. Le rayon de la deuxième orbite est 9 fois celui de la première. Comparer leurs périodes.",
        correction: "T² est proportionnel à r³. Donc T₂/T₁ = √(9³) = √729 = 27. La deuxième période est 27 fois plus grande."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse. Une planète sphérique a un rayon R = 6 × 10⁶ m et GM = 4 × 10¹⁴ m³/s². Un satellite suit une orbite circulaire à l’altitude h = 4 × 10⁶ m. 1. Calculer le rayon orbital. 2. Calculer la vitesse orbitale. 3. Exprimer puis estimer la période.",
        correction: "1. r = R + h = 6 × 10⁶ + 4 × 10⁶ = 1 × 10⁷ m.\n2. v = √(GM/r) = √(4 × 10⁷) = 2√10 × 10³ ≈ 6,32 × 10³ m/s.\n3. T = 2πr/v = 2π × 10⁷/(2√10 × 10³) = 1 000π√10 s, soit environ 9 935 s, ou environ 2 h 46 min."
      }
    ]
  }
]);
