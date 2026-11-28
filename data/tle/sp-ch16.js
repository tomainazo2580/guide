enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch16",
    titre: "Chapitre 16 : Condensateur et circuit RC",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch16-l1",
        titre: "Leçon 1 : Le condensateur",
        blocs: [
          {
            type: "introduction",
            titre: "Stocker de l’énergie électrique",
            texte: "Un condensateur est un dipôle constitué de deux conducteurs, appelés armatures, séparés par un isolant. Il peut stocker de l’énergie dans son champ électrique. Dans le modèle idéal, les charges des deux armatures sont opposées : +q et −q."
          },
          {
            type: "definition",
            titre: "Capacité électrique",
            texte: "Si q est la charge de l’armature au potentiel VA et si uC = VA − VB est la tension entre les armatures, le modèle du condensateur idéal donne q = CuC. La capacité C est positive et s’exprime en farads (F). La charge est en coulombs et la tension en volts."
          },
          {
            type: "schema",
            titre: "Condensateur chargé",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 210'><line x1='70' y1='100' x2='165' y2='100' stroke='#374151' stroke-width='3'/><line x1='165' y1='45' x2='165' y2='155' stroke='#dc2626' stroke-width='4'/><line x1='235' y1='45' x2='235' y2='155' stroke='#2563eb' stroke-width='4'/><line x1='235' y1='100' x2='330' y2='100' stroke='#374151' stroke-width='3'/><text x='115' y='75' font-size='16'>A</text><text x='275' y='75' font-size='16'>B</text><text x='145' y='35' font-size='18'>+q</text><text x='225' y='35' font-size='18'>−q</text><line x1='215' y1='180' x2='185' y2='180' stroke='#16a34a' stroke-width='2'/><path d='M 178 180 L 190 174 L 190 186 Z' fill='#16a34a'/><text x='190' y='205' font-size='16'>uC = VA − VB</text></svg>",
            legende: "La flèche de tension représente ici uC = VA − VB : elle pointe de B vers A. Les signes illustrés correspondent à uC positive."
          },
          {
            type: "remarque",
            titre: "Sous-multiples du farad",
            texte: "Les capacités usuelles sont souvent exprimées en microfarads, nanofarads ou picofarads : 1 µF = 10⁻⁶ F, 1 nF = 10⁻⁹ F et 1 pF = 10⁻¹² F."
          },
          {
            type: "definition",
            titre: "Courant et tension",
            texte: "En convention récepteur, le courant i entre par l’armature A dont la charge est q = CuC. Si C est constante, i = dq/dt = C duC/dt. Ainsi, pour un condensateur idéal soumis à une tension constante, le courant est nul."
          },
          {
            type: "exemple",
            titre: "Charge stockée",
            texte: "Un condensateur de capacité C = 100 µF est soumis à uC = 12 V. Sa charge algébrique sur l’armature positive vaut q = CuC = 100 × 10⁻⁶ × 12 = 1,2 × 10⁻³ C."
          },
          {
            type: "remarque",
            titre: "Continuité de la tension",
            texte: "Si le courant reste fini, la tension aux bornes d’un condensateur idéal ne peut pas changer instantanément : la charge ne peut pas varier brutalement sans courant impulsionnel. Cette propriété est utile lors de la fermeture d’un interrupteur dans un circuit RC."
          }
        ]
      },

      {
        id: "tle-sp-ch16-l2",
        titre: "Leçon 2 : Charge dans un circuit RC",
        blocs: [
          {
            type: "introduction",
            titre: "Circuit étudié",
            texte: "On considère un générateur idéal de tension constante E, une résistance R et un condensateur idéal C montés en série. À t = 0, on ferme l’interrupteur. Le condensateur est initialement déchargé : uC(0) = 0."
          },
          {
            type: "schema",
            titre: "Circuit de charge",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='65' y1='45' x2='125' y2='45' stroke='#374151' stroke-width='3'/><line x1='125' y1='45' x2='155' y2='30' stroke='#374151' stroke-width='3'/><circle cx='125' cy='45' r='3' fill='#374151'/><circle cx='165' cy='45' r='3' fill='#374151'/><line x1='165' y1='45' x2='205' y2='45' stroke='#374151' stroke-width='3'/><rect x='205' y='31' width='65' height='28' fill='white' stroke='#374151' stroke-width='2'/><line x1='270' y1='45' x2='360' y2='45' stroke='#374151' stroke-width='3'/><line x1='360' y1='45' x2='360' y2='90' stroke='#374151' stroke-width='3'/><line x1='335' y1='90' x2='385' y2='90' stroke='#2563eb' stroke-width='3'/><line x1='335' y1='120' x2='385' y2='120' stroke='#2563eb' stroke-width='3'/><line x1='360' y1='120' x2='360' y2='170' stroke='#374151' stroke-width='3'/><line x1='360' y1='170' x2='65' y2='170' stroke='#374151' stroke-width='3'/><line x1='65' y1='170' x2='65' y2='120' stroke='#374151' stroke-width='3'/><line x1='65' y1='90' x2='65' y2='45' stroke='#374151' stroke-width='3'/><line x1='45' y1='90' x2='85' y2='90' stroke='#dc2626' stroke-width='3'/><line x1='52' y1='120' x2='78' y2='120' stroke='#374151' stroke-width='5'/><text x='45' y='82' font-size='16'>+</text><text x='45' y='140' font-size='16'>−</text><text x='225' y='52' font-size='16'>R</text><text x='395' y='110' font-size='16'>C</text><text x='110' y='20' font-size='15'>Interrupteur</text></svg>",
            legende: "L’interrupteur est représenté ouvert avant t = 0. Sa fermeture lance la charge du condensateur."
          },
          {
            type: "texte",
            titre: "Équation différentielle",
            texte: "En orientant le courant de la borne positive du générateur vers le condensateur, la loi des mailles donne E = uR + uC. Or uR = Ri et i = C duC/dt. Donc RC duC/dt + uC = E."
          },
          {
            type: "definition",
            titre: "Constante de temps",
            texte: "La constante de temps du circuit est τ = RC, en secondes. Elle caractérise la rapidité de l’évolution : plus τ est petite, plus la charge est rapide dans ce modèle."
          },
          {
            type: "texte",
            titre: "Tension et courant pendant la charge",
            texte: "Pour uC(0) = 0, la solution est uC(t) = E(1 − e^(−t/τ)) et le courant vaut i(t) = (E/R)e^(−t/τ), pour t ≥ 0. La tension augmente de 0 vers E ; le courant positif diminue de E/R vers 0."
          },
          {
            type: "remarque",
            titre: "Repères pratiques",
            texte: "À t = τ, uC = E(1 − e⁻¹) ≈ 0,63E. À t = 5τ, uC ≈ 0,993E : on considère souvent la charge comme pratiquement terminée. Dans le modèle mathématique, la valeur E n’est atteinte exactement qu’à la limite lorsque t tend vers l’infini."
          },
          {
            type: "exemple",
            titre: "Calcul de la constante de temps",
            texte: "Pour R = 2,0 kΩ et C = 100 µF, τ = RC = 2,0 × 10³ × 100 × 10⁻⁶ = 0,20 s."
          }
        ]
      },

      {
        id: "tle-sp-ch16-l3",
        titre: "Leçon 3 : Décharge d’un condensateur",
        blocs: [
          {
            type: "introduction",
            titre: "Décharge dans une résistance",
            texte: "Un condensateur initialement chargé à la tension U₀ est relié à une résistance R, sans générateur dans la boucle de décharge. Nous prenons uC(0) = U₀ > 0 et la convention récepteur pour le courant i entrant par l’armature positive de référence."
          },
          {
            type: "texte",
            titre: "Équation différentielle",
            texte: "La loi des mailles et les relations des dipôles conduisent à RC duC/dt + uC = 0. La solution est uC(t) = U₀e^(−t/τ), avec τ = RC. La tension diminue progressivement vers zéro."
          },
          {
            type: "texte",
            titre: "Courant de décharge",
            texte: "Avec la convention récepteur choisie pour le condensateur, i = C duC/dt = −(U₀/R)e^(−t/τ). Ce courant est négatif : le courant réel sort de l’armature initialement positive. Si l’on choisit comme sens positif celui de la décharge, son intensité est +(U₀/R)e^(−t/τ)."
          },
          {
            type: "schema",
            titre: "Évolution de la tension",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='50' y1='180' x2='425' y2='180' stroke='#374151' stroke-width='2'/><path d='M 433 180 L 421 174 L 421 186 Z' fill='#374151'/><line x1='65' y1='195' x2='65' y2='20' stroke='#374151' stroke-width='2'/><path d='M 65 12 L 59 24 L 71 24 Z' fill='#374151'/><path d='M 65 40 C 105 80 145 125 190 150 C 245 174 315 178 410 179' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='150' y1='180' x2='150' y2='128' stroke='#9ca3af' stroke-dasharray='5 4'/><text x='20' y='45' font-size='15'>U₀</text><text x='140' y='200' font-size='15'>τ</text><text x='435' y='185' font-size='16'>t</text><text x='72' y='20' font-size='16'>uC</text></svg>",
            legende: "La tension décroît exponentiellement de U₀ vers zéro. À t = τ, elle vaut environ 0,37U₀."
          },
          {
            type: "remarque",
            titre: "Durée caractéristique",
            texte: "À t = τ, uC = U₀e⁻¹ ≈ 0,37U₀. À t = 5τ, uC ≈ 0,0067U₀ : la décharge est alors pratiquement terminée dans le modèle."
          },
          {
            type: "exemple",
            titre: "Tension après une constante de temps",
            texte: "Si U₀ = 10 V et τ = 2,0 s, alors à t = 2,0 s : uC = 10e⁻¹ ≈ 3,7 V."
          }
        ]
      },

      {
        id: "tle-sp-ch16-l4",
        titre: "Leçon 4 : Énergie et méthode",
        blocs: [
          {
            type: "definition",
            titre: "Énergie d’un condensateur",
            texte: "L’énergie stockée dans un condensateur idéal est Ec = ½CuC². Elle s’exprime en joules si C est en farads et uC en volts. Elle est positive ou nulle, quelle que soit la polarité de la tension."
          },
          {
            type: "texte",
            titre: "Pendant la décharge",
            texte: "Dans le modèle d’une décharge complète à travers une résistance, l’énergie initialement stockée dans le condensateur est progressivement dissipée par effet Joule. La tension et le courant tendent vers zéro."
          },
          {
            type: "methode",
            titre: "Résoudre un problème de circuit RC",
            texte: "1. Identifier s’il s’agit d’une charge ou d’une décharge, puis préciser la tension initiale et les sens choisis.\n2. Convertir R en ohms et C en farads, puis calculer τ = RC.\n3. Écrire la formule adaptée à la situation et remplacer les données.\n4. Pour le courant, vérifier le sens de référence : pendant la décharge, il est négatif s’il est compté entrant par l’armature initialement positive.\n5. Vérifier les valeurs initiale et finale ainsi que les unités."
          },
          {
            type: "exemple",
            titre: "Énergie stockée",
            texte: "Un condensateur de 200 µF est soumis à une tension de 10 V. Son énergie est Ec = ½CuC² = ½ × 200 × 10⁻⁶ × 10² = 0,010 J."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Un condensateur peut conserver une tension après la coupure de l’alimentation et présenter un danger. Ne pas court-circuiter ses bornes pour le décharger. Toute manipulation doit être effectuée sous supervision, avec une procédure et un matériel adaptés, après vérification de l’absence de tension."
          },
          {
            type: "remarque",
            titre: "Lien avec les chapitres suivants",
            texte: "Associé à une bobine, un condensateur peut participer à des échanges d’énergie électrique et magnétique. Nous étudierons ces oscillations dans les circuits LC et RLC."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Convertir 47 µF en farads.",
        correction: "47 µF = 47 × 10⁻⁶ F = 4,7 × 10⁻⁵ F."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un condensateur de 50 µF est soumis à une tension de 10 V. Calculer la charge de son armature positive.",
        correction: "q = CuC = 50 × 10⁻⁶ × 10 = 5,0 × 10⁻⁴ C."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un condensateur idéal est soumis à une tension constante. Que vaut le courant dans ce modèle ?",
        correction: "i = C duC/dt. Une tension constante donne duC/dt = 0, donc i = 0."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Calculer la constante de temps d’un circuit avec R = 1,0 kΩ et C = 200 µF.",
        correction: "τ = RC = 1,0 × 10³ × 200 × 10⁻⁶ = 0,20 s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pendant la charge d’un condensateur initialement déchargé sous une tension constante E, quelle fraction approximative de E est atteinte après une constante de temps ?",
        correction: "À t = τ, uC = E(1 − e⁻¹) ≈ 0,63E, soit environ 63 % de E."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pendant la décharge d’un condensateur initialement à U₀, quelle fraction approximative de U₀ reste après une constante de temps ?",
        correction: "À t = τ, uC = U₀e⁻¹ ≈ 0,37U₀, soit environ 37 % de U₀."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un condensateur initialement déchargé se charge sous E = 12 V avec τ = 2,0 s. Calculer sa tension à t = 2,0 s.",
        correction: "t = τ, donc uC = 12(1 − e⁻¹) ≈ 12 × 0,632 = 7,6 V."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un condensateur initialement déchargé se charge sous E = 10 V à travers R = 5,0 kΩ. Calculer le courant juste après la fermeture de l’interrupteur.",
        correction: "À t = 0⁺, uC = 0. Donc i(0⁺) = E/R = 10/(5,0 × 10³) = 2,0 × 10⁻³ A, soit 2,0 mA."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un condensateur se décharge depuis U₀ = 8,0 V avec τ = 0,50 s. Calculer sa tension à t = 1,0 s.",
        correction: "t/τ = 1,0/0,50 = 2. Donc uC = 8,0e⁻² ≈ 8,0 × 0,1353 = 1,08 V."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un condensateur de 100 µF est soumis à une tension de 20 V. Calculer l’énergie stockée.",
        correction: "Ec = ½CuC² = ½ × 100 × 10⁻⁶ × 20² = 0,020 J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un circuit de charge RC, on double R sans changer C. Que devient la constante de temps ?",
        correction: "τ = RC. Si R double et si C reste constante, τ double. La charge est plus lente dans ce modèle."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un condensateur initialement chargé à une tension positive se décharge dans une résistance. Avec un courant compté positif lorsqu’il entre par l’armature initialement positive, quel est le signe du courant de décharge ?",
        correction: "Le courant est négatif avec cette convention : le courant réel sort de l’armature initialement positive pendant la décharge."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un condensateur initialement déchargé de capacité 100 µF se charge à travers une résistance de 2,0 kΩ sous E = 10 V. Calculer τ, uC et i à t = τ.",
        correction: "τ = RC = 2,0 × 10³ × 100 × 10⁻⁶ = 0,20 s.\nÀ t = τ, uC = E(1 − e⁻¹) ≈ 10 × 0,632 = 6,32 V.\nLe courant est i = (E/R)e⁻¹ = (10/2 000) × 0,3679 ≈ 1,84 × 10⁻³ A, soit 1,84 mA."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un condensateur idéal de capacité 200 µF est initialement chargé sous 12 V. À t = 0, il est relié à une résistance de 5,0 kΩ, sans générateur. Calculer la constante de temps, la tension après 1,0 s et la valeur du courant à cet instant. Calculer l’énergie initiale puis l’énergie restante après 1,0 s. On donne e⁻¹ ≈ 0,368.",
        correction: "La constante de temps est τ = RC = 5,0 × 10³ × 200 × 10⁻⁶ = 1,0 s.\nAprès 1,0 s, t = τ et uC = U₀e⁻¹ ≈ 12 × 0,368 = 4,42 V.\nLa valeur du courant est |i| = (U₀/R)e⁻¹ = (12/5 000) × 0,368 ≈ 0,883 mA. Si le courant est compté entrant par l’armature initialement positive, i ≈ −0,883 mA.\nL’énergie initiale est Ec(0) = ½CU₀² = ½ × 200 × 10⁻⁶ × 12² = 0,0144 J.\nÀ t = τ, l’énergie vaut Ec = Ec(0)e⁻² ≈ 0,0144 × 0,1353 = 0,00195 J. Dans ce modèle, la différence a été dissipée par effet Joule dans la résistance."
      }
    ]
  }
]);
