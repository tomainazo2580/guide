enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch31",
    titre: "Chapitre 31 : Dosages acido-basiques",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch31-l1",
        titre: "Leçon 1 : Principe d’un dosage",
        blocs: [
          {
            type: "introduction",
            titre: "Déterminer une concentration inconnue",
            texte: "Un dosage permet de déterminer la quantité ou la concentration d’une espèce dans une solution. Dans un dosage par titrage, on fait réagir l’espèce à doser avec une solution de concentration connue, ajoutée progressivement."
          },
          {
            type: "definition",
            titre: "Vocabulaire",
            texte: "L’espèce titrée est l’espèce dont on cherche la quantité ou la concentration. La solution titrante contient le réactif de concentration connue. Le volume de solution titrante ajouté est noté V ; le volume ajouté à l’équivalence est noté VE."
          },
          {
            type: "texte",
            titre: "Conditions de la réaction support",
            texte: "Pour un titrage exploitable, la réaction choisie doit être suffisamment rapide, pratiquement totale et unique dans les conditions de l’expérience. Il faut aussi disposer d’un moyen de repérer l’équivalence."
          },
          {
            type: "definition",
            titre: "Équivalence",
            texte: "À l’équivalence, le réactif titrant et l’espèce titrée initialement présente ont été introduits dans les proportions stœchiométriques de la réaction support. L’équivalence est définie par les quantités de matière, et non par une valeur de pH fixée à l’avance."
          },
          {
            type: "exemple",
            titre: "Un acide dosé par une base",
            texte: "Pour doser un acide AH par des ions hydroxyde HO⁻, une réaction support possible est :\nAH + HO⁻ → A⁻ + H₂O.\nSi cette réaction est pratiquement totale et sans réaction concurrente notable, une mole de AH réagit avec une mole de HO⁻."
          },
          {
            type: "remarque",
            titre: "Avant et après l’équivalence",
            texte: "Avant l’équivalence, l’espèce titrée est en excès par rapport au titrant ajouté, dans le modèle d’une réaction totale. Après l’équivalence, le titrant ajouté est en excès. À l’équivalence, les proportions sont stœchiométriques."
          }
        ]
      },

      {
        id: "tle-sp-ch31-l2",
        titre: "Leçon 2 : Réaliser et suivre un titrage",
        blocs: [
          {
            type: "schema",
            titre: "Montage d’un titrage",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300' role='img' aria-label='Burette contenant la solution titrante au-dessus d’un bécher contenant la solution titrée'><rect width='600' height='300' fill='white'/><line x1='120' y1='25' x2='120' y2='265' stroke='#555' stroke-width='5'/><line x1='70' y1='265' x2='205' y2='265' stroke='#555' stroke-width='5'/><rect x='220' y='25' width='24' height='125' fill='#d9efff' stroke='#333' stroke-width='2'/><line x1='244' y1='48' x2='255' y2='48' stroke='#333'/><line x1='244' y1='70' x2='255' y2='70' stroke='#333'/><line x1='244' y1='92' x2='255' y2='92' stroke='#333'/><line x1='244' y1='114' x2='255' y2='114' stroke='#333'/><line x1='232' y1='150' x2='232' y2='175' stroke='#333' stroke-width='3'/><line x1='220' y1='163' x2='244' y2='163' stroke='#333' stroke-width='3'/><circle cx='232' cy='185' r='4' fill='#79b9df'/><path d='M180 195 L188 255 L276 255 L284 195' fill='none' stroke='#333' stroke-width='3'/><path d='M185 220 L190 252 L274 252 L279 220 Z' fill='#e3f5ff'/><text x='285' y='50' font-size='17'>Burette graduée</text><text x='285' y='72' font-size='15'>solution titrante</text><text x='310' y='215' font-size='17'>Solution titrée</text><text x='310' y='238' font-size='15'>dans le bécher</text><text x='300' y='270' font-size='14'>Agitation non représentée</text><line x1='120' y1='60' x2='220' y2='60' stroke='#777' stroke-width='3'/></svg>",
            legende: "La burette contient la solution titrante. Le bécher contient un volume connu de solution à doser ; on agite pendant l’ajout."
          },
          {
            type: "methode",
            titre: "Étapes d’un titrage",
            texte: "1. Prélever précisément un volume connu de solution à doser avec une pipette jaugée et une propipette, puis le verser dans un bécher.\n2. Remplir la burette avec la solution titrante de concentration connue, après préparation du matériel selon les consignes du laboratoire.\n3. Ajouter progressivement le titrant en agitant. À proximité de l’équivalence, ajouter plus lentement, éventuellement goutte à goutte.\n4. Repérer l’équivalence avec la méthode choisie et relever le volume de titrant versé.\n5. Exploiter l’équation de réaction et les proportions stœchiométriques."
          },
          {
            type: "texte",
            titre: "Suivi pH-métrique",
            texte: "On mesure le pH du mélange après différents volumes de titrant ajoutés, puis on trace pH en fonction du volume versé. L’équivalence se repère généralement dans la zone où le pH varie rapidement, par une méthode graphique ou numérique adaptée aux données."
          },
          {
            type: "texte",
            titre: "Suivi colorimétrique",
            texte: "Un indicateur coloré change de couleur dans une certaine zone de pH. On choisit un indicateur dont la zone de virage se situe dans le saut de pH autour de l’équivalence. Le changement de couleur repère un point final expérimental, qui doit être aussi proche que possible de l’équivalence."
          },
          {
            type: "remarque",
            titre: "Sécurité et lecture",
            texte: "Porter les protections prescrites et ne jamais pipeter à la bouche. Lire la burette à hauteur des yeux ; le volume versé est la différence entre les lectures finale et initiale. Une lecture initiale nulle n’est pas obligatoire."
          },
          {
            type: "schema",
            titre: "Allure d’un titrage d’acide par une base",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 280' role='img' aria-label='Courbe de pH croissante présentant un saut près de l’équivalence'><rect width='640' height='280' fill='white'/><line x1='70' y1='235' x2='590' y2='235' stroke='#333' stroke-width='2'/><path d='M580 229 L592 235 L580 241' fill='none' stroke='#333' stroke-width='2'/><line x1='70' y1='235' x2='70' y2='25' stroke='#333' stroke-width='2'/><path d='M64 35 L70 23 L76 35' fill='none' stroke='#333' stroke-width='2'/><path d='M70 215 C150 210 230 200 290 180 C320 170 325 155 330 130 C335 100 340 80 370 68 C425 48 495 44 570 42' fill='none' stroke='#246a9b' stroke-width='4'/><line x1='332' y1='235' x2='332' y2='120' stroke='#a44' stroke-dasharray='6 5' stroke-width='2'/><circle cx='332' cy='120' r='5' fill='#a44'/><text x='300' y='260' font-size='16'>VE</text><text x='22' y='25' font-size='17'>pH</text><text x='465' y='265' font-size='16'>V titrant</text><text x='355' y='125' font-size='15'>voisinage de</text><text x='355' y='145' font-size='15'>l’équivalence</text></svg>",
            legende: "Allure schématique d’un titrage d’acide par une base. La forme précise et le pH à l’équivalence dépendent des espèces et des conditions."
          }
        ]
      },

      {
        id: "tle-sp-ch31-l3",
        titre: "Leçon 3 : Exploiter l’équivalence",
        blocs: [
          {
            type: "definition",
            titre: "Relation stœchiométrique générale",
            texte: "Pour une réaction support écrite : a A + b B → produits, où A est l’espèce titrée et B le titrant, les quantités à l’équivalence vérifient :\nn₀(A) / a = nE(B) / b.\nIci n₀(A) est la quantité initiale dans le prélèvement et nE(B) la quantité de titrant versée à l’équivalence."
          },
          {
            type: "methode",
            titre: "Rédiger le calcul",
            texte: "1. Écrire et équilibrer la réaction support.\n2. Écrire la relation entre quantités à l’équivalence en tenant compte des coefficients.\n3. Remplacer chaque quantité par cV si l’espèce est en solution.\n4. Convertir les volumes en litres pour calculer une quantité en mol. Dans un rapport de volumes, on peut utiliser la même unité pour les deux.\n5. Isoler la grandeur cherchée et conclure avec son unité."
          },
          {
            type: "exemple",
            titre: "Cas d’une réaction 1:1",
            texte: "On dose VA = 20,0 mL d’un acide AH par une solution de soude de concentration cB = 0,100 mol·L⁻¹. L’équivalence est obtenue pour VE = 15,0 mL. La réaction AH + HO⁻ → A⁻ + H₂O est supposée totale.\nÀ l’équivalence : n₀(AH) = nE(HO⁻), donc cAVA = cBVE.\ncA = 0,100 × 15,0 / 20,0 = 0,0750 mol·L⁻¹."
          },
          {
            type: "exemple",
            titre: "Cas d’une réaction 1:2",
            texte: "Supposons qu’un diacide H₂A soit dosé globalement selon : H₂A + 2 HO⁻ → A²⁻ + 2 H₂O. L’énoncé indique que cette réaction est adaptée au titrage et que l’équivalence observée correspond à ce bilan global.\nÀ l’équivalence : n₀(H₂A) = nE(HO⁻) / 2.\nOn ne doit donc pas utiliser la relation 1:1 sans tenir compte du coefficient 2."
          },
          {
            type: "remarque",
            titre: "Prélèvement et solution initiale",
            texte: "Le calcul donne d’abord la concentration de la solution effectivement prélevée pour le titrage. Si cette solution provient d’une dilution, il faut ensuite retrouver la concentration de la solution initiale à l’aide du facteur de dilution."
          }
        ]
      },

      {
        id: "tle-sp-ch31-l4",
        titre: "Leçon 4 : Courbes, indicateurs et demi-équivalence",
        blocs: [
          {
            type: "texte",
            titre: "Le pH à l’équivalence n’est pas toujours 7",
            texte: "Lors du titrage d’un acide fort par une base forte, le pH à l’équivalence est proche de 7 à 25 °C dans le modèle usuel des solutions diluées.\nPour un acide faible titré par une base forte, la base conjuguée formée réagit avec l’eau : le pH à l’équivalence est généralement supérieur à 7 à 25 °C. Il dépend des concentrations et du couple."
          },
          {
            type: "definition",
            titre: "Demi-équivalence",
            texte: "Pour le titrage d’un acide faible monoprotique AH par une base forte, la demi-équivalence correspond à V = VE / 2. Dans le modèle usuel, si la réaction de titrage est pratiquement totale et si les corrections dues aux équilibres sont négligeables, on a alors approximativement n(AH) = n(A⁻), donc pH ≈ pKa."
          },
          {
            type: "methode",
            titre: "Lire une courbe pH-métrique",
            texte: "1. Repérer le saut de pH et estimer le volume équivalent VE par la méthode demandée ou à partir des données disponibles.\n2. Lire le pH correspondant à VE si nécessaire, sans supposer qu’il vaut toujours 7.\n3. Pour le cas approprié d’un acide faible monoprotique dosé par une base forte, repérer VE / 2 et lire le pH pour estimer le pKa.\nUne courbe trop imprécise peut ne pas permettre une lecture fiable."
          },
          {
            type: "tableau",
            titre: "Exemples de zones de virage",
            entetes: ["Indicateur", "Zone de virage approximative"],
            lignes: [
              ["Hélianthine", "pH 3,1 à 4,4"],
              ["Bleu de bromothymol", "pH 6,0 à 7,6"],
              ["Phénolphtaléine", "pH 8,2 à 10,0"]
            ]
          },
          {
            type: "methode",
            titre: "Choisir un indicateur",
            texte: "Comparer la zone de virage de l’indicateur au saut de pH observé ou fourni autour de l’équivalence. Choisir une zone située dans ce saut, de manière à ce que le point final coloré soit proche de l’équivalence. Ne pas choisir uniquement à partir du nom de l’acide ou de la base."
          },
          {
            type: "exemple",
            titre: "Lecture à la demi-équivalence",
            texte: "Pour le titrage adapté d’un acide faible monoprotique, on trouve VE = 20,0 mL. À V = 10,0 mL, le pH lu vaut 4,8.\nDans les hypothèses du modèle, V = VE / 2 et pKa ≈ pH = 4,8."
          },
          {
            type: "remarque",
            titre: "Données expérimentales",
            texte: "Le volume équivalent est estimé avec une incertitude. Un saut peu marqué, des ajouts trop espacés ou un mauvais choix d’indicateur peuvent rendre son repérage difficile."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Dans un titrage, distinguer solution titrante et espèce titrée.",
        correction: "La solution titrante contient le réactif de concentration connue, ajouté progressivement. L’espèce titrée est celle dont on cherche la quantité ou la concentration dans le prélèvement."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définir l’équivalence d’un titrage.",
        correction: "À l’équivalence, la quantité de titrant versée et la quantité initiale d’espèce titrée sont dans les proportions stœchiométriques de la réaction support."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "La burette indique 0,40 mL avant un titrage et 16,70 mL à l’équivalence. Calculer le volume versé.",
        correction: "Le volume versé est la différence des lectures : VE = 16,70 − 0,40 = 16,30 mL."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pourquoi ajoute-t-on souvent le titrant goutte à goutte près de l’équivalence ?",
        correction: "Le pH ou la couleur peut changer rapidement près de l’équivalence. Un ajout goutte à goutte permet de mieux repérer le volume correspondant et réduit le risque de le dépasser fortement."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Le pH à l’équivalence d’un titrage acido-basique vaut-il toujours 7 ?",
        correction: "Non. Il dépend des espèces et des conditions. Par exemple, pour un acide faible titré par une base forte, il est généralement supérieur à 7 à 25 °C."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On dose 10,0 mL d’un acide monoprotique AH par une base de concentration 0,100 mol·L⁻¹. L’équivalence est obtenue pour 12,0 mL de base. La réaction est AH + HO⁻ → A⁻ + H₂O. Calculer la concentration de l’acide.",
        correction: "La réaction est 1:1 : à l’équivalence, cAVA = cBVE.\ncA = 0,100 × 12,0 / 10,0 = 0,120 mol·L⁻¹. Les deux volumes ont été utilisés dans la même unité."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On titre 25,0 mL d’une solution contenant une base B par un acide à 0,0500 mol·L⁻¹. La réaction est 1:1 et l’équivalence est atteinte pour 18,0 mL d’acide. Calculer la concentration de B.",
        correction: "À l’équivalence, n₀(B) = nE(acide), donc cBVB = cAcideVE.\ncB = 0,0500 × 18,0 / 25,0 = 0,0360 mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le titrage d’un acide faible monoprotique par une base forte donne VE = 16,0 mL. Dans le modèle usuel, le pH lu pour V = 8,0 mL vaut 4,7. Estimer le pKa.",
        correction: "8,0 mL = VE / 2 : on est à la demi-équivalence. Dans les hypothèses du modèle, pH ≈ pKa. Donc pKa ≈ 4,7."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Lors d’un titrage, le saut de pH autour de l’équivalence s’étend approximativement de 7,8 à 10,5. Parmi le bleu de bromothymol (6,0 à 7,6) et la phénolphtaléine (8,2 à 10,0), choisir l’indicateur le plus adapté.",
        correction: "La zone de virage de la phénolphtaléine, 8,2 à 10,0, se situe dans le saut indiqué. Elle est donc plus adaptée ici que celle du bleu de bromothymol."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On dose 20,0 mL d’une solution acide diluée. Le calcul du titrage donne une concentration de 0,0250 mol·L⁻¹ pour cette solution. Elle a été obtenue par dilution au dixième d’une solution initiale. Calculer la concentration initiale.",
        correction: "Une dilution au dixième divise la concentration par 10. La concentration initiale vaut donc 10 × 0,0250 = 0,250 mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour une réaction support a A + b B → produits, écrire la relation entre la quantité initiale de A et la quantité de B versée à l’équivalence.",
        correction: "À l’équivalence, les quantités sont dans les proportions des coefficients : n₀(A) / a = nE(B) / b."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un diacide H₂A est titré globalement par HO⁻ selon H₂A + 2 HO⁻ → A²⁻ + 2 H₂O. L’énoncé précise que l’équivalence observée correspond à ce bilan global. On dose 20,0 mL de solution de H₂A par une base à 0,100 mol·L⁻¹. L’équivalence est atteinte pour 16,0 mL. Calculer la concentration de H₂A.",
        correction: "À l’équivalence, nE(HO⁻) = 2n₀(H₂A).\ncBVE = 2cAVA, donc cA = cBVE / (2VA).\ncA = 0,100 × 16,0 / (2 × 20,0) = 0,0400 mol·L⁻¹."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On dose 25,0 mL d’une solution d’acide faible monoprotique AH par une solution de soude à 0,0800 mol·L⁻¹. VE = 20,0 mL. Le pH à V = 10,0 mL vaut 4,9. Déterminer la concentration de AH et estimer le pKa dans le modèle usuel.",
        correction: "La réaction AH + HO⁻ → A⁻ + H₂O est 1:1. À l’équivalence : cAVA = cBVE.\ncA = 0,0800 × 20,0 / 25,0 = 0,0640 mol·L⁻¹.\nComme 10,0 mL = VE / 2, le pH à la demi-équivalence donne pKa ≈ 4,9 dans le modèle usuel."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une solution commerciale d’acide monoprotique AH est diluée dix fois. On prélève 20,0 mL de la solution diluée et on la titre par une solution de soude à 0,100 mol·L⁻¹. L’équivalence est obtenue pour VE = 12,0 mL. Le pH vaut 4,8 à V = 6,0 mL. La réaction de titrage est considérée comme totale et adaptée au dosage. 1. Écrire l’équation support. 2. Calculer la concentration de la solution diluée, puis celle de la solution commerciale. 3. En supposant AH faible et les approximations du modèle usuelles valables, estimer son pKa.",
        correction: "1. AH + HO⁻ → A⁻ + H₂O.\n2. À l’équivalence : cAVA = cBVE. Pour la solution diluée, cA = 0,100 × 12,0 / 20,0 = 0,0600 mol·L⁻¹.\nLa solution commerciale étant dix fois plus concentrée, sa concentration est 0,600 mol·L⁻¹.\n3. V = 6,0 mL = VE / 2. Dans le modèle indiqué pour un acide faible monoprotique, pKa ≈ pH à la demi-équivalence, soit pKa ≈ 4,8."
      }
    ]
  }
]);
