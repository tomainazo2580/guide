enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch39",
    titre: "Chapitre 39 : Méthodes et entraînements de synthèse",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch39-l1",
        titre: "Leçon 1 : Lire et résoudre un problème",
        blocs: [
          {
            type: "introduction",
            titre: "Une méthode pour les exercices longs",
            texte: "Un exercice de synthèse rassemble plusieurs notions. Avant de calculer, il faut comprendre la situation, choisir un modèle et organiser les données. Une solution lisible permet aussi de vérifier plus facilement les résultats."
          },
          {
            type: "methode",
            titre: "Les étapes essentielles",
            texte: "1. Lire tout l’énoncé et repérer les questions.\n2. Noter les données, leurs unités et les grandeurs cherchées.\n3. Représenter la situation si nécessaire : forces, circuit, réaction ou montage.\n4. Choisir une loi adaptée et vérifier ses hypothèses.\n5. Écrire la relation littérale, puis remplacer par les valeurs converties.\n6. Vérifier l’unité, le signe et l’ordre de grandeur.\n7. Conclure par une phrase répondant à la question."
          },
          {
            type: "schema",
            titre: "Du texte à la conclusion",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 145' role='img' aria-label='Données, modèle, calcul, vérification et conclusion'><rect width='720' height='145' fill='white'/><rect x='10' y='45' width='110' height='48' rx='7' fill='#e5f2ff' stroke='#467'/><text x='25' y='75' font-size='16'>Données</text><path d='M125 69 L150 69' stroke='#333' stroke-width='2'/><path d='M142 63 L152 69 L142 75' fill='none' stroke='#333' stroke-width='2'/><rect x='155' y='45' width='110' height='48' rx='7' fill='#fff0dc' stroke='#a65'/><text x='170' y='75' font-size='16'>Modèle</text><path d='M270 69 L295 69' stroke='#333' stroke-width='2'/><path d='M287 63 L297 69 L287 75' fill='none' stroke='#333' stroke-width='2'/><rect x='300' y='45' width='100' height='48' rx='7' fill='#e9f7e9' stroke='#476'/><text x='317' y='75' font-size='16'>Calcul</text><path d='M405 69 L430 69' stroke='#333' stroke-width='2'/><path d='M422 63 L432 69 L422 75' fill='none' stroke='#333' stroke-width='2'/><rect x='435' y='45' width='120' height='48' rx='7' fill='#f4eaff' stroke='#758'/><text x='445' y='75' font-size='15'>Vérification</text><path d='M560 69 L585 69' stroke='#333' stroke-width='2'/><path d='M577 63 L587 69 L577 75' fill='none' stroke='#333' stroke-width='2'/><text x='590' y='75' font-size='16'>Conclusion</text></svg>",
            legende: "À chaque étape, on peut revenir à la précédente si un résultat ou une hypothèse paraît incohérent."
          },
          {
            type: "tableau",
            titre: "Conversions fréquentes",
            entetes: ["Grandeur", "Conversion"],
            lignes: [
              ["Volume", "1 L = 1 000 mL = 10⁻³ m³"],
              ["Durée", "1 min = 60 s"],
              ["Masse", "1 kg = 1 000 g"],
              ["Vitesse", "1 m·s⁻¹ = 3,6 km·h⁻¹"],
              ["Énergie", "1 kJ = 1 000 J"]
            ]
          },
          {
            type: "exemple",
            titre: "Convertir avant de calculer",
            texte: "Une voiture parcourt 180 m en 12 s à vitesse constante.\nv = d / t = 180 / 12 = 15 m·s⁻¹.\nEn kilomètres par heure : v = 15 × 3,6 = 54 km·h⁻¹."
          },
          {
            type: "remarque",
            titre: "Un résultat cohérent ne prouve pas tout",
            texte: "Une unité correcte et un ordre de grandeur plausible sont nécessaires, mais ne garantissent pas que le modèle ou le calcul soit juste. Il faut aussi vérifier les hypothèses et les étapes."
          }
        ]
      },

      {
        id: "tle-sp-ch39-l2",
        titre: "Leçon 2 : Choisir un modèle en physique",
        blocs: [
          {
            type: "tableau",
            titre: "Quelques relations et leurs conditions",
            entetes: ["Situation", "Relation et précaution"],
            lignes: [
              ["Mouvement rectiligne uniforme", "v = d / Δt : vitesse constante sur le trajet considéré"],
              ["Dynamique", "ΣF = ma pour un point matériel de masse constante dans un référentiel galiléen"],
              ["Énergie cinétique", "Ec = ½mv² ; le théorème de l’énergie cinétique relie sa variation aux travaux des forces"],
              ["Conducteur ohmique", "U = RI avec les conventions adaptées"],
              ["Onde périodique", "v = λf dans un milieu où la vitesse de propagation v est connue"],
              ["Radioactivité", "N(t) = N₀ × (1/2)^(t / T½) pour une population radioactive de demi-vie T½"]
            ]
          },
          {
            type: "methode",
            titre: "En mécanique",
            texte: "1. Définir le système et le référentiel.\n2. Faire le bilan des forces extérieures et choisir les axes.\n3. Préciser le modèle : frottements négligés ou non, champ uniforme, etc.\n4. Appliquer la loi demandée puis projeter si nécessaire.\n5. Vérifier si le résultat respecte le sens du mouvement et les données."
          },
          {
            type: "exemple",
            titre: "Force et accélération",
            texte: "Un objet de masse 2,0 kg est soumis à une résultante horizontale de 6,0 N dans un référentiel galiléen. Sa masse est constante.\nD’après ΣF = ma : a = 6,0 / 2,0 = 3,0 m·s⁻², dans le sens de la résultante."
          },
          {
            type: "methode",
            titre: "En électricité et pour les ondes",
            texte: "Pour un circuit, repérer les dipôles, les conventions de tension et de courant, puis choisir les lois adaptées. Pour une onde, distinguer la vitesse de propagation, la fréquence et la longueur d’onde. Vérifier que les grandeurs utilisées correspondent au même milieu et à la même onde."
          },
          {
            type: "remarque",
            titre: "Modèle et réalité",
            texte: "Une loi simplifiée n’est applicable que dans ses conditions : par exemple, négliger les frottements ou supposer un mouvement uniforme est une hypothèse à justifier ou une donnée de l’énoncé."
          }
        ]
      },

      {
        id: "tle-sp-ch39-l3",
        titre: "Leçon 3 : Choisir un modèle en chimie",
        blocs: [
          {
            type: "introduction",
            titre: "Partir des espèces et de l’équation",
            texte: "En chimie, la formule d’une espèce et l’équation équilibrée indiquent les proportions dans lesquelles les réactifs et les produits interviennent. Les quantités de matière permettent ensuite de relier ces proportions aux mesures."
          },
          {
            type: "tableau",
            titre: "Relations utiles",
            entetes: ["Situation", "Relation"],
            lignes: [
              ["Espèce de masse m et de masse molaire M", "n = m / M"],
              ["Soluté en solution", "n = cV, avec V en litres si c est en mol·L⁻¹"],
              ["Dilution sans perte ni réaction du soluté", "cmVm = cfVf"],
              ["Réaction a A + b B → produits", "À l’équivalence d’un titrage : n₀(A) / a = nE(B) / b"],
              ["Solution aqueuse suffisamment diluée", "pH ≈ −log₁₀([H₃O⁺] / c°), avec c° = 1 mol·L⁻¹"]
            ]
          },
          {
            type: "methode",
            titre: "Exploiter une réaction",
            texte: "1. Écrire une équation équilibrée et vérifier les atomes et la charge.\n2. Calculer les quantités initiales en mol.\n3. Comparer les quantités divisées par les coefficients stœchiométriques pour déterminer le réactif limitant dans le modèle considéré.\n4. Utiliser l’avancement ou la relation à l’équivalence selon la question.\n5. Tenir compte des dilutions et préciser si une transformation est supposée totale ou limitée."
          },
          {
            type: "exemple",
            titre: "Réactif limitant",
            texte: "Pour A + 2 B → C, on introduit 0,30 mol de A et 0,40 mol de B, sans produit initial.\nOn compare n₀(A) / 1 = 0,30 mol et n₀(B) / 2 = 0,20 mol. B est limitant et l’avancement maximal théorique est 0,20 mol. Si la réaction est totale et unique, 0,20 mol de C est formée."
          },
          {
            type: "remarque",
            titre: "Attention aux approximations",
            texte: "Le pH ne se calcule pas toujours directement à partir de la concentration apportée. Il faut connaître le comportement de l’acide ou de la base et vérifier les hypothèses. De même, une équation équilibrée ne prouve pas que la réaction est totale."
          }
        ]
      },

      {
        id: "tle-sp-ch39-l4",
        titre: "Leçon 4 : Rédiger et contrôler sa réponse",
        blocs: [
          {
            type: "methode",
            titre: "Une rédaction complète",
            texte: "Pour chaque question, écrire la loi utilisée et préciser les hypothèses utiles. Présenter la relation littérale avant l’application numérique. Donner le résultat avec son unité, puis une phrase de conclusion. Si une question dépend d’un résultat précédent, indiquer clairement la valeur réutilisée."
          },
          {
            type: "tableau",
            titre: "Contrôles avant de conclure",
            entetes: ["Contrôle", "Question à se poser"],
            lignes: [
              ["Unités", "Ai-je converti les volumes, durées et masses nécessaires ?"],
              ["Signes et directions", "Le sens choisi et les projections sont-ils cohérents ?"],
              ["Équation chimique", "Les atomes et la charge sont-ils conservés ?"],
              ["Proportions", "Ai-je utilisé les coefficients stœchiométriques ?"],
              ["Hypothèses", "La loi est-elle applicable dans les conditions données ?"],
              ["Résultat", "La valeur et sa précision sont-elles plausibles ?"]
            ]
          },
          {
            type: "exemple",
            titre: "Comparer une donnée et un résultat",
            texte: "Un élève trouve une concentration fille supérieure à la concentration mère après une simple dilution. Ce résultat est incohérent : il faut vérifier la relation cmVm = cfVf, les unités et l’identification du volume final."
          },
          {
            type: "texte",
            titre: "Gérer son temps",
            texte: "Commencer par identifier les questions accessibles et les données utiles. Une question non résolue ne doit pas empêcher de traiter les suivantes lorsque l’énoncé fournit une valeur à utiliser. Garder du temps pour contrôler les calculs et les unités."
          },
          {
            type: "remarque",
            titre: "À propos des entraînements",
            texte: "Les exercices suivants sont des situations inventées pour réviser. Ils ne constituent pas des sujets officiels et ne garantissent pas que toutes les notions soient exigées dans une série ou une session donnée."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Convertir 72 km·h⁻¹ en m·s⁻¹ et 250 mL en litres.",
        correction: "Pour une vitesse, on divise par 3,6 : 72 km·h⁻¹ = 20 m·s⁻¹.\nPour le volume, on divise par 1 000 : 250 mL = 0,250 L."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un mobile parcourt 150 m en 10 s à vitesse constante. Calculer sa vitesse en m·s⁻¹.",
        correction: "v = d / Δt = 150 / 10 = 15 m·s⁻¹."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une résistance de 20 Ω est traversée par un courant de 0,30 A. Calculer la tension à ses bornes avec la convention récepteur.",
        correction: "Pour un conducteur ohmique, U = RI = 20 × 0,30 = 6,0 V."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une solution contient 0,020 mol de soluté dans 200 mL de solution. Calculer sa concentration molaire.",
        correction: "V = 0,200 L. Donc c = n / V = 0,020 / 0,200 = 0,10 mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un référentiel galiléen, un objet de masse constante 4,0 kg subit une résultante de forces de 12 N. Calculer la norme de son accélération.",
        correction: "D’après la deuxième loi de Newton, ΣF = ma. Ainsi a = 12 / 4,0 = 3,0 m·s⁻². L’accélération a la direction et le sens de la résultante."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une onde périodique se propage à 340 m·s⁻¹ avec une fréquence de 170 Hz. Calculer sa longueur d’onde.",
        correction: "La relation v = λf donne λ = v / f = 340 / 170 = 2,0 m."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un échantillon contient initialement N₀ noyaux radioactifs. Sa demi-vie est de 8 jours. Quelle fraction de noyaux reste-t-il après 24 jours ?",
        correction: "24 jours correspondent à 24 / 8 = 3 demi-vies. La fraction restante vaut (1/2)³ = 1/8, soit 12,5 % de la population initiale dans le modèle de décroissance."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On veut préparer 100 mL d’une solution fille à 0,020 mol·L⁻¹ à partir d’une solution mère à 0,10 mol·L⁻¹. Calculer le volume de solution mère à prélever.",
        correction: "La relation de dilution donne cmVm = cfVf.\nVm = cfVf / cm = 0,020 × 100 / 0,10 = 20 mL. On prélève 20 mL et on ajuste le volume final à 100 mL."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour la réaction A + 2 B → C, on introduit 0,10 mol de A et 0,30 mol de B, sans produit initial. Déterminer le réactif limitant et la quantité maximale théorique de C.",
        correction: "On compare n₀(A) / 1 = 0,10 mol et n₀(B) / 2 = 0,15 mol. A est limitant. L’avancement maximal théorique vaut 0,10 mol ; le coefficient de C vaut 1, donc nmax(C) = 0,10 mol."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Situation inventée : un objet de 2,0 kg part du repos. Dans un référentiel galiléen, une résultante horizontale constante de 4,0 N agit sur lui pendant 3,0 s. Calculer son accélération, sa vitesse finale et la distance parcourue. Le mouvement est rectiligne.",
        correction: "a = F / m = 4,0 / 2,0 = 2,0 m·s⁻².\nLa vitesse initiale est nulle et l’accélération constante : v = at = 2,0 × 3,0 = 6,0 m·s⁻¹.\nLa distance vaut d = ½at² = 0,5 × 2,0 × 3,0² = 9,0 m."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Situation inventée : un conducteur ohmique de résistance 30 Ω est soumis à une tension constante de 12 V pendant 5,0 min. Calculer l’intensité, la puissance électrique reçue et l’énergie reçue.",
        correction: "I = U / R = 12 / 30 = 0,40 A.\nP = UI = 12 × 0,40 = 4,8 W.\nLa durée vaut 5,0 × 60 = 300 s. L’énergie reçue est E = PΔt = 4,8 × 300 = 1 440 J, soit environ 1,4 kJ."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Situation inventée : on titre 20,0 mL d’une solution d’acide monoprotique AH par une solution de HO⁻ à 0,100 mol·L⁻¹. La réaction support est AH + HO⁻ → A⁻ + H₂O. L’équivalence est obtenue pour 16,0 mL de titrant. Calculer la concentration de AH et la quantité initiale de AH dans le prélèvement.",
        correction: "La réaction est 1:1. À l’équivalence, cAVA = cBVE.\ncA = 0,100 × 16,0 / 20,0 = 0,0800 mol·L⁻¹.\nDans le prélèvement, VA = 0,0200 L : n₀(AH) = cAVA = 0,0800 × 0,0200 = 1,60 × 10⁻³ mol."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Situation inventée : un alcool de formule CH₃–CH(OH)–CH₃ subit une oxydation ménagée dans des conditions adaptées. Nommer et classer l’alcool, puis donner la formule et le nom du produit organique attendu.",
        correction: "La chaîne compte trois carbones et le groupe –OH est sur le carbone 2 : c’est le propan-2-ol. Le carbone portant –OH est lié à deux carbones : l’alcool est secondaire.\nSon oxydation ménagée donne la cétone CH₃–CO–CH₃, appelée propanone."
      },
      {
        niveau: 3,
        points: 6,
        enonce: "Entraînement de synthèse, situation inventée : une solution commerciale d’un acide monoprotique AH est diluée dix fois. On prélève 20,0 mL de la solution diluée et on la titre par une solution de soude à 0,100 mol·L⁻¹. La réaction support AH + HO⁻ → A⁻ + H₂O est supposée rapide, totale et unique. Le volume équivalent est 15,0 mL. Pour cet acide faible, le pH à la demi-équivalence vaut 4,8 et les approximations usuelles sont applicables. 1. Calculer la quantité de HO⁻ versée à l’équivalence. 2. Déterminer la concentration de AH dans la solution diluée puis dans la solution commerciale. 3. Estimer le pKa du couple. 4. Préciser le volume de titrant à la demi-équivalence.",
        correction: "1. VE = 15,0 mL = 0,0150 L. Donc nE(HO⁻) = cBVE = 0,100 × 0,0150 = 1,50 × 10⁻³ mol.\n2. L’équation est 1:1 : n₀(AH) = nE(HO⁻) = 1,50 × 10⁻³ mol dans le prélèvement. Son volume vaut 0,0200 L ; la concentration diluée est cA = 1,50 × 10⁻³ / 0,0200 = 0,0750 mol·L⁻¹. La solution commerciale est dix fois plus concentrée : cCommerciale = 0,750 mol·L⁻¹.\n3. Pour ce titrage d’acide faible et sous les hypothèses données, pKa ≈ pH à la demi-équivalence, donc pKa ≈ 4,8.\n4. V = VE / 2 = 15,0 / 2 = 7,50 mL."
      }
    ]
  }
]);
