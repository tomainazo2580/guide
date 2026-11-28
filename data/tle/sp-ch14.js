enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch14",
    titre: "Chapitre 14 : Induction électromagnétique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch14-l1",
        titre: "Leçon 1 : Découvrir l’induction",
        blocs: [
          {
            type: "introduction",
            titre: "Produire une tension par variation",
            texte: "Lorsqu’un aimant se déplace près d’une bobine, une tension peut apparaître aux bornes de celle-ci. Si la bobine appartient à un circuit fermé, un courant peut circuler. Ce phénomène est appelé induction électromagnétique. Il intervient notamment dans les alternateurs et les transformateurs."
          },
          {
            type: "texte",
            titre: "Ce qui provoque l’induction",
            texte: "L’induction apparaît lorsque le flux magnétique à travers le circuit varie. Cette variation peut être due au déplacement d’un aimant, à la rotation d’une bobine ou à la variation d’un champ magnétique. Un champ constant ne produit pas nécessairement une tension induite : c’est la variation du flux qui compte."
          },
          {
            type: "schema",
            titre: "Aimant approché d’une bobine",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><rect x='50' y='85' width='65' height='40' fill='#3b82f6' stroke='#374151'/><rect x='115' y='85' width='65' height='40' fill='#ef4444' stroke='#374151'/><text x='75' y='111' font-size='18' fill='white'>S</text><text x='140' y='111' font-size='18' fill='white'>N</text><line x1='185' y1='70' x2='225' y2='70' stroke='#374151' stroke-width='2'/><path d='M 233 70 L 221 64 L 221 76 Z' fill='#374151'/><ellipse cx='275' cy='105' rx='12' ry='40' fill='none' stroke='#2563eb' stroke-width='3'/><ellipse cx='290' cy='105' rx='12' ry='40' fill='none' stroke='#2563eb' stroke-width='3'/><ellipse cx='305' cy='105' rx='12' ry='40' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='275' y1='145' x2='275' y2='175' stroke='#374151' stroke-width='2'/><line x1='305' y1='145' x2='305' y2='175' stroke='#374151' stroke-width='2'/><line x1='275' y1='175' x2='305' y2='175' stroke='#374151' stroke-width='2'/><text x='245' y='205' font-size='15'>Bobine fermée</text><text x='70' y='155' font-size='15'>Aimant en mouvement</text></svg>",
            legende: "L’approche de l’aimant modifie le flux à travers la bobine. Dans le circuit fermé, un courant induit apparaît pendant cette variation."
          },
          {
            type: "remarque",
            titre: "Circuit ouvert ou fermé",
            texte: "Une force électromotrice induite peut exister même si le circuit est ouvert. Pour obtenir un courant durable dans le modèle usuel, il faut un circuit fermé. Si le flux cesse de varier, la force électromotrice d’induction devient nulle."
          },
          {
            type: "exemple",
            titre: "Approcher puis éloigner l’aimant",
            texte: "Si l’on approche un aimant d’une bobine puis qu’on l’éloigne, le sens de variation du flux s’inverse. À orientation identique du circuit, la force électromotrice induite change alors de signe. Le sens du courant dans un circuit simple résistif change également."
          }
        ]
      },

      {
        id: "tle-sp-ch14-l2",
        titre: "Leçon 2 : Flux magnétique et loi de Faraday",
        blocs: [
          {
            type: "definition",
            titre: "Flux magnétique",
            texte: "Pour une surface plane de valeur S placée dans un champ uniforme B, le flux orienté est Φ = BS cos θ, où θ est l’angle entre le champ et la normale choisie à la surface. Le flux s’exprime en webers (Wb), avec 1 Wb = 1 T·m². Le signe dépend du choix de la normale."
          },
          {
            type: "schema",
            titre: "Champ et normale à une surface",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 220'><polygon points='90,90 245,90 300,155 145,155' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><line x1='190' y1='125' x2='190' y2='35' stroke='#16a34a' stroke-width='3'/><path d='M 190 27 L 183 40 L 197 40 Z' fill='#16a34a'/><text x='200' y='45' font-size='16'>normale n</text><line x1='190' y1='125' x2='270' y2='45' stroke='#dc2626' stroke-width='3'/><path d='M 277 38 L 263 43 L 272 52 Z' fill='#dc2626'/><text x='280' y='48' font-size='16'>B</text><path d='M 190 85 A 40 40 0 0 1 218 97' fill='none' stroke='#374151' stroke-width='2'/><text x='208' y='82' font-size='16'>θ</text><text x='145' y='180' font-size='16'>Surface S</text></svg>",
            legende: "L’angle θ est mesuré entre le champ B et la normale choisie à la surface, et non entre le champ et le plan de la surface."
          },
          {
            type: "definition",
            titre: "Loi de Faraday",
            texte: "Pour une bobine de N spires identiques traversées chacune par le même flux orienté Φ, la force électromotrice induite est e = −N dΦ/dt. Elle s’exprime en volts. Le sens positif du contour et la normale doivent être associés par la règle de la main droite."
          },
          {
            type: "texte",
            titre: "Variation sur une durée",
            texte: "Si le flux varie de Φi à Φf pendant Δt, la force électromotrice moyenne est e moy = −N(Φf − Φi)/Δt. Si le flux varie linéairement avec le temps, cette valeur est aussi la valeur instantanée constante pendant l’intervalle."
          },
          {
            type: "exemple",
            titre: "Flux variable",
            texte: "Une bobine de 100 spires reçoit un flux par spire passant de 0 à 2,0 × 10⁻³ Wb en 0,10 s. Avec l’orientation choisie, e moy = −100 × (2,0 × 10⁻³ − 0)/0,10 = −2,0 V. Sa valeur absolue est 2,0 V."
          },
          {
            type: "remarque",
            titre: "Ne pas compter deux fois les spires",
            texte: "Dans e = −N dΦ/dt, Φ est le flux à travers une seule spire. Si l’on utilise directement le flux total lié à la bobine, égal à NΦ lorsque les spires sont identiques, on ne multiplie pas une deuxième fois par N."
          }
        ]
      },

      {
        id: "tle-sp-ch14-l3",
        titre: "Leçon 3 : Loi de Lenz et sens du courant",
        blocs: [
          {
            type: "definition",
            titre: "Loi de Lenz",
            texte: "Le courant induit, lorsqu’il peut circuler, crée un champ magnétique dont l’effet s’oppose à la variation du flux qui l’a produit. Il ne s’oppose pas nécessairement au champ initial : il s’oppose à son augmentation ou à sa diminution."
          },
          {
            type: "methode",
            titre: "Trouver le sens du courant induit",
            texte: "1. Repérer le sens du champ qui traverse la bobine.\n2. Déterminer si son flux augmente ou diminue selon la normale choisie.\n3. Trouver le sens du champ créé par le courant induit : il doit s’opposer à cette variation.\n4. Utiliser la règle de la main droite pour déduire le sens du courant dans la bobine.\n5. Vérifier que les orientations du contour et de la normale sont cohérentes."
          },
          {
            type: "exemple",
            titre: "Champ entrant qui augmente",
            texte: "Un champ entrant dans le plan d’une spire augmente en valeur. Le champ créé par le courant induit doit être sortant pour s’opposer à cette augmentation. Vu de face, la règle de la main droite donne alors un courant induit dans le sens inverse des aiguilles d’une montre."
          },
          {
            type: "schema",
            titre: "Application de la loi de Lenz",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 220'><circle cx='140' cy='110' r='65' fill='none' stroke='#374151' stroke-width='3'/><text x='105' y='95' font-size='20' fill='#2563eb'>×</text><text x='155' y='95' font-size='20' fill='#2563eb'>×</text><text x='105' y='145' font-size='20' fill='#2563eb'>×</text><text x='155' y='145' font-size='20' fill='#2563eb'>×</text><path d='M 140 45 L 127 39 L 127 51 Z' fill='#dc2626'/><text x='235' y='65' font-size='16'>Champ extérieur entrant</text><text x='235' y='90' font-size='16'>et croissant</text><text x='235' y='125' font-size='16'>Courant induit : sens</text><text x='235' y='150' font-size='16'>inverse des aiguilles</text><text x='235' y='175' font-size='16'>d’une montre</text></svg>",
            legende: "Le courant induit crée un champ sortant qui s’oppose à l’augmentation du flux entrant."
          },
          {
            type: "texte",
            titre: "Lien avec l’énergie",
            texte: "La loi de Lenz est cohérente avec la conservation de l’énergie. Par exemple, déplacer un aimant près d’une bobine fermée peut demander un travail mécanique contre l’action magnétique induite. Une partie de l’énergie fournie peut être dissipée par effet Joule."
          },
          {
            type: "remarque",
            titre: "Le sens du courant dépend du circuit",
            texte: "La règle précédente décrit le sens du courant induit dans une boucle simple. Dans un circuit comprenant d’autres générateurs ou des effets transitoires importants, le courant total peut nécessiter une étude plus complète."
          }
        ]
      },

      {
        id: "tle-sp-ch14-l4",
        titre: "Leçon 4 : Applications et auto-induction",
        blocs: [
          {
            type: "texte",
            titre: "Une bobine qui tourne",
            texte: "Une bobine tournant dans un champ magnétique peut voir son flux varier périodiquement. Une force électromotrice variable apparaît alors : c’est le principe de base d’un alternateur. Le détail de la production d’une tension alternative sera étudié au chapitre suivant."
          },
          {
            type: "definition",
            titre: "Auto-induction",
            texte: "Lorsque le courant dans une bobine varie, le flux magnétique qu’il crée à travers ses propres spires varie également. La bobine est alors le siège d’une force électromotrice d’auto-induction. Pour une inductance constante L, elle s’écrit e = −L di/dt, avec des orientations cohérentes."
          },
          {
            type: "texte",
            titre: "Inductance",
            texte: "L’inductance L s’exprime en henrys (H). Dans le modèle d’une bobine idéale en convention récepteur, la tension à ses bornes vérifie uL = L di/dt. Cette tension orientée en convention récepteur est l’opposée de la force électromotrice d’auto-induction associée au sens positif du courant."
          },
          {
            type: "remarque",
            titre: "Une bobine s’oppose aux variations du courant",
            texte: "L’auto-induction ne signifie pas que la bobine empêche tout courant. Elle s’oppose à la variation du courant. Dans le modèle d’une bobine idéale, un courant constant donne di/dt = 0 et uL = 0."
          },
          {
            type: "exemple",
            titre: "Tension d’une bobine idéale",
            texte: "Pour L = 0,20 H, si le courant augmente à la vitesse constante di/dt = +5,0 A/s, la tension en convention récepteur est uL = L di/dt = +1,0 V. La force électromotrice d’auto-induction orientée dans le sens positif du courant vaut e = −1,0 V."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice d’induction",
            texte: "1. Définir la normale à la surface et le sens positif du contour associé.\n2. Calculer le flux Φ = BS cos θ lorsque le champ est uniforme et la surface plane.\n3. Déterminer sa variation et appliquer e moy = −NΔΦ/Δt ou e = −N dΦ/dt.\n4. Utiliser la loi de Lenz pour vérifier le sens physique.\n5. Si le circuit est fermé et assimilé à une résistance R, utiliser i = e/R avec des orientations cohérentes."
          },
          {
            type: "remarque",
            titre: "Précautions",
            texte: "Les montages d’induction doivent être réalisés avec un matériel adapté et sous supervision. Une bobine peut produire une surtension lors d’une interruption rapide du courant. Ne pas manipuler de circuit alimenté ni réaliser d’expérience sur le secteur domestique."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Un aimant immobile et une bobine immobile sont placés l’un près de l’autre. Le champ et le flux restent constants. Y a-t-il une force électromotrice induite ?",
        correction: "Non. Le flux ne varie pas, donc dΦ/dt = 0 et e = 0 dans le modèle étudié."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle est l’unité du flux magnétique ? Donner son symbole.",
        correction: "L’unité est le weber, de symbole Wb. On a 1 Wb = 1 T·m²."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une surface plane de 0,020 m² est perpendiculaire à un champ uniforme de 0,50 T. La normale choisie est dans le sens du champ. Calculer le flux.",
        correction: "La normale est parallèle au champ, donc θ = 0 et cos θ = 1. Φ = BS cos θ = 0,50 × 0,020 = +0,010 Wb."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une surface plane est parallèle à un champ magnétique uniforme. Quel est le flux à travers cette surface ?",
        correction: "La normale à la surface est perpendiculaire au champ : θ = 90°. Ainsi Φ = BS cos 90° = 0."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Le flux par spire d’une bobine de 20 spires augmente de 0,010 Wb en 2,0 s. Calculer la force électromotrice moyenne orientée.",
        correction: "e moy = −NΔΦ/Δt = −20 × 0,010/2,0 = −0,10 V."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un flux magnétique entrant dans une spire augmente. Dans quel sens le champ créé par le courant induit est-il dirigé ?",
        correction: "Il est sortant du plan de la spire afin de s’opposer à l’augmentation du flux entrant."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un champ uniforme de 0,40 T traverse une surface plane de 0,050 m². L’angle entre le champ et la normale choisie est 60°. Calculer le flux.",
        correction: "Φ = BS cos θ = 0,40 × 0,050 × cos 60° = 0,40 × 0,050 × 0,5 = 0,010 Wb."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le flux par spire d’une bobine de 50 spires passe de +0,004 Wb à +0,001 Wb en 0,10 s. Calculer la force électromotrice moyenne.",
        correction: "ΔΦ = 0,001 − 0,004 = −0,003 Wb. Donc e moy = −NΔΦ/Δt = −50 × (−0,003)/0,10 = +1,5 V."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Vu de face, un champ magnétique sortant du plan d’une spire augmente. Déterminer le sens du courant induit.",
        correction: "Le courant induit crée un champ entrant pour s’opposer à l’augmentation du flux sortant. Avec la main droite, un champ entrant correspond à un courant dans le sens des aiguilles d’une montre."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Vu de face, un champ magnétique entrant dans le plan d’une spire diminue en valeur. Déterminer le sens du courant induit.",
        correction: "Pour s’opposer à la diminution du flux entrant, le courant induit crée un champ entrant. La règle de la main droite donne un courant dans le sens des aiguilles d’une montre."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans une bobine idéale d’inductance 0,50 H, le courant augmente à la vitesse constante de 4,0 A/s. Calculer la tension en convention récepteur.",
        correction: "uL = L di/dt = 0,50 × 4,0 = +2,0 V."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une bobine idéale de 0,20 H est traversée par un courant qui diminue à la vitesse de 3,0 A/s. Calculer uL en convention récepteur et la force électromotrice d’auto-induction e.",
        correction: "di/dt = −3,0 A/s. Donc uL = L di/dt = 0,20 × (−3,0) = −0,60 V. Avec l’orientation associée au courant positif, e = −L di/dt = +0,60 V."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une bobine de 200 spires identiques, chacune de surface 0,010 m², est immobile dans un champ uniforme perpendiculaire aux spires. Le champ passe de 0,10 T à 0,30 T en 0,20 s, dans le sens de la normale choisie. Calculer la variation du flux par spire et la force électromotrice moyenne.",
        correction: "Le champ est parallèle à la normale, donc Φ = BS. La variation par spire est ΔΦ = SΔB = 0,010 × (0,30 − 0,10) = +0,0020 Wb.\nLa force électromotrice moyenne est e moy = −NΔΦ/Δt = −200 × 0,0020/0,20 = −2,0 V."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une bobine plate de 100 spires identiques, chacune de surface 0,020 m², est placée dans un champ uniforme perpendiculaire à son plan et sortant vers l’observateur. Le champ augmente linéairement de 0 à 0,50 T en 0,25 s. La normale positive est choisie sortante. Le circuit fermé est assimilé à une résistance totale de 5,0 Ω ; on néglige son auto-induction. Calculer la variation du flux par spire, la force électromotrice induite, puis le courant. Préciser son sens vu par l’observateur.",
        correction: "Le champ est parallèle à la normale positive. Le flux par spire passe de 0 à BS = 0,50 × 0,020 = 0,010 Wb. Donc ΔΦ = +0,010 Wb.\nLa variation étant linéaire, la force électromotrice est constante : e = −NΔΦ/Δt = −100 × 0,010/0,25 = −4,0 V. Sa valeur est 4,0 V.\nLe sens positif associé à la normale sortante est le sens inverse des aiguilles d’une montre. Avec la résistance totale de 5,0 Ω et en négligeant l’auto-induction, i = e/R = −4,0/5,0 = −0,80 A. Le signe négatif indique un courant de 0,80 A dans le sens des aiguilles d’une montre.\nVérification par Lenz : le flux sortant augmente, donc le courant induit crée un champ entrant. Cela correspond bien au sens des aiguilles d’une montre."
      }
    ]
  }
]);
