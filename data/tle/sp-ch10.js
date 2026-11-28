enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch10",
    titre: "Chapitre 10 : Rappels sur les circuits électriques",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch10-l1",
        titre: "Leçon 1 : Intensité et tension",
        blocs: [
          {
            type: "introduction",
            titre: "Le circuit électrique",
            texte: "Un circuit électrique relie des dipôles : générateur, résistance, lampe ou interrupteur, par exemple. Dans un circuit fermé alimenté par un générateur adapté, un courant électrique peut circuler. Un circuit ouvert interrompt le passage du courant dans la branche concernée."
          },
          {
            type: "definition",
            titre: "Intensité du courant",
            texte: "L’intensité I mesure le débit algébrique de charge électrique : pour un courant constant, I = Δq/Δt. Elle s’exprime en ampères (A), la charge q en coulombs (C) et la durée en secondes (s). Le sens conventionnel du courant est celui du déplacement des charges positives. Dans un fil métallique, les électrons se déplacent globalement en sens opposé."
          },
          {
            type: "definition",
            titre: "Tension électrique",
            texte: "La tension UAB entre deux points A et B est la différence de potentiel UAB = VA − VB. Elle s’exprime en volts (V). On a UBA = −UAB. Une tension peut exister entre deux points même si aucun courant ne circule entre eux."
          },
          {
            type: "schema",
            titre: "Circuit simple",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 200'><line x1='70' y1='45' x2='320' y2='45' stroke='#374151' stroke-width='3'/><line x1='320' y1='45' x2='320' y2='155' stroke='#374151' stroke-width='3'/><line x1='320' y1='155' x2='70' y2='155' stroke='#374151' stroke-width='3'/><line x1='70' y1='155' x2='70' y2='115' stroke='#374151' stroke-width='3'/><line x1='70' y1='85' x2='70' y2='45' stroke='#374151' stroke-width='3'/><line x1='50' y1='85' x2='90' y2='85' stroke='#dc2626' stroke-width='3'/><line x1='58' y1='115' x2='82' y2='115' stroke='#2563eb' stroke-width='5'/><rect x='165' y='31' width='65' height='28' fill='white' stroke='#374151' stroke-width='2'/><path d='M 245 32 L 265 32' stroke='#16a34a' stroke-width='2'/><path d='M 270 32 L 260 27 L 260 37 Z' fill='#16a34a'/><text x='57' y='77' font-size='17'>+</text><text x='59' y='137' font-size='17'>−</text><text x='184' y='51' font-size='16'>R</text><text x='245' y='25' font-size='16'>I</text><text x='90' y='105' font-size='15'>Générateur</text></svg>",
            legende: "Le courant conventionnel sort de la borne positive du générateur et traverse la résistance dans le circuit extérieur. Le schéma représente un circuit fermé."
          },
          {
            type: "remarque",
            titre: "Signe d’une mesure",
            texte: "Une intensité ou une tension algébrique dépend du sens de référence choisi. Un résultat négatif signifie que le sens réel est opposé au sens choisi ; cela ne signifie pas que le calcul est nécessairement faux."
          },
          {
            type: "exemple",
            titre: "Charge transportée",
            texte: "Si un courant constant de 0,20 A circule pendant 30 s, la charge transportée en valeur est q = IΔt = 0,20 × 30 = 6,0 C."
          }
        ]
      },

      {
        id: "tle-sp-ch10-l2",
        titre: "Leçon 2 : Lois des circuits",
        blocs: [
          {
            type: "definition",
            titre: "Loi d’Ohm",
            texte: "Pour un conducteur ohmique de résistance R, la tension U à ses bornes et l’intensité I qui le traverse vérifient U = RI en convention récepteur : le courant entre par la borne choisie positive pour la tension. R s’exprime en ohms (Ω), U en volts et I en ampères."
          },
          {
            type: "texte",
            titre: "Dipôles en série",
            texte: "Dans une même branche sans dérivation, les dipôles sont traversés par la même intensité. Pour des résistances en série, la résistance équivalente est Req = R₁ + R₂ + ... . Les tensions orientées s’additionnent le long de la branche."
          },
          {
            type: "texte",
            titre: "Dipôles en dérivation",
            texte: "Des dipôles branchés entre les mêmes deux nœuds ont la même tension à leurs bornes. Pour des résistances en dérivation : 1/Req = 1/R₁ + 1/R₂ + ... . Pour deux résistances positives, Req = R₁R₂/(R₁ + R₂) et Req est inférieure à chacune d’elles."
          },
          {
            type: "schema",
            titre: "Deux résistances en dérivation",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 220'><line x1='70' y1='60' x2='350' y2='60' stroke='#374151' stroke-width='3'/><line x1='70' y1='160' x2='350' y2='160' stroke='#374151' stroke-width='3'/><line x1='140' y1='60' x2='140' y2='90' stroke='#374151' stroke-width='3'/><rect x='126' y='90' width='28' height='40' fill='white' stroke='#2563eb' stroke-width='2'/><line x1='140' y1='130' x2='140' y2='160' stroke='#374151' stroke-width='3'/><line x1='280' y1='60' x2='280' y2='90' stroke='#374151' stroke-width='3'/><rect x='266' y='90' width='28' height='40' fill='white' stroke='#dc2626' stroke-width='2'/><line x1='280' y1='130' x2='280' y2='160' stroke='#374151' stroke-width='3'/><circle cx='70' cy='60' r='4' fill='#111827'/><circle cx='70' cy='160' r='4' fill='#111827'/><text x='49' y='64' font-size='16'>A</text><text x='49' y='165' font-size='16'>B</text><text x='160' y='115' font-size='16'>R₁</text><text x='300' y='115' font-size='16'>R₂</text><text x='95' y='200' font-size='15'>Même tension UAB aux deux bornes</text></svg>",
            legende: "Les deux résistances sont reliées aux mêmes nœuds A et B. Si elles sont alimentées entre A et B, la tension à leurs bornes est la même."
          },
          {
            type: "definition",
            titre: "Loi des nœuds",
            texte: "À un nœud, la somme des intensités entrantes est égale à la somme des intensités sortantes. Par exemple, si I entre et si I₁ et I₂ sortent : I = I₁ + I₂. Cette loi traduit la conservation de la charge dans le modèle usuel des circuits."
          },
          {
            type: "definition",
            titre: "Loi des mailles",
            texte: "Dans une maille d’un circuit usuel, la somme algébrique des tensions orientées le long d’un parcours fermé est nulle. Il faut choisir un sens de parcours et respecter les orientations des tensions. Cette loi s’applique ici au modèle des circuits à constantes localisées, hors effets d’induction variables dans la maille."
          },
          {
            type: "exemple",
            titre: "Deux résistances en série",
            texte: "Deux résistances de 4 Ω et 8 Ω sont branchées en série sous une tension de 12 V. Req = 4 + 8 = 12 Ω, donc I = 12/12 = 1,0 A. Les tensions sont U₁ = 4 × 1,0 = 4 V et U₂ = 8 × 1,0 = 8 V : leur somme vaut 12 V."
          }
        ]
      },

      {
        id: "tle-sp-ch10-l3",
        titre: "Leçon 3 : Puissance, énergie et mesures",
        blocs: [
          {
            type: "definition",
            titre: "Puissance électrique",
            texte: "Pour un dipôle en convention récepteur, la puissance électrique reçue est P = UI. Elle s’exprime en watts (W). Si U et I sont constants pendant une durée Δt, l’énergie électrique reçue est E = PΔt = UIΔt, en joules (J) lorsque Δt est en secondes."
          },
          {
            type: "texte",
            titre: "Effet Joule",
            texte: "Un conducteur ohmique transforme l’énergie électrique reçue en énergie interne : c’est l’effet Joule. Pour une résistance R, avec la convention récepteur, P = RI² = U²/R. Ces deux formes résultent de U = RI."
          },
          {
            type: "remarque",
            titre: "Wattheure et joule",
            texte: "Une énergie peut aussi être exprimée en wattheures : 1 Wh = 3 600 J et 1 kWh = 3,6 × 10⁶ J. Le kilowattheure est une unité d’énergie, pas de puissance."
          },
          {
            type: "tableau",
            titre: "Utiliser les appareils de mesure",
            entetes: ["Appareil", "Branchement et précaution"],
            lignes: [
              ["Ampèremètre", "En série dans la branche où l’on mesure l’intensité ; choisir un calibre adapté."],
              ["Voltmètre", "En dérivation entre les deux points dont on mesure la tension ; respecter les bornes et le calibre."],
              ["Ohmmètre", "Aux bornes du composant hors tension, après l’avoir isolé si nécessaire du reste du circuit."]
            ]
          },
          {
            type: "methode",
            titre: "Préparer une mesure",
            texte: "1. Couper l’alimentation avant de modifier les branchements.\n2. Choisir la fonction, les bornes et le calibre adaptés ; en cas de doute sur une mesure de tension ou de courant, commencer par un calibre élevé compatible avec l’appareil.\n3. Brancher l’ampèremètre en série ou le voltmètre en dérivation.\n4. Faire vérifier le montage avant de l’alimenter, puis lire la mesure et son unité.\n5. Ne jamais utiliser l’ohmmètre sur un circuit alimenté. Ne pas placer un ampèremètre directement aux bornes d’un générateur."
          },
          {
            type: "exemple",
            titre: "Énergie dissipée",
            texte: "Une résistance reçoit une puissance constante de 12 W pendant 5 min, soit 300 s. L’énergie reçue est E = PΔt = 12 × 300 = 3 600 J = 1 Wh."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Les expériences pédagogiques doivent utiliser une alimentation basse tension adaptée, sous supervision et conformément aux consignes du matériel. Ne pas réaliser de montage sur le secteur domestique. Un court-circuit peut provoquer un échauffement important et endommager le matériel."
          }
        ]
      },

      {
        id: "tle-sp-ch10-l4",
        titre: "Leçon 4 : Générateur et méthode de résolution",
        blocs: [
          {
            type: "texte",
            titre: "Générateur idéal de tension",
            texte: "Dans le modèle idéal, un générateur de tension maintient une tension constante U à ses bornes, quelle que soit l’intensité demandée. Ce modèle a des limites : un générateur réel ne peut pas fournir une intensité illimitée."
          },
          {
            type: "texte",
            titre: "Générateur réel : modèle simple",
            texte: "Un générateur réel peut être modélisé par une force électromotrice E et une résistance interne r. Lorsqu’il débite un courant I, sa tension aux bornes est U = E − rI. E et U sont en volts, r en ohms et I en ampères. Cette relation utilise I positif lorsque le générateur fournit du courant."
          },
          {
            type: "remarque",
            titre: "Le modèle a ses limites",
            texte: "La relation U = E − rI est un modèle utile dans certaines conditions de fonctionnement. Elle ne décrit pas tous les comportements d’une pile ou d’une alimentation, notamment leurs limites de courant et leur évolution dans le temps."
          },
          {
            type: "methode",
            titre: "Résoudre un circuit simple",
            texte: "1. Repérer les branches, les nœuds et les dipôles en série ou en dérivation.\n2. Choisir les sens des courants et les orientations des tensions.\n3. Simplifier les associations de résistances lorsque cela est possible.\n4. Appliquer la loi d’Ohm, puis les lois des nœuds et des mailles si nécessaire.\n5. Retrouver les grandeurs de chaque branche et vérifier les unités, les signes et les lois du circuit."
          },
          {
            type: "exemple",
            titre: "Générateur réel et résistance",
            texte: "Un générateur de force électromotrice E = 12 V et de résistance interne r = 1 Ω alimente une résistance R = 5 Ω. Dans ce modèle, E = (R + r)I, donc I = 12/(5 + 1) = 2,0 A. La tension aux bornes de la résistance et du générateur est U = RI = 5 × 2,0 = 10 V. On retrouve U = E − rI = 12 − 1 × 2,0 = 10 V."
          },
          {
            type: "remarque",
            titre: "Vers les chapitres suivants",
            texte: "Ces lois et conventions serviront à étudier les condensateurs, les bobines et les circuits RC, LC ou RLC. Lorsque les grandeurs varient au cours du temps, on appliquera les relations instantanées adaptées à chaque dipôle."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Un courant constant de 0,50 A circule pendant 20 s. Calculer la charge transportée en valeur.",
        correction: "q = IΔt = 0,50 × 20 = 10 C."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "On mesure UAB = +6,0 V. Que vaut UBA ?",
        correction: "Les tensions inversées sont opposées : UBA = −UAB = −6,0 V."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une résistance de 10 Ω est traversée par un courant de 0,30 A. Calculer la tension à ses bornes en convention récepteur.",
        correction: "D’après la loi d’Ohm : U = RI = 10 × 0,30 = 3,0 V."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une résistance de 20 Ω est soumise à une tension de 10 V. Calculer l’intensité qui la traverse.",
        correction: "I = U/R = 10/20 = 0,50 A."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Deux résistances de 3 Ω et 7 Ω sont montées en série. Calculer leur résistance équivalente.",
        correction: "En série, les résistances s’additionnent : Req = 3 + 7 = 10 Ω."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À un nœud, un courant de 2,0 A entre et deux courants sortent. Le premier vaut 0,70 A. Calculer le second.",
        correction: "La loi des nœuds donne 2,0 = 0,70 + I₂. Donc I₂ = 1,30 A."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux résistances de 6 Ω et 3 Ω sont branchées en dérivation. Calculer leur résistance équivalente.",
        correction: "Pour deux résistances en dérivation : Req = R₁R₂/(R₁ + R₂) = 6 × 3/(6 + 3) = 2 Ω. Cette valeur est inférieure à chacune des deux résistances."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux résistances de 4 Ω et 12 Ω sont branchées en dérivation sous une tension de 12 V. Calculer les courants dans chaque branche puis le courant total.",
        correction: "La tension est la même aux bornes des deux résistances. I₁ = 12/4 = 3,0 A et I₂ = 12/12 = 1,0 A. La loi des nœuds donne I = I₁ + I₂ = 4,0 A."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une résistance de 8 Ω est parcourue par un courant de 2,0 A. Calculer la puissance qu’elle reçoit.",
        correction: "P = RI² = 8 × 2,0² = 32 W. On peut aussi calculer U = RI = 16 V, puis P = UI = 16 × 2,0 = 32 W."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un appareil de puissance constante 100 W fonctionne pendant 2,0 h. Calculer l’énergie consommée en Wh puis en joules.",
        correction: "E = PΔt = 100 × 2,0 = 200 Wh. Comme 1 Wh = 3 600 J, E = 200 × 3 600 = 720 000 J, soit 7,2 × 10⁵ J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On veut mesurer l’intensité dans une lampe et la tension à ses bornes. Comment branche-t-on les appareils ?",
        correction: "On branche l’ampèremètre en série avec la lampe, et le voltmètre en dérivation à ses bornes. On coupe l’alimentation avant de modifier le montage et on choisit des calibres adaptés."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un générateur réel de force électromotrice 9,0 V et de résistance interne 0,50 Ω débite un courant de 2,0 A. Calculer sa tension aux bornes.",
        correction: "Le générateur débite, donc U = E − rI = 9,0 − 0,50 × 2,0 = 8,0 V."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une résistance R₁ = 4 Ω est en série avec un ensemble constitué de R₂ = 6 Ω et R₃ = 3 Ω en dérivation. L’ensemble est alimenté par un générateur idéal de 12 V. Calculer la résistance équivalente, le courant total et les courants dans R₂ et R₃.",
        correction: "L’association en dérivation vaut R23 = 6 × 3/(6 + 3) = 2 Ω. La résistance totale est Req = 4 + 2 = 6 Ω.\nLe courant total vaut I = 12/6 = 2,0 A. La tension sur R₁ est U₁ = 4 × 2,0 = 8,0 V. Il reste 12 − 8,0 = 4,0 V aux bornes de chaque résistance en dérivation.\nI₂ = 4,0/6 ≈ 0,67 A et I₃ = 4,0/3 ≈ 1,33 A. Leur somme est bien 2,0 A."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un générateur de force électromotrice 12 V et de résistance interne 1 Ω alimente une résistance de 5 Ω. Calculer le courant, la tension aux bornes de la résistance, la puissance reçue par celle-ci et l’énergie qu’elle reçoit en 2 min. Vérifier la répartition de puissance dans le modèle.",
        correction: "La résistance totale du modèle vaut R + r = 5 + 1 = 6 Ω. Le courant est I = E/(R + r) = 12/6 = 2,0 A.\nLa tension sur la résistance est U = RI = 5 × 2,0 = 10 V. Sa puissance reçue vaut P = UI = 10 × 2,0 = 20 W.\nEn 2 min, soit 120 s, elle reçoit Eélec = PΔt = 20 × 120 = 2 400 J.\nVérification des puissances : la source idéale du modèle fournit EI = 12 × 2,0 = 24 W. La résistance extérieure reçoit 20 W et la résistance interne dissipe rI² = 1 × 2,0² = 4 W. On retrouve 20 + 4 = 24 W."
      }
    ]
  }
]);
