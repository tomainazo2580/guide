enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch25",
    titre: "Chapitre 25 : Réactions nucléaires et radioprotection",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch25-l1",
        titre: "Leçon 1 : Écrire une réaction nucléaire",
        blocs: [
          {
            type: "introduction",
            titre: "Transformer des noyaux",
            texte: "Une réaction nucléaire transforme des noyaux atomiques. Elle peut être spontanée, comme certaines désintégrations radioactives, ou provoquée par une interaction avec une particule ou un autre noyau. Elle se distingue d’une réaction chimique, qui ne modifie pas les noyaux."
          },
          {
            type: "definition",
            titre: "Conservation de A et de la charge",
            texte: "Dans les équations nucléaires étudiées ici, la somme des nombres de nucléons A est conservée. La charge électrique totale est également conservée : la somme des nombres Z des noyaux et des valeurs de charge des particules, exprimées en unités de la charge élémentaire, est la même des deux côtés."
          },
          {
            type: "methode",
            titre: "Compléter une équation",
            texte: "1. Écrire les nombres A et Z de chaque noyau ou particule connus.\n2. Égaler les sommes de A à gauche et à droite.\n3. Égaler les sommes de charges exprimées en unités élémentaires.\n4. Identifier le noyau inconnu à partir de son numéro atomique Z.\n5. Vérifier si d’autres particules doivent être indiquées et si la réaction est physiquement possible."
          },
          {
            type: "exemple",
            titre: "Réaction provoquée",
            texte: "Dans la réaction ¹⁴₇N + ⁴₂He → ¹⁷₈O + ¹₁H, les sommes de A valent 14 + 4 = 17 + 1 = 18. Les sommes de charges valent 7 + 2 = 8 + 1 = 9."
          },
          {
            type: "remarque",
            titre: "Une vérification nécessaire mais insuffisante",
            texte: "La conservation de A et de la charge est indispensable, mais elle ne prouve pas à elle seule qu’une réaction peut se produire. Il faut aussi respecter les autres lois de conservation et les conditions énergétiques."
          },
          {
            type: "texte",
            titre: "Neutron et proton",
            texte: "Le neutron est noté ¹₀n : il possède un nucléon et une charge électrique nulle. Le proton peut être noté ¹₁p ou ¹₁H : il possède un nucléon et une charge positive élémentaire."
          }
        ]
      },

      {
        id: "tle-sp-ch25-l2",
        titre: "Leçon 2 : Masse et énergie",
        blocs: [
          {
            type: "definition",
            titre: "Équivalence masse-énergie",
            texte: "À une masse m correspond une énergie de masse E = mc², où c ≈ 3,00 × 10⁸ m/s. Dans une réaction nucléaire, une différence entre la masse totale initiale au repos et la masse totale finale au repos peut correspondre à un transfert d’énergie cinétique ou radiative."
          },
          {
            type: "definition",
            titre: "Énergie libérée",
            texte: "Si la masse totale au repos des produits est inférieure à celle des réactifs, on pose Δm = minitiale − mfinale > 0. La valeur Q = Δmc² est alors l’énergie libérée disponible pour les énergies cinétiques et les rayonnements, dans le bilan global de la réaction. Les masses utilisées doivent être cohérentes avec toutes les particules comptées."
          },
          {
            type: "remarque",
            titre: "Réaction nécessitant de l’énergie",
            texte: "Si Q est négatif, la masse au repos finale est plus grande que la masse au repos initiale. La réaction nécessite alors un apport d’énergie ; Q seul ne donne pas toujours l’énergie minimale du projectile dans un dispositif donné."
          },
          {
            type: "texte",
            titre: "Énergie de liaison",
            texte: "L’énergie de liaison d’un noyau correspond à l’énergie nécessaire pour le séparer en nucléons libres, au repos dans le bilan considéré. Si le défaut de masse est Δm = Zmp + (A − Z)mn − mnoyau, alors Eliaison = Δmc². Plus l’énergie de liaison par nucléon est grande, plus les nucléons sont fortement liés en moyenne."
          },
          {
            type: "remarque",
            titre: "Masses atomiques et nucléaires",
            texte: "Il ne faut pas mélanger sans précaution masses de noyaux et masses d’atomes neutres. Les masses atomiques comprennent les électrons ; il faut vérifier leur compensation et les particules présentes dans le bilan. Les exercices ci-dessous fournissent les masses ou différences de masse nécessaires."
          },
          {
            type: "exemple",
            titre: "Conversion d’une différence de masse",
            texte: "Si Δm = 2,0 × 10⁻²⁹ kg, alors Q = Δmc² = 2,0 × 10⁻²⁹ × (3,00 × 10⁸)² = 1,8 × 10⁻¹² J."
          },
          {
            type: "methode",
            titre: "Calculer une énergie nucléaire",
            texte: "1. Vérifier que les masses initiales et finales concernent les mêmes conventions et toutes les particules nécessaires.\n2. Calculer Δm = minitiale − mfinale.\n3. Appliquer Q = Δmc².\n4. Si demandé, convertir en eV avec 1 eV = 1,60 × 10⁻¹⁹ J ou en MeV avec 1 MeV = 1,60 × 10⁻¹³ J.\n5. Interpréter le signe de Q."
          }
        ]
      },

      {
        id: "tle-sp-ch25-l3",
        titre: "Leçon 3 : Fission et fusion",
        blocs: [
          {
            type: "definition",
            titre: "Fission",
            texte: "La fission est la division d’un noyau lourd en noyaux plus légers, accompagnée généralement de l’émission de neutrons et d’un dégagement d’énergie. Certaines fissions peuvent être provoquées par l’absorption d’un neutron."
          },
          {
            type: "exemple",
            titre: "Un exemple de fission",
            texte: "Une réaction possible est ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n. Vérification : 235 + 1 = 141 + 92 + 3 = 236 et 92 = 56 + 36. D’autres produits de fission sont également possibles."
          },
          {
            type: "texte",
            titre: "Réaction en chaîne",
            texte: "Les neutrons émis par une fission peuvent, dans certaines conditions, provoquer d’autres fissions. On parle alors de réaction en chaîne. Dans un réacteur, des dispositifs adaptés permettent de contrôler l’évolution de cette réaction et d’évacuer la chaleur produite."
          },
          {
            type: "definition",
            titre: "Fusion",
            texte: "La fusion est l’union de noyaux légers pour former un noyau plus lourd. Certaines réactions de fusion libèrent de l’énergie. Elles nécessitent des conditions permettant aux noyaux de se rapprocher malgré leur répulsion électrique."
          },
          {
            type: "exemple",
            titre: "Un exemple de fusion",
            texte: "La réaction ²₁H + ³₁H → ⁴₂He + ¹₀n conserve A : 2 + 3 = 4 + 1, et la charge : 1 + 1 = 2 + 0. Elle libère de l’énergie dans les conditions appropriées."
          },
          {
            type: "schema",
            titre: "Fission et fusion",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 230'><text x='35' y='30' font-size='17'>Fission</text><circle cx='75' cy='90' r='25' fill='#dc2626'/><line x1='110' y1='90' x2='170' y2='90' stroke='#374151' stroke-width='2'/><path d='M 178 90 L 166 84 L 166 96 Z' fill='#374151'/><circle cx='210' cy='70' r='15' fill='#f97316'/><circle cx='210' cy='115' r='13' fill='#f59e0b'/><circle cx='250' cy='80' r='4' fill='#2563eb'/><circle cx='250' cy='100' r='4' fill='#2563eb'/><text x='275' y='85' font-size='14'>Fragments</text><text x='275' y='105' font-size='14'>et neutrons</text><text x='35' y='155' font-size='17'>Fusion</text><circle cx='65' cy='195' r='9' fill='#16a34a'/><circle cx='95' cy='195' r='9' fill='#16a34a'/><line x1='115' y1='195' x2='175' y2='195' stroke='#374151' stroke-width='2'/><path d='M 183 195 L 171 189 L 171 201 Z' fill='#374151'/><circle cx='220' cy='195' r='18' fill='#2563eb'/><text x='260' y='200' font-size='14'>Noyau produit</text></svg>",
            legende: "Représentation qualitative : un noyau lourd se divise lors d’une fission ; des noyaux légers s’unissent lors d’une fusion. Les particules et produits exacts dépendent de la réaction."
          },
          {
            type: "remarque",
            titre: "Pourquoi de l’énergie peut être libérée",
            texte: "Une réaction libère de l’énergie lorsque la masse totale au repos des produits est inférieure à celle des réactifs. Le bilan précis dépend de la réaction et de toutes les particules produites."
          }
        ]
      },

      {
        id: "tle-sp-ch25-l4",
        titre: "Leçon 4 : Radioprotection",
        blocs: [
          {
            type: "introduction",
            titre: "Limiter les risques",
            texte: "Les rayonnements ionisants peuvent modifier la matière et endommager les cellules. Les risques dépendent notamment du type de rayonnement, de l’énergie déposée, de la durée d’exposition et des tissus concernés. La radioprotection vise à limiter les expositions injustifiées."
          },
          {
            type: "definition",
            titre: "Irradiation et contamination",
            texte: "Une irradiation est une exposition à un rayonnement provenant d’une source. Une contamination radioactive correspond à la présence de matière radioactive sur ou dans un objet ou un organisme. Une contamination peut entraîner une irradiation tant que la matière radioactive reste présente."
          },
          {
            type: "tableau",
            titre: "Trois grandeurs différentes",
            entetes: ["Grandeur", "Unité", "Ce qu’elle caractérise"],
            lignes: [
              ["Activité", "Becquerel (Bq)", "Nombre moyen de désintégrations par seconde."],
              ["Dose absorbée", "Gray (Gy)", "Énergie déposée par unité de masse : 1 Gy = 1 J/kg."],
              ["Dose équivalente ou efficace", "Sievert (Sv)", "Grandeur de radioprotection tenant compte de facteurs liés au rayonnement et, pour la dose efficace, aux tissus."]
            ]
          },
          {
            type: "texte",
            titre: "Principes de protection",
            texte: "Dans un cadre professionnel adapté, réduire la durée d’exposition, augmenter la distance à la source et utiliser un écran approprié peuvent diminuer l’exposition. Le choix de l’écran dépend du rayonnement et de la situation. La prévention de la contamination exige aussi des procédures spécifiques."
          },
          {
            type: "remarque",
            titre: "Pénétration et contamination",
            texte: "Les rayonnements alpha sont peu pénétrants à l’extérieur du corps, mais une matière émettrice alpha peut être dangereuse si elle est inhalée ou ingérée. Les rayonnements bêta, gamma et les neutrons nécessitent des protections adaptées à leur nature et à leur énergie."
          },
          {
            type: "methode",
            titre: "Conduite prudente",
            texte: "Ne pas toucher ni déplacer un objet soupçonné d’être une source radioactive. S’en éloigner, empêcher les autres de s’en approcher et prévenir les autorités ou services compétents. Ne pas tenter soi-même de le confiner ou de le mesurer."
          },
          {
            type: "remarque",
            titre: "Applications encadrées",
            texte: "Les rayonnements ionisants sont utilisés notamment en médecine, dans l’industrie et en recherche. Ces applications reposent sur une justification de l’exposition, des équipements adaptés et des contrôles réalisés par des professionnels."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle est la différence principale entre une réaction nucléaire et une réaction chimique ?",
        correction: "Une réaction nucléaire transforme des noyaux. Une réaction chimique ordinaire concerne essentiellement les électrons et ne modifie pas la nature des noyaux."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que représentent A et Z dans la notation d’un noyau ?",
        correction: "A est le nombre de nucléons et Z le nombre de protons. La charge du noyau vaut +Ze."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Donner la notation et la charge électrique du neutron.",
        correction: "Le neutron est noté ¹₀n. Son nombre de nucléons est 1 et sa charge électrique est nulle."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’est-ce qu’une fission nucléaire ?",
        correction: "C’est la division d’un noyau lourd en noyaux plus légers, généralement accompagnée d’émission de neutrons et d’un dégagement d’énergie."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’est-ce qu’une fusion nucléaire ?",
        correction: "C’est l’union de noyaux légers pour former un noyau plus lourd. Certaines réactions de fusion libèrent de l’énergie."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle différence fait-on entre irradiation et contamination radioactive ?",
        correction: "L’irradiation est une exposition à un rayonnement. La contamination est la présence de matière radioactive sur ou dans un objet ou un organisme."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Compléter : ¹⁴₇N + ⁴₂He → ¹⁷₈O + ... . Identifier la particule manquante.",
        correction: "Pour A : 14 + 4 = 17 + A, donc A = 1. Pour la charge : 7 + 2 = 8 + Z, donc Z = 1. La particule est un proton ¹₁H."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Vérifier la conservation de A et de la charge dans ²₁H + ³₁H → ⁴₂He + ¹₀n.",
        correction: "À gauche, A = 2 + 3 = 5 et Z = 1 + 1 = 2. À droite, A = 4 + 1 = 5 et Z = 2 + 0 = 2. Les deux sommes sont conservées."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une réaction présente une différence de masse Δm = 1,0 × 10⁻²⁹ kg, positive entre réactifs et produits. Calculer l’énergie libérée. Prendre c = 3,00 × 10⁸ m/s.",
        correction: "Q = Δmc² = 1,0 × 10⁻²⁹ × (3,00 × 10⁸)² = 9,0 × 10⁻¹³ J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Convertir 3,2 × 10⁻¹³ J en MeV. On donne 1 MeV = 1,60 × 10⁻¹³ J.",
        correction: "E = (3,2 × 10⁻¹³)/(1,60 × 10⁻¹³) = 2,0 MeV."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quelle grandeur s’exprime en gray ? Que signifie 1 Gy ?",
        correction: "La dose absorbée s’exprime en gray. Une dose de 1 Gy correspond à une énergie déposée de 1 J par kilogramme de matière."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Citer trois moyens généraux de réduire une exposition externe à une source, dans un cadre adapté.",
        correction: "On peut réduire la durée d’exposition, augmenter la distance à la source et utiliser un écran adapté au rayonnement. Le choix des mesures dépend de la situation et relève de procédures appropriées."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans la réaction ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + x ¹₀n, déterminer x et vérifier la conservation de la charge.",
        correction: "Pour les nucléons : 235 + 1 = 141 + 92 + x, donc 236 = 233 + x et x = 3. Pour la charge : à gauche 92 + 0 = 92 ; à droite 56 + 36 + 3 × 0 = 92. Elle est conservée."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une réaction nucléaire présente une masse totale initiale au repos supérieure à la masse totale finale au repos de 3,0 × 10⁻²⁹ kg. Calculer l’énergie libérée en joules puis en MeV. Lors d’une exposition indépendante, une énergie , égale à 2,0 × 10⁻³ J, est supposée déposée uniformément dans 0,50 kg de matière lors d’une exposition indépendante. Calculer la dose absorbée. Prendre c = 3,00 × 10⁸ m/s et 1 MeV = 1,60 × 10⁻¹³ J.",
        correction: "Pour une réaction, Q = Δmc² = 3,0 × 10⁻²⁹ × (3,00 × 10⁸)² = 2,7 × 10⁻¹² J.\nEn MeV, Q = 2,7 × 10⁻¹²/(1,60 × 10⁻¹³) ≈ 16,9 MeV.\nPour l’exposition indépendante, la dose absorbée est D = énergie déposée/masse = 2,0 × 10⁻³/0,50 = 4,0 × 10⁻³ Gy, soit 4,0 mGy. Cette dose absorbée ne suffit pas, à elle seule, pour déterminer la dose efficace ou le risque."
      }
    ]
  }
]);
