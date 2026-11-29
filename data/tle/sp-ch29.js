enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch29",
    titre: "Chapitre 29 : Acides et bases en solution",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch29-l1",
        titre: "Leçon 1 : Force d’un acide ou d’une base",
        blocs: [
          {
            type: "introduction",
            titre: "Force et concentration : deux idées différentes",
            texte: "La concentration indique la quantité de soluté apporté par litre de solution. La force d’un acide ou d’une base décrit son comportement vis-à-vis de l’eau. Une solution concentrée d’un acide faible n’est donc pas nécessairement plus ou moins acide qu’une solution diluée d’un acide fort : il faut examiner les données."
          },
          {
            type: "definition",
            titre: "Acide fort et acide faible",
            texte: "Dans le modèle usuel des solutions aqueuses diluées, un acide fort réagit pratiquement totalement avec l’eau. Un acide faible ne réagit que partiellement avec elle : un équilibre s’établit entre l’acide, sa base conjuguée et les ions formés.\nPour un acide monoprotique AH : AH + H₂O ⇌ A⁻ + H₃O⁺. Pour un acide fort, on représente souvent la transformation par une flèche simple."
          },
          {
            type: "definition",
            titre: "Base forte et base faible",
            texte: "Une base forte réagit pratiquement totalement avec l’eau. Une base faible ne réagit que partiellement avec elle.\nPar exemple, l’ammoniac NH₃ est une base faible : NH₃ + H₂O ⇌ NH₄⁺ + HO⁻.\nUne solution de soude apporte des ions HO⁻, qui sont des bases en solution aqueuse."
          },
          {
            type: "tableau",
            titre: "Comparer sans confondre",
            entetes: ["Notion", "Ce qu’elle décrit"],
            lignes: [
              ["Concentration", "Quantité de soluté apporté par volume de solution"],
              ["Force d’un acide ou d’une base", "Caractère pratiquement total ou limité de sa réaction avec l’eau dans le modèle étudié"],
              ["pH", "Grandeur liée à l’activité des ions H₃O⁺ ; reliée approximativement à leur concentration en solution diluée"]
            ]
          },
          {
            type: "exemple",
            titre: "Deux solutions de même concentration",
            texte: "À concentration apportée égale, un acide fort monoprotique donne généralement davantage d’ions H₃O⁺ qu’un acide faible monoprotique, dans les conditions usuelles et si l’apport de l’eau est négligeable. Leurs concentrations apportées sont identiques, mais leurs pH ne le sont pas."
          },
          {
            type: "remarque",
            titre: "Transformation et dissolution",
            texte: "Dissoudre une espèce et la faire réagir avec l’eau sont deux idées à distinguer. Une espèce peut être dissoute sans que toute sa quantité ait réagi avec l’eau."
          }
        ]
      },

      {
        id: "tle-sp-ch29-l2",
        titre: "Leçon 2 : Acides et bases forts dans l’eau",
        blocs: [
          {
            type: "definition",
            titre: "Solution d’acide fort monoprotique",
            texte: "Pour un acide fort monoprotique de concentration apportée c, on utilise, dans les conditions usuelles des solutions diluées :\n[H₃O⁺] ≈ c et pH ≈ −log₁₀(c / c°), avec c° = 1 mol·L⁻¹.\nIl faut notamment que la réaction soit pratiquement totale et que la contribution de l’eau soit négligeable."
          },
          {
            type: "definition",
            titre: "Solution de base forte apportant HO⁻",
            texte: "Pour une solution de soude NaOH de concentration apportée c, on utilise [HO⁻] ≈ c si la dissociation est complète et si l’apport de l’eau est négligeable.\nÀ 25 °C, avec les concentrations exprimées en mol·L⁻¹ : [H₃O⁺][HO⁻] ≈ 10⁻¹⁴. On en déduit le pH."
          },
          {
            type: "methode",
            titre: "Calculer le pH d’une solution de soude",
            texte: "1. Déterminer la concentration apportée c de NaOH.\n2. Dans les hypothèses du modèle, prendre [HO⁻] ≈ c.\n3. À 25 °C, calculer [H₃O⁺] ≈ 10⁻¹⁴ / [HO⁻], en utilisant les valeurs numériques en mol·L⁻¹.\n4. Calculer pH ≈ −log₁₀([H₃O⁺] / c°), avec c° = 1 mol·L⁻¹."
          },
          {
            type: "exemple",
            titre: "Solution d’acide fort",
            texte: "Une solution diluée d’acide fort monoprotique a une concentration apportée c = 1,0 × 10⁻³ mol·L⁻¹. Dans les hypothèses précédentes, [H₃O⁺] ≈ 1,0 × 10⁻³ mol·L⁻¹ et pH ≈ 3,00."
          },
          {
            type: "exemple",
            titre: "Solution de soude",
            texte: "Une solution de NaOH a une concentration apportée c = 1,0 × 10⁻² mol·L⁻¹ à 25 °C. On suppose la dissociation complète et l’apport de l’eau négligeable.\n[HO⁻] ≈ 10⁻² mol·L⁻¹, donc [H₃O⁺] ≈ 10⁻¹⁴ / 10⁻² = 10⁻¹² mol·L⁻¹.\nLe pH est approximativement 12,00."
          },
          {
            type: "remarque",
            titre: "Quand l’approximation peut échouer",
            texte: "Si la concentration apportée devient très faible, proche de 10⁻⁷ mol·L⁻¹ à 25 °C, les ions issus de l’eau ne sont plus nécessairement négligeables. Il faut alors tenir compte de l’autoprotolyse de l’eau. Dans les solutions concentrées, les activités peuvent aussi s’écarter sensiblement des concentrations."
          }
        ]
      },

      {
        id: "tle-sp-ch29-l3",
        titre: "Leçon 3 : Équilibre d’un couple acide-base et pKa",
        blocs: [
          {
            type: "introduction",
            titre: "Décrire un acide faible",
            texte: "Pour un couple AH / A⁻, la réaction de AH avec l’eau peut être limitée :\nAH + H₂O ⇌ A⁻ + H₃O⁺.\nÀ l’équilibre, les concentrations des espèces sont liées. On les utilise ici dans l’approximation des solutions suffisamment diluées."
          },
          {
            type: "definition",
            titre: "Constante d’acidité",
            texte: "Dans l’approximation des solutions diluées, la constante d’acidité du couple AH / A⁻ s’écrit :\nKa ≈ ([A⁻] / c°) × ([H₃O⁺] / c°) / ([AH] / c°), avec c° = 1 mol·L⁻¹.\nLes concentrations sont celles à l’équilibre. Ka est sans unité dans cette écriture et dépend notamment de la température."
          },
          {
            type: "definition",
            titre: "pKa",
            texte: "On définit pKa = −log₁₀(Ka).\nÀ une température donnée, parmi deux couples comparés dans le même modèle, le couple de plus petit pKa possède l’acide le plus fort. Sa base conjuguée est alors la plus faible des deux."
          },
          {
            type: "methode",
            titre: "Calculer Ka ou pKa",
            texte: "Pour passer de Ka à pKa : calculer −log₁₀(Ka).\nPour passer de pKa à Ka : calculer 10⁻ᵖᴷᵃ.\nExemple : si Ka = 1,0 × 10⁻⁵, alors pKa = 5,00."
          },
          {
            type: "definition",
            titre: "Relation entre pH, pKa et proportions",
            texte: "Pour le couple AH / A⁻, si les deux formes sont présentes à l’équilibre et si l’approximation des concentrations est valable :\npH ≈ pKa + log₁₀([A⁻] / [AH]).\nLes concentrations du rapport doivent être exprimées dans la même unité."
          },
          {
            type: "methode",
            titre: "Retrouver la forme prédominante",
            texte: "À partir de pH ≈ pKa + log₁₀([A⁻] / [AH]) :\n• si pH < pKa, alors [A⁻] < [AH] : la forme acide prédomine ;\n• si pH = pKa, alors [A⁻] = [AH] ;\n• si pH > pKa, alors [A⁻] > [AH] : la forme basique prédomine.\n« Prédominer » ne signifie pas que l’autre forme a disparu."
          },
          {
            type: "schema",
            titre: "Diagramme de prédominance",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 155' role='img' aria-label='Prédominance de la forme acide avant pKa et de la forme basique après pKa'><rect width='640' height='155' fill='white'/><line x1='55' y1='80' x2='580' y2='80' stroke='#333' stroke-width='3'/><path d='M570 73 L582 80 L570 87' fill='none' stroke='#333' stroke-width='3'/><line x1='315' y1='67' x2='315' y2='93' stroke='#333' stroke-width='3'/><text x='290' y='115' font-size='18'>pKa</text><text x='115' y='55' font-size='17'>AH prédomine</text><text x='360' y='55' font-size='17'>A⁻ prédomine</text><text x='590' y='86' font-size='17'>pH</text><text x='195' y='145' font-size='15'>À pH = pKa : [AH] = [A⁻]</text></svg>",
            legende: "Diagramme valable dans l’approximation des solutions diluées pour le couple AH / A⁻ considéré."
          },
          {
            type: "exemple",
            titre: "Comparer les proportions",
            texte: "Pour un couple de pKa = 4,8, si le pH vaut 5,8 :\npH − pKa = 1,0, donc [A⁻] / [AH] ≈ 10¹ = 10.\nLa forme basique est environ dix fois plus concentrée que la forme acide."
          }
        ]
      },

      {
        id: "tle-sp-ch29-l4",
        titre: "Leçon 4 : Exploiter le pH d’un acide faible",
        blocs: [
          {
            type: "introduction",
            titre: "Relier le pH à l’avancement",
            texte: "Étudions une solution aqueuse d’un acide faible monoprotique AH, introduit seul à la concentration c. On suppose que la solution est suffisamment diluée et que les ions H₃O⁺ issus de l’eau sont négligeables devant ceux issus de l’acide."
          },
          {
            type: "tableau",
            titre: "Bilan simplifié en concentrations",
            entetes: ["Espèce", "Concentration initiale", "Concentration à l’équilibre"],
            lignes: [
              ["AH", "c", "c − x"],
              ["A⁻", "0", "x"],
              ["H₃O⁺", "négligée", "x"]
            ]
          },
          {
            type: "texte",
            titre: "Sens du tableau",
            texte: "La réaction est AH + H₂O ⇌ A⁻ + H₃O⁺. Ici, x est l’avancement volumique à l’équilibre, exprimé en mol·L⁻¹. La stœchiométrie donne approximativement [A⁻] = [H₃O⁺] = x et [AH] = c − x.\nLe taux de transformation de l’acide est τ = x / c. C’est un nombre sans unité, souvent donné en pourcentage."
          },
          {
            type: "methode",
            titre: "Déterminer un taux à partir du pH",
            texte: "1. Calculer [H₃O⁺] ≈ 10⁻ᵖᴴ mol·L⁻¹.\n2. Vérifier que les hypothèses de l’énoncé permettent de prendre x ≈ [H₃O⁺].\n3. Calculer τ ≈ [H₃O⁺] / c, en exprimant les deux concentrations dans la même unité.\n4. Multiplier par 100 pour obtenir un pourcentage. Une valeur supérieure à 100 % indique que les données ou les hypothèses doivent être réexaminées."
          },
          {
            type: "exemple",
            titre: "Exploitation d’un pH mesuré",
            texte: "Une solution d’acide faible monoprotique, introduit seul, a c = 1,0 × 10⁻² mol·L⁻¹ et pH = 3,00. L’apport de l’eau est supposé négligeable.\n[H₃O⁺] ≈ 1,0 × 10⁻³ mol·L⁻¹, donc x ≈ 1,0 × 10⁻³ mol·L⁻¹.\nτ ≈ 10⁻³ / 10⁻² = 0,10, soit 10 %. Environ 10 % de l’acide apporté a réagi avec l’eau dans ce modèle."
          },
          {
            type: "methode",
            titre: "Estimer Ka à partir du pH et de c",
            texte: "Sous les mêmes hypothèses : [A⁻] ≈ x, [H₃O⁺] ≈ x et [AH] ≈ c − x.\nOn remplace ces concentrations dans l’expression de Ka. En utilisant les valeurs numériques en mol·L⁻¹, on obtient : Ka ≈ x² / (c − x).\nIl faut vérifier que c − x est positif. Cette formule n’est pas à appliquer lorsque les hypothèses du bilan ne sont pas satisfaites."
          },
          {
            type: "exemple",
            titre: "Suite de l’exemple",
            texte: "Avec c = 1,0 × 10⁻² mol·L⁻¹ et x = 1,0 × 10⁻³ mol·L⁻¹ :\nKa ≈ (1,0 × 10⁻³)² / (1,0 × 10⁻² − 1,0 × 10⁻³) ≈ 1,1 × 10⁻⁴.\nAinsi pKa ≈ 3,95. Les concentrations sont utilisées avec leurs valeurs numériques en mol·L⁻¹."
          },
          {
            type: "remarque",
            titre: "Ne pas anticiper la conclusion",
            texte: "On ne remplace pas automatiquement c − x par c. Cette simplification n’est acceptable que si x est suffisamment petit devant c pour la précision recherchée. Après calcul, il faut vérifier cette hypothèse."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Expliquer la différence entre la concentration d’un acide et sa force.",
        correction: "La concentration apportée indique la quantité d’acide introduite par volume de solution. La force décrit son comportement vis-à-vis de l’eau : dans le modèle usuel, la réaction est pratiquement totale pour un acide fort et limitée pour un acide faible."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Écrire la réaction de l’acide faible AH avec l’eau et identifier les couples.",
        correction: "AH + H₂O ⇌ A⁻ + H₃O⁺.\nLes couples sont AH / A⁻ et H₃O⁺ / H₂O. AH cède un proton à l’eau."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une solution diluée d’acide fort monoprotique a une concentration apportée de 1,0 × 10⁻² mol·L⁻¹. On néglige l’apport de l’eau. Estimer son pH.",
        correction: "Dans ces conditions, [H₃O⁺] ≈ 1,0 × 10⁻² mol·L⁻¹. Donc pH ≈ −log₁₀(10⁻²) = 2,00."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pour un couple AH / A⁻ de pKa = 6,0, quelle forme prédomine à pH 4,0 ? Et à pH 8,0 ?",
        correction: "À pH 4,0 < pKa, la forme acide AH prédomine. À pH 8,0 > pKa, la forme basique A⁻ prédomine. L’autre forme n’est pas nécessairement absente."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Calculer le pKa d’un couple dont Ka = 1,0 × 10⁻⁴.",
        correction: "pKa = −log₁₀(Ka) = −log₁₀(1,0 × 10⁻⁴) = 4,00."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "À 25 °C, une solution de soude a une concentration apportée de 1,0 × 10⁻³ mol·L⁻¹. La dissociation est complète et l’apport de l’eau est négligeable. Calculer approximativement [HO⁻], [H₃O⁺] et le pH.",
        correction: "[HO⁻] ≈ 1,0 × 10⁻³ mol·L⁻¹.\nÀ 25 °C, [H₃O⁺] ≈ 10⁻¹⁴ / 10⁻³ = 1,0 × 10⁻¹¹ mol·L⁻¹.\nDonc pH ≈ 11,00."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux couples ont respectivement pour pKa 3,0 et 5,0 à la même température. Quel couple possède l’acide le plus fort ? Quelle base conjuguée est la plus forte ?",
        correction: "Le plus petit pKa correspond à l’acide le plus fort : c’est celui du couple de pKa 3,0. Sa base conjuguée est la plus faible ; la base conjuguée du couple de pKa 5,0 est donc la plus forte des deux."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour un couple AH / A⁻ de pKa = 4,5, on mesure pH = 5,5. Calculer le rapport [A⁻] / [AH] dans l’approximation des solutions diluées.",
        correction: "pH − pKa = log₁₀([A⁻] / [AH]) = 1,0.\nDonc [A⁻] / [AH] ≈ 10¹ = 10. La forme basique est environ dix fois plus concentrée que la forme acide."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour un couple AH / A⁻ de pKa = 6,2, on a [A⁻] = [AH] / 10. Estimer le pH.",
        correction: "Le rapport [A⁻] / [AH] vaut 0,1 = 10⁻¹.\npH ≈ pKa + log₁₀(0,1) = 6,2 − 1 = 5,2."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une solution d’un acide faible monoprotique AH, introduit seul à c = 0,020 mol·L⁻¹, a un pH de 3,00. L’apport de l’eau en H₃O⁺ est négligeable. Estimer le taux de transformation de AH.",
        correction: "[H₃O⁺] ≈ 10⁻³ = 0,0010 mol·L⁻¹. Dans les hypothèses données, x ≈ 0,0010 mol·L⁻¹.\nτ ≈ x / c = 0,0010 / 0,020 = 0,050, soit 5,0 %."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "À une température donnée, un couple a pKa = 5,0. Calculer Ka.",
        correction: "Ka = 10⁻ᵖᴷᵃ = 10⁻⁵·⁰ = 1,0 × 10⁻⁵."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une solution d’acide faible monoprotique AH, introduit seul à c = 0,010 mol·L⁻¹, a un pH de 3,00. L’apport de l’eau en ions H₃O⁺ est négligeable. Estimer [AH], [A⁻] et Ka.",
        correction: "[H₃O⁺] ≈ 1,0 × 10⁻³ mol·L⁻¹. Avec la stœchiométrie et les hypothèses données, [A⁻] ≈ 1,0 × 10⁻³ mol·L⁻¹.\n[AH] ≈ c − [A⁻] = 0,010 − 0,0010 = 0,0090 mol·L⁻¹.\nAvec les valeurs numériques des concentrations en mol·L⁻¹ : Ka ≈ [A⁻][H₃O⁺] / [AH] ≈ (10⁻³ × 10⁻³) / 0,0090 ≈ 1,1 × 10⁻⁴."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une solution contenant les deux formes d’un couple AH / A⁻ a un pH de 5,0. Pour ce couple, pKa = 4,0. La concentration totale [AH] + [A⁻] vaut 0,011 mol·L⁻¹. Estimer les concentrations des deux formes.",
        correction: "Le rapport [A⁻] / [AH] ≈ 10^(pH − pKa) = 10. Posons [AH] = a ; alors [A⁻] = 10a.\nLa somme vaut 11a = 0,011 mol·L⁻¹, d’où a = 0,0010 mol·L⁻¹.\nAinsi [AH] ≈ 0,0010 mol·L⁻¹ et [A⁻] ≈ 0,010 mol·L⁻¹."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : à une température fixée, on prépare une solution aqueuse diluée d’un acide monoprotique AH, introduit seul, de concentration c = 0,020 mol·L⁻¹. Son pH est 3,00. L’apport de l’eau en ions H₃O⁺ est négligeable. 1. Écrire la réaction avec l’eau. 2. Estimer [H₃O⁺], [A⁻] et [AH] à l’équilibre. 3. Calculer le taux de transformation. 4. Estimer Ka et pKa. On donne −log₁₀(5,3 × 10⁻⁵) ≈ 4,28.",
        correction: "1. AH + H₂O ⇌ A⁻ + H₃O⁺.\n2. [H₃O⁺] ≈ 10⁻³ = 0,0010 mol·L⁻¹. D’après la stœchiométrie, [A⁻] ≈ 0,0010 mol·L⁻¹ et [AH] ≈ 0,020 − 0,0010 = 0,019 mol·L⁻¹.\n3. τ ≈ 0,0010 / 0,020 = 0,050, soit 5,0 %. La transformation est limitée dans le modèle utilisé.\n4. Avec les valeurs numériques en mol·L⁻¹ : Ka ≈ (0,0010 × 0,0010) / 0,019 ≈ 5,3 × 10⁻⁵. Donc pKa ≈ 4,28."
      }
    ]
  }
]);
