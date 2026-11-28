enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch17",
    titre: "Chapitre 17 : Oscillations électriques dans un circuit LC",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch17-l1",
        titre: "Leçon 1 : Le circuit LC idéal",
        blocs: [
          {
            type: "introduction",
            titre: "Un échange d’énergie",
            texte: "Un circuit LC associe un condensateur de capacité C et une bobine d’inductance L. Si le condensateur est initialement chargé et si les pertes sont négligeables, une fois le circuit fermé, la charge et le courant peuvent osciller. L’énergie passe périodiquement du condensateur à la bobine, puis de la bobine au condensateur."
          },
          {
            type: "texte",
            titre: "Hypothèses du modèle idéal",
            texte: "Nous considérons une bobine idéale de résistance nulle, un condensateur idéal et des fils sans résistance. Après la fermeture du circuit, aucun générateur n’intervient. La capacité C et l’inductance L sont constantes."
          },
          {
            type: "schema",
            titre: "Circuit LC fermé",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 220'><line x1='80' y1='50' x2='190' y2='50' stroke='#374151' stroke-width='3'/><path d='M 190 50 C 190 30 210 30 210 50 C 210 30 230 30 230 50 C 230 30 250 30 250 50 C 250 30 270 30 270 50' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='270' y1='50' x2='360' y2='50' stroke='#374151' stroke-width='3'/><line x1='360' y1='50' x2='360' y2='170' stroke='#374151' stroke-width='3'/><line x1='360' y1='170' x2='80' y2='170' stroke='#374151' stroke-width='3'/><line x1='80' y1='50' x2='80' y2='90' stroke='#374151' stroke-width='3'/><line x1='55' y1='90' x2='105' y2='90' stroke='#dc2626' stroke-width='3'/><line x1='55' y1='120' x2='105' y2='120' stroke='#dc2626' stroke-width='3'/><line x1='80' y1='120' x2='80' y2='170' stroke='#374151' stroke-width='3'/><text x='215' y='25' font-size='17'>L</text><text x='25' y='110' font-size='17'>C</text><text x='175' y='205' font-size='15'>Circuit idéal fermé</text></svg>",
            legende: "La bobine L et le condensateur C forment une boucle fermée. Dans le modèle idéal, leur résistance est négligée."
          },
          {
            type: "definition",
            titre: "Grandeurs étudiées",
            texte: "On note q la charge algébrique d’une armature du condensateur et uC = q/C la tension correspondante. On choisit le courant i entrant par cette armature : i = dq/dt. Avec cette convention, q et i peuvent être positifs ou négatifs pendant les oscillations."
          },
          {
            type: "texte",
            titre: "Équation différentielle",
            texte: "Dans la boucle idéale, la loi des mailles donne uL + uC = 0 lorsque les tensions sont prises en convention récepteur avec le même courant de boucle. Or uL = L di/dt et i = dq/dt. On obtient L d²q/dt² + q/C = 0, soit q'' + q/(LC) = 0."
          },
          {
            type: "remarque",
            titre: "Oscillateur électrique libre",
            texte: "Le circuit évolue librement après la mise en place des conditions initiales : aucun générateur ne l’entretient. Dans le modèle idéal, les oscillations ne s’amortissent pas. Un circuit réel possède des pertes : l’amplitude diminue généralement."
          }
        ]
      },

      {
        id: "tle-sp-ch17-l2",
        titre: "Leçon 2 : Période et grandeurs oscillantes",
        blocs: [
          {
            type: "definition",
            titre: "Pulsation, période et fréquence propres",
            texte: "L’équation q'' + q/(LC) = 0 décrit un oscillateur harmonique de pulsation propre ω₀ = 1/√(LC). Sa période propre est T₀ = 2π√(LC) et sa fréquence propre est f₀ = 1/T₀ = 1/(2π√(LC)). Utiliser L en henrys et C en farads pour obtenir T₀ en secondes."
          },
          {
            type: "texte",
            titre: "Charge et tension",
            texte: "Une solution générale est q(t) = Qm cos(ω₀t + φ), où Qm est l’amplitude de la charge. Puisque uC = q/C, on a uC(t) = (Qm/C) cos(ω₀t + φ). La tension et la charge sont en phase."
          },
          {
            type: "texte",
            titre: "Courant",
            texte: "Avec la convention i = dq/dt, on obtient i(t) = −Qmω₀ sin(ω₀t + φ). Son amplitude est Im = Qmω₀. Le courant est décalé d’un quart de période par rapport à la charge : lorsque |q| est maximal, i est nul ; lorsque q est nul, |i| est maximal."
          },
          {
            type: "schema",
            titre: "Charge et courant au cours du temps",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 230'><line x1='50' y1='115' x2='425' y2='115' stroke='#374151' stroke-width='2'/><path d='M 433 115 L 421 109 L 421 121 Z' fill='#374151'/><line x1='70' y1='205' x2='70' y2='20' stroke='#374151' stroke-width='2'/><path d='M 70 12 L 64 24 L 76 24 Z' fill='#374151'/><path d='M 70 45 C 115 45 115 185 160 185 C 205 185 205 45 250 45 C 295 45 295 185 340 185' fill='none' stroke='#2563eb' stroke-width='3'/><path d='M 70 115 C 93 115 93 185 115 185 C 138 185 138 115 160 115 C 183 115 183 45 205 45 C 228 45 228 115 250 115 C 273 115 273 185 295 185 C 318 185 318 115 340 115' fill='none' stroke='#dc2626' stroke-width='3'/><text x='260' y='40' font-size='15' fill='#2563eb'>q</text><text x='210' y='60' font-size='15' fill='#dc2626'>i</text><text x='242' y='135' font-size='15'>T₀</text><text x='435' y='120' font-size='16'>t</text></svg>",
            legende: "Courbes schématiques normalisées pour q(0) = Qm et i(0) = 0. Les échelles verticales de q et i ne sont pas comparables directement."
          },
          {
            type: "exemple",
            titre: "Période propre",
            texte: "Pour L = 0,10 H et C = 10 µF = 1,0 × 10⁻⁵ F, on a LC = 1,0 × 10⁻⁶ s². Donc T₀ = 2π√(LC) = 2π × 10⁻³ s ≈ 6,28 ms."
          },
          {
            type: "methode",
            titre: "Déterminer l’équation horaire",
            texte: "1. Calculer ω₀ = 1/√(LC).\n2. Écrire q(t) = Qm cos(ω₀t + φ).\n3. Utiliser q(0) et i(0) = q'(0) pour déterminer Qm et φ.\n4. Calculer uC = q/C et i = q' si nécessaire.\n5. Vérifier les valeurs initiales et les unités."
          }
        ]
      },

      {
        id: "tle-sp-ch17-l3",
        titre: "Leçon 3 : Énergie dans le circuit LC",
        blocs: [
          {
            type: "definition",
            titre: "Énergie du condensateur",
            texte: "Le condensateur stocke l’énergie électrique EC = ½CuC² = q²/(2C). Elle est maximale lorsque la valeur absolue de la charge est maximale."
          },
          {
            type: "definition",
            titre: "Énergie de la bobine",
            texte: "La bobine idéale stocke l’énergie magnétique EL = ½Li². Elle est maximale lorsque la valeur absolue du courant est maximale."
          },
          {
            type: "texte",
            titre: "Conservation de l’énergie",
            texte: "Dans le circuit LC idéal, l’énergie totale est constante : E = EC + EL = q²/(2C) + ½Li². Lorsque l’énergie du condensateur diminue, celle de la bobine augmente, et inversement."
          },
          {
            type: "schema",
            titre: "Échanges d’énergie pendant une oscillation",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 200'><rect x='20' y='45' width='90' height='80' fill='#dbeafe' stroke='#2563eb'/><rect x='130' y='45' width='90' height='80' fill='#dcfce7' stroke='#16a34a'/><rect x='240' y='45' width='90' height='80' fill='#dbeafe' stroke='#2563eb'/><rect x='350' y='45' width='90' height='80' fill='#dcfce7' stroke='#16a34a'/><text x='30' y='35' font-size='15'>t = 0</text><text x='135' y='35' font-size='15'>t = T₀/4</text><text x='245' y='35' font-size='15'>t = T₀/2</text><text x='355' y='35' font-size='15'>t = 3T₀/4</text><text x='30' y='80' font-size='14'>Condensateur</text><text x='42' y='102' font-size='14'>chargé</text><text x='140' y='80' font-size='14'>Courant</text><text x='142' y='102' font-size='14'>maximal</text><text x='250' y='80' font-size='14'>Charge</text><text x='250' y='102' font-size='14'>opposée</text><text x='360' y='80' font-size='14'>Courant</text><text x='362' y='102' font-size='14'>opposé</text><text x='45' y='165' font-size='15'>Exemple : q(0) = Qm et i(0) = 0</text></svg>",
            legende: "Aux quarts de période successifs, l’énergie est alternativement entièrement électrique puis entièrement magnétique."
          },
          {
            type: "exemple",
            titre: "Courant maximal",
            texte: "Un condensateur de 10 µF est initialement chargé à 10 V et relié à une bobine idéale de 0,10 H. L’énergie initiale vaut E = ½CU₀² = 5,0 × 10⁻⁴ J. Lorsque l’énergie est entièrement magnétique, ½LIm² = E, donc Im = √(2E/L) = 0,10 A."
          },
          {
            type: "remarque",
            titre: "Période des énergies",
            texte: "Pour une oscillation sinusoïdale non nulle, q et i changent de signe après une demi-période, mais leurs carrés reprennent les mêmes valeurs. Les énergies EC et EL ont donc une période T₀/2."
          }
        ]
      },

      {
        id: "tle-sp-ch17-l4",
        titre: "Leçon 4 : Oscillations réelles et méthode",
        blocs: [
          {
            type: "texte",
            titre: "Effet de la résistance",
            texte: "Dans un circuit réel, les fils et la bobine possèdent une résistance. Une partie de l’énergie est dissipée par effet Joule. Sans apport extérieur, l’énergie disponible diminue et les oscillations peuvent être amorties."
          },
          {
            type: "texte",
            titre: "Régimes possibles",
            texte: "Si l’amortissement est suffisamment faible, la charge et le courant continuent d’osciller avec une amplitude décroissante : c’est un régime pseudo-périodique. Si l’amortissement est trop important, le retour vers l’équilibre peut se produire sans oscillation. Le circuit RLC sera étudié au chapitre suivant."
          },
          {
            type: "tableau",
            titre: "Analogie avec un oscillateur mécanique",
            entetes: ["Oscillateur mécanique idéal", "Circuit LC idéal"],
            lignes: [
              ["Position x", "Charge q"],
              ["Vitesse v = dx/dt", "Courant i = dq/dt"],
              ["Masse m", "Inductance L"],
              ["Raideur k", "Inverse de la capacité 1/C"],
              ["Énergie cinétique ½mv²", "Énergie magnétique ½Li²"],
              ["Énergie élastique ½kx²", "Énergie électrique q²/(2C)"]
            ]
          },
          {
            type: "methode",
            titre: "Résoudre un exercice LC",
            texte: "1. Vérifier que le modèle idéal est demandé et convertir L et C en unités SI.\n2. Calculer ω₀, T₀ ou f₀ selon la question.\n3. Utiliser les conditions initiales pour déterminer q(t), uC(t) et i(t), en respectant les conventions.\n4. Pour une valeur maximale, utiliser si besoin la conservation de l’énergie.\n5. Vérifier les unités, les signes et les valeurs initiales."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Un condensateur peut conserver une tension après la coupure de l’alimentation. Les calculs proposés ne sont pas des consignes de montage. Toute manipulation doit être effectuée sous supervision, avec un matériel et une procédure adaptés."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quels sont les deux dipôles d’un circuit LC idéal ?",
        correction: "Un circuit LC idéal associe une bobine d’inductance L et un condensateur de capacité C. Leurs résistances et les autres pertes sont négligées."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Donner la relation entre la charge q d’une armature et la tension uC correspondante.",
        correction: "Pour un condensateur idéal, q = CuC, donc uC = q/C."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans la convention du chapitre, quelle est la relation entre le courant i et la charge q ?",
        correction: "Le courant est compté positif lorsqu’il entre par l’armature portant la charge q. Ainsi i = dq/dt."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans un circuit LC idéal, que vaut le courant lorsque la valeur absolue de la charge est maximale ?",
        correction: "La charge est alors à une extrémité de son oscillation et sa dérivée est nulle : i = dq/dt = 0."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle forme prend l’énergie stockée dans une bobine idéale parcourue par un courant ?",
        correction: "Elle est stockée sous forme d’énergie magnétique : EL = ½Li²."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans un circuit LC idéal, l’énergie totale augmente-t-elle, diminue-t-elle ou reste-t-elle constante ?",
        correction: "Elle reste constante : E = EC + EL. Les deux formes d’énergie s’échangent, mais aucune perte n’est prise en compte dans le modèle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour L = 0,10 H et C = 10 µF, calculer la période propre du circuit LC idéal.",
        correction: "C = 10⁻⁵ F. Donc T₀ = 2π√(LC) = 2π√(0,10 × 10⁻⁵) = 2π × 10⁻³ s ≈ 6,28 ms."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un circuit LC idéal possède une période de 4,0 ms. Calculer sa fréquence propre.",
        correction: "T₀ = 4,0 × 10⁻³ s. Ainsi f₀ = 1/T₀ = 250 Hz."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un circuit LC idéal, la capacité est multipliée par 4 sans changer L. Que devient la période propre ?",
        correction: "T₀ = 2π√(LC). Si C est multipliée par 4, T₀ est multipliée par √4 = 2."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "La charge d’un condensateur est q(t) = 2,0 × 10⁻⁴ cos(100t), en unités SI. Donner l’amplitude du courant dans la convention i = dq/dt.",
        correction: "i(t) = −2,0 × 10⁻⁴ × 100 sin(100t) = −0,020 sin(100t) A. L’amplitude du courant est Im = 0,020 A, soit 20 mA."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un condensateur de 20 µF est chargé sous 10 V. Calculer son énergie.",
        correction: "EC = ½CuC² = ½ × 20 × 10⁻⁶ × 10² = 1,0 × 10⁻³ J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une bobine idéale d’inductance 0,50 H est parcourue par un courant de 0,20 A. Calculer son énergie magnétique.",
        correction: "EL = ½Li² = ½ × 0,50 × 0,20² = 0,010 J."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un condensateur de 10 µF est initialement chargé à 20 V. Il est relié à une bobine idéale de 0,20 H, sans courant initial. Calculer l’énergie totale et la valeur maximale du courant.",
        correction: "L’énergie initiale est entièrement électrique : E = ½CU₀² = ½ × 10 × 10⁻⁶ × 20² = 2,0 × 10⁻³ J.\nLorsque le courant est maximal, E = ½LIm². Ainsi Im = √(2E/L) = √(2 × 2,0 × 10⁻³/0,20) = √0,020 ≈ 0,141 A."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un circuit LC idéal comporte L = 0,10 H et C = 10 µF. À t = 0, la tension du condensateur vaut +10 V et le courant est nul. On note q la charge de l’armature positive initiale et i = dq/dt. Calculer la pulsation, la période et la charge initiale. Déterminer q(t), i(t), l’énergie totale et la valeur maximale du courant. Préciser l’état à t = T₀/4.",
        correction: "C = 1,0 × 10⁻⁵ F. La pulsation est ω₀ = 1/√(LC) = 1/√(0,10 × 10⁻⁵) = 1,0 × 10³ rad/s. La période est T₀ = 2π/ω₀ ≈ 6,28 × 10⁻³ s.\nLa charge initiale est q(0) = CU₀ = 10⁻⁵ × 10 = 1,0 × 10⁻⁴ C. Comme i(0) = 0 et que q est initialement maximale, q(t) = 1,0 × 10⁻⁴ cos(1 000t) C.\nAvec i = dq/dt, i(t) = −0,10 sin(1 000t) A. La valeur maximale du courant est donc Im = 0,10 A.\nL’énergie totale est E = ½CU₀² = ½ × 10⁻⁵ × 10² = 5,0 × 10⁻⁴ J.\nÀ t = T₀/4, la phase vaut π/2 : q = 0, uC = 0 et i = −0,10 A. L’énergie est alors entièrement magnétique : ½Li² = 5,0 × 10⁻⁴ J."
      }
    ]
  }
]);
