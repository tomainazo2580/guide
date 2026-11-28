enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch15",
    titre: "Chapitre 15 : Alternateur et haut-parleur",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch15-l1",
        titre: "Leçon 1 : Principe de l’alternateur",
        blocs: [
          {
            type: "introduction",
            titre: "De l’énergie mécanique à l’énergie électrique",
            texte: "Un alternateur transforme une partie de l’énergie mécanique qu’il reçoit en énergie électrique. Son fonctionnement repose sur l’induction électromagnétique : une variation du flux magnétique à travers un circuit produit une force électromotrice induite."
          },
          {
            type: "texte",
            titre: "Rotor et stator",
            texte: "Un alternateur comporte une partie mobile, le rotor, et une partie fixe, le stator. Selon la construction, le champ magnétique peut être produit par des aimants ou des électroaimants. Le mouvement relatif entre la source du champ et les bobinages fait varier le flux magnétique qui les traverse."
          },
          {
            type: "schema",
            titre: "Modèle simplifié d’une bobine tournante",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 230'><rect x='20' y='75' width='65' height='80' fill='#ef4444' stroke='#374151'/><rect x='375' y='75' width='65' height='80' fill='#3b82f6' stroke='#374151'/><text x='43' y='122' font-size='22' fill='white'>N</text><text x='397' y='122' font-size='22' fill='white'>S</text><line x1='100' y1='115' x2='350' y2='115' stroke='#16a34a' stroke-width='2'/><path d='M 358 115 L 345 109 L 345 121 Z' fill='#16a34a'/><text x='215' y='105' font-size='17'>B</text><rect x='195' y='55' width='70' height='120' fill='none' stroke='#2563eb' stroke-width='4'/><circle cx='230' cy='115' r='4' fill='#374151'/><path d='M 190 35 Q 230 10 270 35' fill='none' stroke='#374151' stroke-width='2'/><path d='M 278 40 L 264 37 L 270 28 Z' fill='#374151'/><text x='185' y='210' font-size='15'>Bobine en rotation</text></svg>",
            legende: "Schéma de principe : le mouvement relatif de la bobine et du champ entraîne une variation du flux. Les détails de l’axe et des connexions ne sont pas représentés."
          },
          {
            type: "texte",
            titre: "Un modèle de bobine tournante",
            texte: "Considérons une bobine rigide de N spires identiques, de surface S chacune, tournant à vitesse angulaire constante dans un champ uniforme de valeur B. L’axe de rotation est perpendiculaire au champ. Si la normale aux spires fait l’angle θ(t) = ωt + φ avec B, le flux par spire est Φ(t) = BS cos(ωt + φ)."
          },
          {
            type: "definition",
            titre: "Force électromotrice induite",
            texte: "La loi de Faraday donne e(t) = −N dΦ/dt. Dans le modèle précédent, on obtient e(t) = NBSω sin(ωt + φ), pour des orientations cohérentes. Son amplitude est Em = NBSω. La force électromotrice est sinusoïdale et change de signe périodiquement."
          },
          {
            type: "remarque",
            titre: "Force électromotrice et tension aux bornes",
            texte: "La force électromotrice e décrit l’induction dans le modèle. La tension disponible aux bornes d’un alternateur réel peut être différente lorsqu’il alimente une charge, notamment à cause de sa résistance et d’autres effets internes."
          },
          {
            type: "exemple",
            titre: "Amplitude de la force électromotrice",
            texte: "Pour N = 100, B = 0,20 T, S = 0,010 m² et ω = 50 rad/s, l’amplitude vaut Em = NBSω = 100 × 0,20 × 0,010 × 50 = 10 V."
          }
        ]
      },

      {
        id: "tle-sp-ch15-l2",
        titre: "Leçon 2 : Grandeurs alternatives sinusoïdales",
        blocs: [
          {
            type: "definition",
            titre: "Période, fréquence et pulsation",
            texte: "Pour une grandeur sinusoïdale u(t) = Um sin(ωt + φ), Um est l’amplitude, T la période, f la fréquence et ω la pulsation. Les relations sont f = 1/T et ω = 2πf = 2π/T. Dans le modèle simple d’une bobine tournant à vitesse angulaire constante, la pulsation électrique est égale à la vitesse angulaire de rotation."
          },
          {
            type: "schema",
            titre: "Tension sinusoïdale",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='45' y1='110' x2='425' y2='110' stroke='#374151' stroke-width='2'/><path d='M 433 110 L 421 104 L 421 116 Z' fill='#374151'/><line x1='65' y1='195' x2='65' y2='20' stroke='#374151' stroke-width='2'/><path d='M 65 12 L 59 24 L 71 24 Z' fill='#374151'/><path d='M 65 110 C 88 110 90 45 112 45 C 135 45 137 110 160 110 C 183 110 185 175 207 175 C 230 175 232 110 255 110 C 278 110 280 45 302 45 C 325 45 327 110 350 110 C 373 110 375 175 397 175' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='65' y1='45' x2='302' y2='45' stroke='#9ca3af' stroke-dasharray='5 4'/><line x1='65' y1='175' x2='397' y2='175' stroke='#9ca3af' stroke-dasharray='5 4'/><text x='15' y='50' font-size='15'>+Um</text><text x='15' y='180' font-size='15'>−Um</text><text x='245' y='130' font-size='15'>T</text><text x='435' y='115' font-size='16'>t</text><text x='72' y='20' font-size='16'>u</text></svg>",
            legende: "Exemple avec φ = 0 : la tension varie entre −Um et +Um et retrouve le même état après une période T."
          },
          {
            type: "definition",
            titre: "Valeur efficace",
            texte: "La valeur efficace d’une tension périodique est définie à partir de la moyenne de son carré : Ueff = √(moyenne de u²). Elle correspond à la tension continue qui produirait la même puissance moyenne dans une même résistance. Pour une tension sinusoïdale pure : Ueff = Um/√2. De même, pour un courant sinusoïdal pur : Ieff = Im/√2."
          },
          {
            type: "remarque",
            titre: "Attention à la forme du signal",
            texte: "Les relations Ueff = Um/√2 et Ieff = Im/√2 sont valables pour des signaux sinusoïdaux purs. Elles ne s’appliquent pas automatiquement à un signal d’une autre forme."
          },
          {
            type: "exemple",
            titre: "Amplitude et valeur efficace",
            texte: "Une tension sinusoïdale d’amplitude Um = 10√2 V possède une valeur efficace Ueff = 10√2/√2 = 10 V."
          },
          {
            type: "texte",
            titre: "Résistance alimentée en régime sinusoïdal",
            texte: "Pour une résistance idéale R, u = Ri à chaque instant : tension et courant sont en phase. La puissance moyenne reçue est Pmoy = Ueff Ieff = RIeff² = Ueff²/R. Pour d’autres dipôles, un déphasage peut exister : le produit Ueff Ieff ne donne alors pas toujours la puissance moyenne."
          }
        ]
      },

      {
        id: "tle-sp-ch15-l3",
        titre: "Leçon 3 : Le haut-parleur électrodynamique",
        blocs: [
          {
            type: "introduction",
            titre: "De l’énergie électrique au son",
            texte: "Un haut-parleur électrodynamique transforme une partie de l’énergie électrique reçue en énergie mécanique, puis en énergie transportée par une onde sonore. Il utilise notamment une bobine mobile, un aimant permanent et une membrane."
          },
          {
            type: "schema",
            titre: "Éléments d’un haut-parleur",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 230'><rect x='45' y='65' width='70' height='100' fill='#ef4444' stroke='#374151'/><text x='57' y='120' font-size='16' fill='white'>Aimant</text><rect x='145' y='80' width='45' height='70' fill='#dbeafe' stroke='#2563eb' stroke-width='3'/><text x='142' y='175' font-size='15'>Bobine</text><line x1='190' y1='95' x2='295' y2='45' stroke='#374151' stroke-width='3'/><line x1='190' y1='135' x2='295' y2='185' stroke='#374151' stroke-width='3'/><line x1='295' y1='45' x2='295' y2='185' stroke='#374151' stroke-width='3'/><text x='300' y='120' font-size='15'>Membrane</text><path d='M 350 80 Q 380 115 350 150 M 375 65 Q 420 115 375 165' fill='none' stroke='#16a34a' stroke-width='2'/><text x='335' y='205' font-size='15'>Onde sonore</text></svg>",
            legende: "Schéma de principe non à l’échelle : la bobine mobile entraîne la membrane, qui met l’air en vibration. La géométrie réelle du champ n’est pas détaillée."
          },
          {
            type: "texte",
            titre: "Rôle de la force de Laplace",
            texte: "La bobine est parcourue par un courant et placée dans le champ magnétique de l’aimant. Les forces de Laplace sur ses conducteurs possèdent une résultante qui peut déplacer la bobine suivant son axe. La bobine étant liée à la membrane, celle-ci se déplace avec elle."
          },
          {
            type: "texte",
            titre: "Du courant variable à la vibration",
            texte: "Quand le courant change de sens, la force motrice magnétique change de sens. Un courant variable peut ainsi entraîner des mouvements de va-et-vient de la membrane. Ces mouvements créent des variations de pression qui se propagent dans l’air : c’est une onde sonore."
          },
          {
            type: "remarque",
            titre: "Un système réel",
            texte: "Le mouvement de la membrane dépend aussi de sa masse, de sa suspension, des frottements, du circuit électrique et de la fréquence du signal. L’amplitude du déplacement n’est donc pas déterminée par le courant seul dans tous les cas."
          },
          {
            type: "exemple",
            titre: "Inversion du courant",
            texte: "Si le champ de l’aimant reste inchangé et si le courant dans la bobine s’inverse, la force de Laplace s’inverse. Dans le modèle simplifié, la force pousse alors la bobine dans le sens opposé."
          }
        ]
      },

      {
        id: "tle-sp-ch15-l4",
        titre: "Leçon 4 : Bilans et méthodes",
        blocs: [
          {
            type: "tableau",
            titre: "Comparer les deux dispositifs",
            entetes: ["Dispositif", "Conversion principale et phénomène"],
            lignes: [
              ["Alternateur", "Énergie mécanique vers énergie électrique ; induction électromagnétique."],
              ["Haut-parleur électrodynamique", "Énergie électrique vers énergie mécanique puis sonore ; force de Laplace sur une bobine mobile."]
            ]
          },
          {
            type: "texte",
            titre: "Bilan énergétique",
            texte: "La totalité de l’énergie reçue n’est généralement pas transformée en énergie utile. Dans un alternateur ou un haut-parleur réel, une partie peut être dissipée sous forme d’énergie interne, notamment par effet Joule et par frottements. Le rendement est le rapport de l’énergie utile à l’énergie reçue, ou des puissances correspondantes dans des conditions adaptées."
          },
          {
            type: "methode",
            titre: "Étudier un alternateur simplifié",
            texte: "1. Identifier N, B, S et la vitesse angulaire ω.\n2. Écrire le flux par spire Φ = BS cos(ωt + φ), en vérifiant les orientations.\n3. Appliquer e = −N dΦ/dt.\n4. Identifier l’amplitude Em = NBSω, puis T = 2π/ω et f = ω/(2π).\n5. Si l’on demande la valeur efficace d’une tension sinusoïdale, utiliser Um/√2 en distinguant la tension aux bornes de la force électromotrice du modèle."
          },
          {
            type: "methode",
            titre: "Étudier un haut-parleur",
            texte: "1. Identifier le champ de l’aimant et le courant dans la bobine.\n2. Utiliser la force de Laplace pour comprendre le déplacement de la bobine.\n3. Relier le mouvement de la bobine à celui de la membrane.\n4. Expliquer que la membrane met l’air en vibration et crée une onde sonore.\n5. Pour un dispositif réel, tenir compte des limites du modèle et des pertes."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Les valeurs numériques sont des données de calcul. Les expériences doivent être réalisées avec une alimentation et un matériel adaptés, sous supervision. Ne pas brancher directement un haut-parleur ou un montage expérimental sur le secteur domestique."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle conversion d’énergie un alternateur réalise-t-il principalement ?",
        correction: "Un alternateur transforme une partie de l’énergie mécanique reçue en énergie électrique par induction électromagnétique."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Nommer les parties mobile et fixe d’un alternateur.",
        correction: "La partie mobile est le rotor ; la partie fixe est le stator."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une tension sinusoïdale a une période de 0,020 s. Calculer sa fréquence.",
        correction: "f = 1/T = 1/0,020 = 50 Hz."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une tension sinusoïdale a une amplitude de 12√2 V. Calculer sa valeur efficace.",
        correction: "Pour une sinusoïde pure, Ueff = Um/√2 = 12√2/√2 = 12 V."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel phénomène permet à la bobine mobile d’un haut-parleur d’être mise en mouvement par un courant ?",
        correction: "La bobine parcourue par un courant est placée dans le champ de l’aimant. Les forces de Laplace exercées sur ses conducteurs peuvent produire une force résultante qui la déplace."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que devient la force de Laplace sur la bobine d’un haut-parleur si le courant s’inverse, le champ restant inchangé ?",
        correction: "La force magnétique s’inverse lorsque le courant s’inverse et que le champ reste inchangé."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une bobine de 200 spires de surface 0,0050 m² tourne dans un champ de 0,10 T à 100 rad/s. Calculer l’amplitude de la force électromotrice induite dans le modèle simple.",
        correction: "Em = NBSω = 200 × 0,10 × 0,0050 × 100 = 10 V."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une grandeur sinusoïdale a une fréquence de 25 Hz. Calculer sa période et sa pulsation.",
        correction: "T = 1/f = 1/25 = 0,040 s. La pulsation est ω = 2πf = 50π rad/s, soit environ 157 rad/s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une résistance de 20 Ω est alimentée par une tension sinusoïdale de valeur efficace 10 V. Calculer le courant efficace et la puissance moyenne reçue.",
        correction: "Ieff = Ueff/R = 10/20 = 0,50 A. Pour une résistance idéale, Pmoy = Ueff Ieff = 10 × 0,50 = 5,0 W."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une bobine tournante reçoit un flux par spire Φ(t) = 0,0020 cos(50t), en webers. Elle comporte 100 spires. Déterminer e(t).",
        correction: "dΦ/dt = −0,0020 × 50 sin(50t) = −0,10 sin(50t) Wb/s. Donc e(t) = −N dΦ/dt = +10 sin(50t) V."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une bobine d’alternateur tourne à 1 500 tours/min dans le modèle simple où une rotation correspond à une période électrique. Calculer la fréquence de la tension.",
        correction: "La fréquence de rotation est 1 500/60 = 25 tours/s. Une rotation correspondant ici à une période électrique, la fréquence de la tension est 25 Hz."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Expliquer comment une membrane de haut-parleur produit une onde sonore dans l’air.",
        correction: "La membrane se déplace en va-et-vient et met l’air voisin en vibration. Elle crée des variations de pression qui se propagent dans l’air sous forme d’onde sonore."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une bobine de 100 spires de surface 0,020 m² tourne à 20 rad/s dans un champ uniforme de 0,50 T. Dans le modèle simple, le flux par spire est maximal et positif à t = 0. Déterminer Φ(t), e(t), l’amplitude de e et sa période.",
        correction: "À t = 0, la phase peut être prise nulle. Le flux par spire est Φ(t) = BS cos(ωt) = 0,50 × 0,020 cos(20t) = 0,010 cos(20t) Wb.\nLa loi de Faraday donne e(t) = −100 dΦ/dt = 20 sin(20t) V. Son amplitude est 20 V et sa période est T = 2π/20 = π/10 s ≈ 0,314 s."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un alternateur est modélisé par une bobine de 250 spires de surface 0,010 m², tournant à 40 rad/s dans un champ uniforme de 0,20 T. À t = 0, le flux par spire est maximal et positif. Déterminer la force électromotrice e(t), son amplitude, sa fréquence et sa valeur efficace. On suppose ensuite qu’un générateur idéal fournit cette tension à une résistance de 10 Ω. Calculer le courant efficace et la puissance moyenne reçue par la résistance.",
        correction: "Le flux par spire est Φ(t) = BS cos(ωt) = 0,20 × 0,010 cos(40t) = 0,0020 cos(40t) Wb.\nPar la loi de Faraday, e(t) = −250 dΦ/dt = 20 sin(40t) V. L’amplitude est Em = 20 V.\nLa fréquence est f = ω/(2π) = 40/(2π) ≈ 6,37 Hz. La valeur efficace de cette force électromotrice sinusoïdale est Eeff = 20/√2 ≈ 14,1 V.\nAvec le générateur idéal supposé, Ueff = Eeff. Le courant efficace dans la résistance vaut Ieff = Ueff/R = (20/√2)/10 = √2 A ≈ 1,41 A. La puissance moyenne reçue est Pmoy = Ueff²/R = (20/√2)²/10 = 20 W."
      }
    ]
  }
]);
