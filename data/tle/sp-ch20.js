enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch20",
    titre: "Chapitre 20 : Ondes sonores, interférences et effet Doppler",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch20-l1",
        titre: "Leçon 1 : Caractéristiques d’un son",
        blocs: [
          {
            type: "introduction",
            titre: "Une onde mécanique",
            texte: "Un son se propage grâce aux vibrations d’un milieu matériel. Dans l’air, il correspond notamment à des variations de pression qui se propagent. Il ne se propage pas dans le vide. Dans ce chapitre, nous supposons généralement l’air immobile et une célérité du son constante."
          },
          {
            type: "definition",
            titre: "Hauteur, timbre et intensité",
            texte: "La hauteur permet de distinguer un son grave d’un son aigu : elle dépend principalement de sa fréquence fondamentale. Le timbre permet de distinguer deux sons de même hauteur produits par des sources différentes ; il dépend notamment de leur composition en fréquences. L’intensité sonore I est la puissance transportée par unité de surface, en W/m²."
          },
          {
            type: "texte",
            titre: "Domaines de fréquence",
            texte: "L’oreille humaine perçoit généralement des fréquences approximativement comprises entre 20 Hz et 20 kHz, avec des variations selon les personnes et l’âge. En dessous, on parle d’infrasons ; au-dessus, d’ultrasons."
          },
          {
            type: "definition",
            titre: "Niveau d’intensité sonore",
            texte: "Le niveau d’intensité sonore est L = 10 log₁₀(I/I₀), en décibels (dB), avec I₀ = 1,0 × 10⁻¹² W/m². La référence I₀ est conventionnelle. Une augmentation de 10 dB correspond à une intensité multipliée par 10."
          },
          {
            type: "remarque",
            titre: "Niveaux sonores",
            texte: "Un décibel exprime un niveau logarithmique. Deux niveaux ne s’additionnent pas directement comme des intensités. Par exemple, deux sources indépendantes de même intensité donnent ensemble une intensité double, soit environ 3 dB de plus qu’une seule source, dans les conditions où leurs intensités s’additionnent."
          },
          {
            type: "exemple",
            titre: "Calcul d’un niveau",
            texte: "Pour I = 1,0 × 10⁻⁶ W/m², le rapport I/I₀ vaut 10⁶. Donc L = 10 log₁₀(10⁶) = 60 dB."
          },
          {
            type: "remarque",
            titre: "Protéger son audition",
            texte: "Une exposition à des sons trop intenses ou prolongés peut endommager l’audition. Ne pas tester les limites de son oreille : réduire le volume, limiter la durée d’exposition et utiliser des protections adaptées si nécessaire."
          }
        ]
      },

      {
        id: "tle-sp-ch20-l2",
        titre: "Leçon 2 : Propagation et écho",
        blocs: [
          {
            type: "definition",
            titre: "Célérité et longueur d’onde",
            texte: "Dans un milieu où la célérité du son vaut v, une onde sonore périodique de fréquence f a une longueur d’onde λ = v/f. Dans l’air, on utilise souvent une valeur proche de 340 m/s, mais elle dépend notamment de la température."
          },
          {
            type: "texte",
            titre: "Écho",
            texte: "Un écho résulte de la réflexion d’une onde sonore sur un obstacle. Si la source et le récepteur sont au même endroit et si l’obstacle est à la distance d, l’onde parcourt approximativement 2d entre l’émission et la réception. Ainsi d = vΔt/2."
          },
          {
            type: "schema",
            titre: "Trajet d’un écho",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 200'><circle cx='75' cy='100' r='15' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='35' y='145' font-size='15'>Source et</text><text x='35' y='165' font-size='15'>récepteur</text><line x1='375' y1='35' x2='375' y2='165' stroke='#374151' stroke-width='5'/><text x='380' y='105' font-size='15'>Obstacle</text><line x1='100' y1='80' x2='340' y2='80' stroke='#16a34a' stroke-width='2'/><path d='M 348 80 L 336 74 L 336 86 Z' fill='#16a34a'/><text x='185' y='70' font-size='15'>Aller</text><line x1='340' y1='120' x2='100' y2='120' stroke='#dc2626' stroke-width='2'/><path d='M 92 120 L 104 114 L 104 126 Z' fill='#dc2626'/><text x='185' y='145' font-size='15'>Retour</text></svg>",
            legende: "L’onde parcourt la distance source-obstacle à l’aller et au retour. Le trajet total est 2d dans ce modèle."
          },
          {
            type: "exemple",
            titre: "Distance d’un obstacle",
            texte: "Un écho revient 0,40 s après l’émission. Avec v = 340 m/s et une source confondue avec le récepteur, d = vΔt/2 = 340 × 0,40/2 = 68 m."
          },
          {
            type: "remarque",
            titre: "Attention au trajet",
            texte: "La formule d = vΔt/2 suppose ici que source et récepteur sont au même endroit et que le trajet aller-retour vaut 2d. Si leurs positions sont différentes, il faut calculer la longueur totale du trajet selon la géométrie."
          }
        ]
      },

      {
        id: "tle-sp-ch20-l3",
        titre: "Leçon 3 : Interférences sonores",
        blocs: [
          {
            type: "introduction",
            titre: "Superposition de deux ondes",
            texte: "Lorsque deux ondes sonores se rencontrent, leurs perturbations se superposent dans le cadre du modèle linéaire. Selon leur déphasage au point considéré, elles peuvent se renforcer ou s’atténuer. Pour obtenir une figure d’interférences stable, les sources doivent être cohérentes : leur différence de phase doit rester constante."
          },
          {
            type: "definition",
            titre: "Différence de marche",
            texte: "Pour deux sources ponctuelles S₁ et S₂ et un point M, on définit la différence de marche algébrique δ = S₂M − S₁M. Si les ondes ont la même fréquence et se propagent dans le même milieu à la célérité v, leur déphasage dû à la propagation dépend de δ/λ."
          },
          {
            type: "schema",
            titre: "Deux sources et un point d’observation",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><circle cx='65' cy='55' r='8' fill='#2563eb'/><circle cx='65' cy='165' r='8' fill='#dc2626'/><circle cx='375' cy='110' r='7' fill='#16a34a'/><line x1='73' y1='55' x2='368' y2='110' stroke='#2563eb' stroke-width='2'/><line x1='73' y1='165' x2='368' y2='110' stroke='#dc2626' stroke-width='2'/><text x='35' y='50' font-size='16'>S₁</text><text x='35' y='190' font-size='16'>S₂</text><text x='385' y='115' font-size='16'>M</text><text x='175' y='60' font-size='15'>S₁M</text><text x='175' y='175' font-size='15'>S₂M</text><text x='95' y='210' font-size='15'>δ = S₂M − S₁M</text></svg>",
            legende: "Les distances parcourues depuis les deux sources permettent de calculer la différence de marche au point M."
          },
          {
            type: "texte",
            titre: "Sources en phase",
            texte: "Pour deux sources cohérentes émettant en phase, les ondes arrivent en phase en M si δ = kλ, avec k entier : l’interférence est constructive. Elles arrivent en opposition de phase si δ = (k + ½)λ : l’interférence est destructive. L’annulation complète exige aussi des amplitudes égales au point M."
          },
          {
            type: "remarque",
            titre: "Si les sources ne sont pas en phase",
            texte: "Si les sources ont un déphasage initial constant différent de zéro, il faut ajouter ce déphasage à celui dû à la propagation. Les conditions δ = kλ et δ = (k + ½)λ ne s’appliquent alors pas directement."
          },
          {
            type: "exemple",
            titre: "Nature de l’interférence",
            texte: "Deux sources cohérentes en phase émettent une onde de longueur d’onde 0,40 m. En un point M, δ = 0,80 m = 2λ : les ondes arrivent en phase et l’interférence est constructive."
          },
          {
            type: "methode",
            titre: "Étudier une interférence",
            texte: "1. Vérifier que les sources sont cohérentes et identifier leur déphasage initial.\n2. Calculer λ = v/f si nécessaire.\n3. Calculer δ = S₂M − S₁M en gardant son signe.\n4. Pour des sources en phase, comparer δ/λ à un entier ou à un demi-entier.\n5. Si l’interférence est destructive, ne conclure à une annulation complète que si les amplitudes au point M sont égales."
          }
        ]
      },

      {
        id: "tle-sp-ch20-l4",
        titre: "Leçon 4 : Effet Doppler",
        blocs: [
          {
            type: "introduction",
            titre: "Une fréquence reçue différente",
            texte: "La hauteur du son d’une sirène peut sembler changer lorsque le véhicule passe devant un observateur. Ce phénomène est lié à l’effet Doppler : la fréquence reçue peut différer de la fréquence émise lorsque la source et le récepteur sont en mouvement l’un par rapport à l’autre dans le milieu."
          },
          {
            type: "schema",
            titre: "Source qui s’approche d’un observateur immobile",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 190'><circle cx='100' cy='95' r='12' fill='#dc2626'/><line x1='115' y1='95' x2='165' y2='95' stroke='#374151' stroke-width='2'/><path d='M 173 95 L 161 89 L 161 101 Z' fill='#374151'/><path d='M 180 55 Q 205 95 180 135 M 215 55 Q 240 95 215 135 M 250 55 Q 275 95 250 135 M 285 55 Q 310 95 285 135' fill='none' stroke='#2563eb' stroke-width='2'/><circle cx='380' cy='95' r='10' fill='#16a34a'/><text x='65' y='145' font-size='15'>Source</text><text x='160' y='155' font-size='15'>Fronts d’onde schématiques</text><text x='335' y='145' font-size='15'>Observateur</text></svg>",
            legende: "Devant une source qui s’approche, les fronts d’onde sont rapprochés par rapport au cas d’une source immobile. Le schéma est qualitatif."
          },
          {
            type: "texte",
            titre: "Source mobile, observateur immobile",
            texte: "Dans un milieu immobile, pour une source se déplaçant directement vers un observateur immobile à la vitesse vs inférieure à la célérité v du son : fR = fS × v/(v − vs). Si la source s’éloigne directement : fR = fS × v/(v + vs). Ici fS est la fréquence émise et fR la fréquence reçue."
          },
          {
            type: "texte",
            titre: "Récepteur mobile, source immobile",
            texte: "Si la source est immobile dans le milieu et si le récepteur se déplace directement vers elle à la vitesse vr : fR = fS × (v + vr)/v. S’il s’en éloigne directement : fR = fS × (v − vr)/v, pour vr < v. Ces expressions supposent des vitesses mesurées par rapport au milieu."
          },
          {
            type: "remarque",
            titre: "Bien identifier le mouvement",
            texte: "Pour le son, le mouvement de la source et celui du récepteur n’interviennent pas de la même manière dans les formules, car le milieu fournit un référentiel privilégié. Les expressions précédentes supposent un mouvement rectiligne sur la ligne source-récepteur et des vitesses compatibles avec les hypothèses indiquées."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice Doppler",
            texte: "1. Identifier le milieu et sa célérité v.\n2. Déterminer si c’est la source ou le récepteur qui se déplace par rapport au milieu.\n3. Préciser si les deux se rapprochent ou s’éloignent et choisir la formule adaptée.\n4. Calculer la fréquence reçue.\n5. Vérifier : lors d’un rapprochement direct, elle doit être supérieure à la fréquence émise ; lors d’un éloignement direct, elle doit être inférieure."
          },
          {
            type: "exemple",
            titre: "Source qui s’approche",
            texte: "Une source émet à 600 Hz et s’approche directement d’un récepteur immobile à 20 m/s. Avec v = 340 m/s, fR = 600 × 340/(340 − 20) = 637,5 Hz. La fréquence reçue est supérieure à la fréquence émise."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Un son peut-il se propager dans le vide ?",
        correction: "Non. Le son est une onde mécanique : il lui faut un milieu matériel pour se propager."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle propriété permet principalement de distinguer un son grave d’un son aigu ?",
        correction: "La hauteur dépend principalement de la fréquence fondamentale. Une fréquence plus élevée correspond généralement à un son plus aigu."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une onde sonore a une fréquence de 680 Hz et une célérité de 340 m/s. Calculer sa longueur d’onde.",
        correction: "λ = v/f = 340/680 = 0,50 m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un écho revient après 0,20 s. La source et le récepteur sont au même endroit. Avec v = 340 m/s, calculer la distance de l’obstacle.",
        correction: "L’onde fait un aller-retour : d = vΔt/2 = 340 × 0,20/2 = 34 m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Deux sources cohérentes en phase produisent une différence de marche δ = 3λ en M. Quelle est la nature de l’interférence ?",
        correction: "δ est un multiple entier de λ. Les ondes arrivent en phase : l’interférence est constructive."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une source sonore s’approche directement d’un observateur immobile. La fréquence reçue est-elle supérieure ou inférieure à la fréquence émise ?",
        correction: "Elle est supérieure : les fronts d’onde sont rapprochés devant la source."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Calculer le niveau d’intensité sonore pour I = 1,0 × 10⁻⁸ W/m². On donne I₀ = 1,0 × 10⁻¹² W/m².",
        correction: "I/I₀ = 10⁴. Donc L = 10 log₁₀(10⁴) = 40 dB."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "L’intensité sonore est multipliée par 10. De combien augmente le niveau d’intensité sonore ?",
        correction: "La variation est ΔL = 10 log₁₀(10) = 10 dB."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux sources cohérentes en phase émettent avec λ = 0,50 m. En M, la différence de marche vaut δ = 0,75 m. Quelle est la nature de l’interférence ?",
        correction: "δ/λ = 0,75/0,50 = 1,5 = 1 + ½. Les ondes arrivent en opposition de phase : l’interférence est destructive. Elle n’est totalement annulée que si les amplitudes en M sont égales."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux sources cohérentes en phase émettent à 850 Hz dans l’air où v = 340 m/s. En M, les distances sont S₁M = 2,0 m et S₂M = 2,8 m. Déterminer la nature de l’interférence.",
        correction: "λ = v/f = 340/850 = 0,40 m. La différence de marche est δ = 2,8 − 2,0 = 0,80 m = 2λ. Les ondes arrivent en phase : l’interférence est constructive."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une source émet à 500 Hz et s’approche directement d’un observateur immobile à 20 m/s. Prendre v = 340 m/s. Calculer la fréquence reçue.",
        correction: "fR = fS × v/(v − vs) = 500 × 340/(340 − 20) = 531,25 Hz, soit environ 531 Hz."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une source immobile émet à 600 Hz. Un récepteur s’en éloigne directement à 17 m/s dans l’air immobile. Prendre v = 340 m/s. Calculer la fréquence reçue.",
        correction: "fR = fS × (v − vr)/v = 600 × (340 − 17)/340 = 570 Hz."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Deux sources indépendantes produisent au même endroit chacune une intensité de 1,0 × 10⁻⁶ W/m². Leurs intensités s’additionnent. Calculer le niveau sonore total avec I₀ = 1,0 × 10⁻¹² W/m². Comparer au niveau d’une seule source.",
        correction: "Une seule source donne L₁ = 10 log₁₀(10⁻⁶/10⁻¹²) = 60 dB.\nLes intensités s’additionnent : Itot = 2,0 × 10⁻⁶ W/m². Donc Ltot = 10 log₁₀(2,0 × 10⁶) = 60 + 10 log₁₀(2) ≈ 63 dB. Le niveau augmente d’environ 3 dB, et non de 60 dB."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : deux sources sonores cohérentes et en phase émettent à 680 Hz dans l’air immobile. La célérité est 340 m/s. Pour un point M, S₁M = 3,0 m et S₂M = 4,25 m. Calculer la longueur d’onde, la différence de marche et déterminer la nature de l’interférence. L’annulation est-elle nécessairement complète ? Dans une autre situation indépendante, une source émettant à 680 Hz s’éloigne directement d’un observateur immobile à 20 m/s. Calculer la fréquence reçue.",
        correction: "La longueur d’onde est λ = v/f = 340/680 = 0,50 m. La différence de marche vaut δ = S₂M − S₁M = 4,25 − 3,0 = 1,25 m.\nOn a δ/λ = 1,25/0,50 = 2,5 = 2 + ½. Les sources étant en phase, les ondes arrivent en opposition de phase : l’interférence est destructive. L’annulation complète n’est pas nécessaire ; elle exige aussi des amplitudes égales en M.\nDans la seconde situation, la source s’éloigne. La fréquence reçue est fR = fS × v/(v + vs) = 680 × 340/(340 + 20) ≈ 642 Hz. Elle est inférieure à la fréquence émise."
      }
    ]
  }
]);
