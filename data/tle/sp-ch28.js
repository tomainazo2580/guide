enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch28",
    titre: "Chapitre 28 : Réactions acido-basiques et pH",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch28-l1",
        titre: "Leçon 1 : Acides, bases et couples conjugués",
        blocs: [
          {
            type: "introduction",
            titre: "Une réaction par transfert de proton",
            texte: "Les réactions acido-basiques interviennent dans de nombreuses solutions. Pour les comprendre, on utilise ici le modèle de Brønsted : une réaction acido-basique met en jeu un transfert d’ion hydrogène H⁺, appelé proton."
          },
          {
            type: "definition",
            titre: "Acide et base de Brønsted",
            texte: "Un acide est une espèce capable de céder un proton H⁺. Une base est une espèce capable de capter un proton H⁺.\nCes définitions décrivent une aptitude : pour qu’un transfert ait lieu, il faut qu’un partenaire approprié soit présent."
          },
          {
            type: "definition",
            titre: "Couple acide-base",
            texte: "Un couple acide-base est formé de deux espèces conjuguées qui ne diffèrent que par un proton. On le note dans l’ordre acide/base :\nacide ⇌ base + H⁺.\nCette écriture aide à repérer les deux formes ; elle ne décrit pas à elle seule la présence d’un proton libre en solution aqueuse."
          },
          {
            type: "tableau",
            titre: "Quelques couples usuels",
            entetes: ["Couple acide/base", "Passage de l’acide à la base"],
            lignes: [
              ["H₃O⁺ / H₂O", "H₃O⁺ cède H⁺ et devient H₂O"],
              ["CH₃COOH / CH₃COO⁻", "CH₃COOH cède H⁺ et devient CH₃COO⁻"],
              ["NH₄⁺ / NH₃", "NH₄⁺ cède H⁺ et devient NH₃"],
              ["H₂O / HO⁻", "H₂O cède H⁺ et devient HO⁻"]
            ]
          },
          {
            type: "exemple",
            titre: "Retrouver la forme conjuguée",
            texte: "L’acide éthanoïque CH₃COOH perd un proton H⁺ : il devient l’ion éthanoate CH₃COO⁻. Le couple est donc CH₃COOH / CH₃COO⁻.\nInversement, l’ion éthanoate peut capter H⁺ et redonner CH₃COOH."
          },
          {
            type: "remarque",
            titre: "Attention aux charges",
            texte: "Quand une espèce cède H⁺, sa charge algébrique diminue d’une unité. Par exemple NH₄⁺ devient NH₃. Quand une espèce capte H⁺, sa charge augmente d’une unité : NH₃ devient NH₄⁺."
          },
          {
            type: "definition",
            titre: "Une espèce amphotère",
            texte: "Une espèce amphotère peut se comporter comme un acide ou comme une base selon le partenaire rencontré. L’eau en est un exemple : elle appartient aux couples H₃O⁺ / H₂O et H₂O / HO⁻."
          }
        ]
      },

      {
        id: "tle-sp-ch28-l2",
        titre: "Leçon 2 : Écrire une réaction acido-basique",
        blocs: [
          {
            type: "introduction",
            titre: "Un acide rencontre une base",
            texte: "L’acide d’un couple peut céder un proton à la base d’un autre couple. L’équation générale s’écrit :\nacide 1 + base 2 ⇌ base 1 + acide 2.\nLa double flèche rappelle qu’une transformation peut être limitée par une réaction inverse. Le caractère plus ou moins avancé dépend des espèces et des conditions."
          },
          {
            type: "schema",
            titre: "Transfert du proton",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 170' role='img' aria-label='Transfert de H plus de l’acide 1 vers la base 2'><rect width='640' height='170' fill='white'/><rect x='25' y='55' width='130' height='50' rx='8' fill='#ffe5d8' stroke='#a54'/><text x='45' y='85' font-size='18'>Acide 1</text><rect x='485' y='55' width='130' height='50' rx='8' fill='#dceeff' stroke='#467'/><text x='507' y='85' font-size='18'>Base 2</text><path d='M160 80 L480 80' stroke='#333' stroke-width='3'/><path d='M468 72 L482 80 L468 88' fill='none' stroke='#333' stroke-width='3'/><text x='286' y='65' font-size='20'>H⁺</text><text x='34' y='140' font-size='15'>devient base 1</text><text x='475' y='140' font-size='15'>devient acide 2</text></svg>",
            legende: "L’acide 1 cède un proton à la base 2. Chaque réactif devient son espèce conjuguée."
          },
          {
            type: "methode",
            titre: "Méthode de rédaction",
            texte: "1. Identifier l’acide qui cède H⁺ et la base qui le capte.\n2. Écrire leurs deux couples dans l’ordre acide/base.\n3. Placer à droite la base conjuguée de l’acide et l’acide conjugué de la base.\n4. Vérifier la conservation des atomes et de la charge électrique totale.\n5. Utiliser les indications de l’énoncé pour savoir si la transformation doit être considérée comme limitée ou pratiquement totale."
          },
          {
            type: "exemple",
            titre: "Réaction de l’acide éthanoïque avec l’eau",
            texte: "Couples : CH₃COOH / CH₃COO⁻ et H₃O⁺ / H₂O.\nCH₃COOH cède H⁺ à H₂O, qui joue ici le rôle de base :\nCH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺.\nÀ gauche et à droite, la charge totale est nulle. Dans l’eau, l’ion H⁺ est associé à des molécules d’eau ; on le représente notamment par H₃O⁺."
          },
          {
            type: "exemple",
            titre: "Réaction de l’ammoniac avec l’eau",
            texte: "Couples : NH₄⁺ / NH₃ et H₂O / HO⁻.\nNH₃ capte un proton de H₂O :\nNH₃ + H₂O ⇌ NH₄⁺ + HO⁻.\nL’eau joue ici le rôle d’acide, alors que NH₃ est la base."
          },
          {
            type: "exemple",
            titre: "Réaction entre ions oxonium et hydroxyde",
            texte: "Les ions H₃O⁺ et HO⁻ réagissent selon :\nH₃O⁺ + HO⁻ → 2 H₂O.\nL’acide H₃O⁺ cède un proton à la base HO⁻. En solution aqueuse diluée, cette transformation est habituellement considérée comme pratiquement totale."
          },
          {
            type: "remarque",
            titre: "Ion hydroxyde",
            texte: "L’ion hydroxyde peut être écrit HO⁻ ou OH⁻. Ces deux écritures désignent la même espèce ; nous utiliserons principalement HO⁻ dans ce chapitre."
          }
        ]
      },

      {
        id: "tle-sp-ch28-l3",
        titre: "Leçon 3 : pH d’une solution aqueuse",
        blocs: [
          {
            type: "definition",
            titre: "Définition pratique du pH",
            texte: "Pour une solution aqueuse suffisamment diluée, on utilise l’approximation :\npH ≈ −log₁₀([H₃O⁺] / c°), avec c° = 1 mol·L⁻¹.\n[H₃O⁺] est la concentration molaire en ions oxonium. Le rapport dans le logarithme est sans unité.\nEn pratique, si [H₃O⁺] est exprimée en mol·L⁻¹, sa valeur numérique vaut approximativement 10⁻ᵖᴴ."
          },
          {
            type: "methode",
            titre: "Passer du pH à la concentration",
            texte: "Avec l’approximation des solutions diluées :\n[H₃O⁺] ≈ 10⁻ᵖᴴ mol·L⁻¹.\nPour passer d’une concentration au pH, calculer −log₁₀ de sa valeur numérique exprimée en mol·L⁻¹.\nUn pH diminué d’une unité correspond à une concentration en H₃O⁺ multipliée par 10, dans cette approximation."
          },
          {
            type: "exemple",
            titre: "Deux calculs",
            texte: "Si [H₃O⁺] = 1,0 × 10⁻³ mol·L⁻¹, alors pH ≈ 3,00.\nSi pH = 5,00, alors [H₃O⁺] ≈ 1,0 × 10⁻⁵ mol·L⁻¹.\nUne solution de pH 3 contient donc environ 100 fois plus d’ions H₃O⁺ par litre qu’une solution de pH 5."
          },
          {
            type: "definition",
            titre: "Acidité et basicité à 25 °C",
            texte: "À 25 °C, une solution aqueuse neutre vérifie [H₃O⁺] = [HO⁻] et son pH est approximativement 7,0.\nÀ cette température : pH < 7 indique une solution acide ; pH > 7 indique une solution basique.\nLa valeur du pH neutre dépend de la température : ne pas utiliser systématiquement 7,0 sans cette précision."
          },
          {
            type: "schema",
            titre: "Repères sur le pH à 25 °C",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 150' role='img' aria-label='Repères de pH à 25 degrés Celsius'><rect width='640' height='150' fill='white'/><line x1='55' y1='65' x2='585' y2='65' stroke='#333' stroke-width='4'/><line x1='55' y1='55' x2='55' y2='75' stroke='#333' stroke-width='2'/><line x1='320' y1='50' x2='320' y2='80' stroke='#333' stroke-width='2'/><line x1='585' y1='55' x2='585' y2='75' stroke='#333' stroke-width='2'/><text x='48' y='100' font-size='17'>0</text><text x='315' y='100' font-size='17'>7</text><text x='575' y='100' font-size='17'>14</text><text x='110' y='40' font-size='17' fill='#a33'>acide</text><text x='295' y='30' font-size='17'>neutre</text><text x='450' y='40' font-size='17' fill='#237'>basique</text><text x='115' y='135' font-size='15'>Repères usuels, non des limites absolues</text></svg>",
            legende: "À 25 °C, le pH neutre est proche de 7. Le pH peut être inférieur à 0 ou supérieur à 14 : les valeurs 0 et 14 ne sont pas des limites absolues."
          },
          {
            type: "texte",
            titre: "Mesurer un pH",
            texte: "Le papier indicateur donne une estimation par comparaison de couleur. Un pH-mètre correctement étalonné permet une mesure plus précise ; on rince son électrode selon les consignes entre deux mesures. La température et l’état de l’appareil influencent la mesure."
          },
          {
            type: "remarque",
            titre: "Limites du modèle",
            texte: "La définition thermodynamique du pH repose sur l’activité des ions H₃O⁺, et non directement sur leur concentration. L’approximation précédente convient aux exercices de solutions suffisamment diluées ; elle peut devenir imprécise dans les solutions concentrées."
          }
        ]
      },

      {
        id: "tle-sp-ch28-l4",
        titre: "Leçon 4 : Eau, produit ionique et dilution",
        blocs: [
          {
            type: "texte",
            titre: "Autoprotolyse de l’eau",
            texte: "Deux molécules d’eau peuvent échanger un proton :\n2 H₂O ⇌ H₃O⁺ + HO⁻.\nCette réaction produit simultanément des ions oxonium et hydroxyde. L’eau pure en contient donc, même si leur concentration est faible."
          },
          {
            type: "definition",
            titre: "Produit ionique de l’eau",
            texte: "À 25 °C, dans l’approximation des solutions diluées :\n[H₃O⁺] × [HO⁻] ≈ 1,0 × 10⁻¹⁴, lorsque les deux concentrations sont exprimées en mol·L⁻¹.\nDans l’eau pure à cette température, [H₃O⁺] = [HO⁻] ≈ 1,0 × 10⁻⁷ mol·L⁻¹, d’où pH ≈ 7,0."
          },
          {
            type: "methode",
            titre: "Calculer [HO⁻] à partir du pH",
            texte: "À 25 °C et dans l’approximation des solutions diluées :\n1. Calculer [H₃O⁺] ≈ 10⁻ᵖᴴ mol·L⁻¹.\n2. Utiliser [HO⁻] ≈ 10⁻¹⁴ / [H₃O⁺], en prenant les valeurs numériques des concentrations en mol·L⁻¹.\n3. Donner le résultat en mol·L⁻¹."
          },
          {
            type: "exemple",
            titre: "Solution de pH 9,00",
            texte: "À 25 °C, [H₃O⁺] ≈ 10⁻⁹ mol·L⁻¹.\nLa relation du produit ionique donne [HO⁻] ≈ 10⁻¹⁴ / 10⁻⁹ = 10⁻⁵ mol·L⁻¹.\nLa solution est basique car son pH est supérieur à 7 à cette température."
          },
          {
            type: "remarque",
            titre: "Dilution et pH",
            texte: "Diluer une solution aqueuse acide ou basique avec de l’eau pure rapproche généralement son pH de celui de l’eau pure, dans les conditions usuelles.\nAttention : la relation de dilution s’applique directement à la quantité de soluté conservée, mais pas toujours à la concentration en H₃O⁺. Une réaction avec l’eau et l’autoprotolyse peuvent modifier cette concentration. On ne peut donc pas affirmer, pour toute solution, qu’une dilution par 10 change le pH exactement d’une unité."
          },
          {
            type: "exemple",
            titre: "Cas approché d’un acide fort dilué",
            texte: "On dilue dix fois une solution d’un acide fort monoprotique dont la concentration initiale est 1,0 × 10⁻² mol·L⁻¹. Si l’acide est considéré comme totalement transformé et si l’apport de l’eau en H₃O⁺ reste négligeable, [H₃O⁺] passe approximativement de 10⁻² à 10⁻³ mol·L⁻¹ : le pH passe de 2 à 3.\nCette règle approchée ne doit pas être appliquée sans vérifier ses hypothèses."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Les solutions acides ou basiques peuvent être corrosives, même lorsque leur aspect est banal. Au laboratoire, porter les protections prescrites, consulter les consignes et ne jamais pipeter à la bouche. Pour une dilution d’acide concentré, appliquer le protocole encadré : on verse progressivement l’acide dans l’eau, jamais l’eau dans l’acide."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Selon Brønsted, définir un acide et une base.",
        correction: "Un acide est une espèce capable de céder un proton H⁺. Une base est une espèce capable de capter un proton H⁺."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Donner la base conjuguée de H₃O⁺ et l’acide conjugué de NH₃.",
        correction: "H₃O⁺ cède H⁺ et devient H₂O : sa base conjuguée est H₂O.\nNH₃ capte H⁺ et devient NH₄⁺ : son acide conjugué est NH₄⁺."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans le couple CH₃COOH / CH₃COO⁻, identifier l’acide et la base. Que devient l’acide lorsqu’il cède un proton ?",
        correction: "CH₃COOH est l’acide et CH₃COO⁻ sa base conjuguée. Lorsque CH₃COOH cède H⁺, il devient CH₃COO⁻."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À 25 °C, classer les solutions suivantes comme acides, neutres ou basiques : A de pH 2,5 ; B de pH 7,0 ; C de pH 10,2.",
        correction: "À 25 °C, le pH neutre est proche de 7.\nA : acide, car 2,5 < 7.\nB : neutre, car son pH vaut 7,0.\nC : basique, car 10,2 > 7."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une solution de pH 3 et une solution de pH 5 sont suffisamment diluées pour utiliser l’approximation du cours. Comparer leurs concentrations en ions H₃O⁺.",
        correction: "Pour pH 3, [H₃O⁺] ≈ 10⁻³ mol·L⁻¹ ; pour pH 5, [H₃O⁺] ≈ 10⁻⁵ mol·L⁻¹.\nLe rapport vaut 10⁻³ / 10⁻⁵ = 100 : la première solution contient environ 100 fois plus d’ions H₃O⁺ par litre."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Écrire la réaction entre l’acide NH₄⁺ et la base HO⁻. Indication : les couples sont NH₄⁺ / NH₃ et H₂O / HO⁻.",
        correction: "NH₄⁺ cède H⁺ et devient NH₃. HO⁻ capte H⁺ et devient H₂O.\nL’équation est : NH₄⁺ + HO⁻ ⇌ NH₃ + H₂O.\nCharge totale : +1 − 1 = 0 à gauche et 0 à droite. Les atomes sont aussi conservés."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "L’ion hydrogénocarbonate HCO₃⁻ peut appartenir aux couples H₂CO₃ / HCO₃⁻ et HCO₃⁻ / CO₃²⁻. Expliquer pourquoi il est amphotère.",
        correction: "Dans le premier couple, HCO₃⁻ peut capter H⁺ et devenir H₂CO₃ : il joue le rôle de base.\nDans le second, il peut céder H⁺ et devenir CO₃²⁻ : il joue le rôle d’acide. Il est donc amphotère."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une solution aqueuse diluée contient [H₃O⁺] = 1,0 × 10⁻⁴ mol·L⁻¹. Calculer son pH approché.",
        correction: "Avec la concentration exprimée en mol·L⁻¹ : pH ≈ −log₁₀(1,0 × 10⁻⁴) = 4,00."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le pH d’une solution aqueuse suffisamment diluée vaut 3,30. Calculer [H₃O⁺] à deux chiffres significatifs. On donne 10⁻⁰·³⁰ ≈ 0,50.",
        correction: "[H₃O⁺] ≈ 10⁻³·³⁰ mol·L⁻¹ = 10⁻³ × 10⁻⁰·³⁰ mol·L⁻¹.\nDonc [H₃O⁺] ≈ 1,0 × 10⁻³ × 0,50 = 5,0 × 10⁻⁴ mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "À 25 °C, une solution aqueuse diluée a un pH de 11,00. Calculer approximativement [H₃O⁺] et [HO⁻].",
        correction: "[H₃O⁺] ≈ 10⁻¹¹ mol·L⁻¹.\nÀ 25 °C, [H₃O⁺][HO⁻] ≈ 10⁻¹⁴ avec les concentrations en mol·L⁻¹.\nAinsi [HO⁻] ≈ 10⁻¹⁴ / 10⁻¹¹ = 10⁻³ mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Écrire la réaction entre l’acide éthanoïque CH₃COOH et la base NH₃. Les couples sont CH₃COOH / CH₃COO⁻ et NH₄⁺ / NH₃. Vérifier la charge totale.",
        correction: "CH₃COOH cède H⁺ à NH₃. On obtient :\nCH₃COOH + NH₃ ⇌ CH₃COO⁻ + NH₄⁺.\nLa charge totale est nulle à gauche et vaut −1 + 1 = 0 à droite."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une solution d’acide fort monoprotique est suffisamment diluée pour les approximations usuelles. Sa concentration est 1,0 × 10⁻² mol·L⁻¹. On la dilue dix fois. En supposant l’acide totalement transformé et l’apport de l’eau en H₃O⁺ négligeable avant et après dilution, estimer les deux pH.",
        correction: "Avant dilution, [H₃O⁺] ≈ 1,0 × 10⁻² mol·L⁻¹, donc pH ≈ 2,00.\nAprès dilution, la concentration de l’acide apporté est 1,0 × 10⁻³ mol·L⁻¹. Avec les hypothèses données, [H₃O⁺] ≈ 1,0 × 10⁻³ mol·L⁻¹, donc pH ≈ 3,00."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "À 25 °C, une solution aqueuse diluée a [HO⁻] = 2,0 × 10⁻⁴ mol·L⁻¹. Calculer [H₃O⁺] puis le pH. On donne log₁₀(5,0) ≈ 0,70.",
        correction: "À 25 °C, [H₃O⁺] ≈ 10⁻¹⁴ / (2,0 × 10⁻⁴) = 5,0 × 10⁻¹¹ mol·L⁻¹.\npH ≈ −log₁₀(5,0 × 10⁻¹¹) = 11 − log₁₀(5,0) ≈ 10,30.\nLe pH est supérieur à 7 : la solution est basique à 25 °C."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une solution aqueuse diluée d’acide éthanoïque a un pH de 3,00 à 25 °C. 1. Écrire sa réaction avec l’eau et nommer les deux couples. 2. Calculer [H₃O⁺] et [HO⁻]. 3. Une autre solution a un pH de 5,00 : comparer sa concentration en H₃O⁺ à celle de la première. 4. Peut-on affirmer sans autre hypothèse qu’une dilution par 10 de la première solution donnerait un pH de 4,00 ?",
        correction: "1. CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺. Les couples sont CH₃COOH / CH₃COO⁻ et H₃O⁺ / H₂O.\n2. [H₃O⁺] ≈ 10⁻³·⁰⁰ = 1,0 × 10⁻³ mol·L⁻¹. À 25 °C, [HO⁻] ≈ 10⁻¹⁴ / 10⁻³ = 1,0 × 10⁻¹¹ mol·L⁻¹.\n3. Dans l’autre solution, [H₃O⁺] ≈ 1,0 × 10⁻⁵ mol·L⁻¹. La première en contient environ 100 fois plus par litre.\n4. Non. La dilution modifie l’équilibre entre l’acide éthanoïque et l’eau. La concentration en H₃O⁺ ne suit donc pas nécessairement une simple division par 10. Des données et un modèle supplémentaires sont nécessaires."
      }
    ]
  }
]);
