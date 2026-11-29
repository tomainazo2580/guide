enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch24",
    titre: "Chapitre 24 : Radioactivité et décroissance radioactive",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch24-l1",
        titre: "Leçon 1 : Noyaux et radioactivité",
        blocs: [
          {
            type: "introduction",
            titre: "Des noyaux instables",
            texte: "Certains noyaux atomiques sont instables : ils peuvent se transformer spontanément en d’autres noyaux en émettant des particules ou un rayonnement. Ce phénomène est appelé radioactivité. Il est naturel pour certains noyaux et peut aussi concerner des noyaux produits artificiellement."
          },
          {
            type: "definition",
            titre: "Notation d’un noyau",
            texte: "Un noyau est noté ᴬZX : X est le symbole de l’élément, Z son nombre de protons et A son nombre de nucléons. Le nombre de neutrons est N = A − Z. Des isotopes d’un même élément ont le même Z, mais des nombres de neutrons différents."
          },
          {
            type: "exemple",
            titre: "Composition d’un noyau",
            texte: "Pour le carbone 14, ¹⁴₆C, on a Z = 6 protons et A = 14 nucléons. Le nombre de neutrons est 14 − 6 = 8."
          },
          {
            type: "definition",
            titre: "Caractère aléatoire",
            texte: "La désintégration d’un noyau individuel est aléatoire : on ne peut pas prévoir l’instant exact où il se désintégrera. En revanche, pour un grand nombre de noyaux identiques, leur évolution statistique peut être décrite par une loi de décroissance."
          },
          {
            type: "remarque",
            titre: "Transformation nucléaire",
            texte: "Une désintégration modifie le noyau. Ce n’est pas une réaction chimique : les réactions chimiques ordinaires concernent essentiellement les électrons et ne changent pas la nature des noyaux."
          },
          {
            type: "texte",
            titre: "Rayonnements ionisants",
            texte: "Les rayonnements issus de transformations nucléaires peuvent ioniser la matière et endommager les tissus vivants. Leur étude et leur utilisation exigent des règles de radioprotection adaptées, qui seront approfondies au chapitre suivant."
          }
        ]
      },

      {
        id: "tle-sp-ch24-l2",
        titre: "Leçon 2 : Types de désintégrations",
        blocs: [
          {
            type: "definition",
            titre: "Radioactivité alpha",
            texte: "Lors d’une désintégration alpha, le noyau émet un noyau d’hélium ⁴₂He. Le nombre de nucléons diminue de 4 et le nombre de protons diminue de 2 : ᴬZX → ᴬ⁻⁴Z⁻²Y + ⁴₂He."
          },
          {
            type: "definition",
            titre: "Radioactivité bêta moins",
            texte: "Lors d’une désintégration β⁻, un neutron du noyau se transforme en proton. Le noyau émet un électron et un antineutrino électronique : ᴬZX → ᴬZ⁺¹Y + ⁰₋₁e + antineutrino. Le nombre A reste inchangé et Z augmente de 1."
          },
          {
            type: "definition",
            titre: "Radioactivité bêta plus",
            texte: "Lors d’une désintégration β⁺, un proton du noyau se transforme en neutron. Le noyau émet un positon et un neutrino électronique : ᴬZX → ᴬZ⁻¹Y + ⁰₊₁e + neutrino. Le nombre A reste inchangé et Z diminue de 1. Cette transformation n’est possible que si les conditions énergétiques sont satisfaites."
          },
          {
            type: "definition",
            titre: "Rayonnement gamma",
            texte: "Un noyau excité peut perdre une partie de son énergie en émettant un photon gamma : X* → X + γ. Dans cette désexcitation, A et Z ne changent pas. L’émission gamma peut suivre une autre transformation nucléaire."
          },
          {
            type: "schema",
            titre: "Évolution de A et Z",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 210'><rect x='30' y='35' width='90' height='110' fill='#fee2e2' stroke='#dc2626'/><rect x='135' y='35' width='90' height='110' fill='#dbeafe' stroke='#2563eb'/><rect x='240' y='35' width='90' height='110' fill='#dcfce7' stroke='#16a34a'/><rect x='345' y='35' width='90' height='110' fill='#fef3c7' stroke='#d97706'/><text x='62' y='65' font-size='20'>α</text><text x='40' y='100' font-size='15'>A − 4</text><text x='40' y='125' font-size='15'>Z − 2</text><text x='162' y='65' font-size='20'>β−</text><text x='145' y='100' font-size='15'>A constant</text><text x='145' y='125' font-size='15'>Z + 1</text><text x='267' y='65' font-size='20'>β+</text><text x='250' y='100' font-size='15'>A constant</text><text x='250' y='125' font-size='15'>Z − 1</text><text x='378' y='65' font-size='20'>γ</text><text x='355' y='100' font-size='15'>A constant</text><text x='355' y='125' font-size='15'>Z constant</text><text x='90' y='185' font-size='15'>Modifications du noyau émetteur</text></svg>",
            legende: "Ces règles permettent de retrouver les nombres A et Z du noyau produit. Elles ne suffisent pas à elles seules pour établir si une transformation est énergétiquement possible."
          },
          {
            type: "methode",
            titre: "Compléter une équation nucléaire",
            texte: "1. Identifier le type de désintégration.\n2. Conserver le nombre total de nucléons A et la charge électrique, représentée par la somme des Z.\n3. Déterminer A et Z du noyau fils.\n4. Utiliser Z pour identifier l’élément dans le tableau périodique.\n5. Vérifier les particules émises et les sommes de part et d’autre."
          },
          {
            type: "exemple",
            titre: "Désintégration alpha",
            texte: "L’uranium 238 peut se désintégrer selon ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. Vérification : 238 = 234 + 4 et 92 = 90 + 2."
          }
        ]
      },

      {
        id: "tle-sp-ch24-l3",
        titre: "Leçon 3 : Loi de décroissance",
        blocs: [
          {
            type: "definition",
            titre: "Nombre de noyaux restants",
            texte: "Pour une population initiale N₀ de noyaux radioactifs identiques, la loi de décroissance est N(t) = N₀e^(−λt). N(t) représente le nombre attendu de noyaux non désintégrés à la date t dans le modèle statistique. La constante radioactive λ est positive et s’exprime en unité inverse du temps choisi, par exemple s⁻¹."
          },
          {
            type: "definition",
            titre: "Demi-vie",
            texte: "La demi-vie t½ est la durée au bout de laquelle le nombre attendu de noyaux non désintégrés est divisé par deux. Elle vérifie t½ = ln 2/λ. Après n demi-vies, N = N₀/2ⁿ."
          },
          {
            type: "schema",
            titre: "Décroissance radioactive",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='55' y1='180' x2='425' y2='180' stroke='#374151' stroke-width='2'/><path d='M 433 180 L 421 174 L 421 186 Z' fill='#374151'/><line x1='70' y1='195' x2='70' y2='20' stroke='#374151' stroke-width='2'/><path d='M 70 12 L 64 24 L 76 24 Z' fill='#374151'/><path d='M 70 40 C 110 70 135 104 170 110 C 220 140 280 165 410 178' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='170' y1='110' x2='170' y2='180' stroke='#9ca3af' stroke-dasharray='5 4'/><line x1='70' y1='110' x2='170' y2='110' stroke='#9ca3af' stroke-dasharray='5 4'/><text x='20' y='45' font-size='15'>N₀</text><text x='12' y='115' font-size='15'>N₀/2</text><text x='155' y='200' font-size='15'>t½</text><text x='435' y='185' font-size='16'>t</text><text x='78' y='20' font-size='16'>N</text></svg>",
            legende: "La courbe représente le nombre attendu de noyaux non désintégrés. Après une demi-vie, il vaut N₀/2."
          },
          {
            type: "exemple",
            titre: "Trois demi-vies",
            texte: "Un échantillon contient initialement N₀ noyaux radioactifs. Après trois demi-vies, il reste en moyenne N₀/2³ = N₀/8, soit 12,5 % du nombre initial."
          },
          {
            type: "methode",
            titre: "Utiliser la demi-vie",
            texte: "1. Exprimer la durée et la demi-vie dans la même unité.\n2. Calculer n = t/t½.\n3. Utiliser N(t) = N₀ × (1/2)^(t/t½).\n4. Pour un nombre entier de demi-vies, diviser successivement par 2.\n5. Vérifier que le nombre restant diminue."
          },
          {
            type: "remarque",
            titre: "Nombre restant et nombre désintégré",
            texte: "N(t) compte les noyaux initiaux encore présents, pas ceux qui se sont désintégrés. Si aucun noyau de ce type n’est ajouté ou retiré par ailleurs, le nombre attendu de noyaux initiaux désintégrés est N₀ − N(t)."
          }
        ]
      },

      {
        id: "tle-sp-ch24-l4",
        titre: "Leçon 4 : Activité et applications",
        blocs: [
          {
            type: "definition",
            titre: "Activité radioactive",
            texte: "L’activité d’un échantillon est le nombre moyen de désintégrations par unité de temps. Dans le modèle de décroissance, Aactivité = −dN/dt = λN. Son unité SI est le becquerel (Bq) : 1 Bq correspond à une désintégration par seconde en moyenne."
          },
          {
            type: "texte",
            titre: "Évolution de l’activité",
            texte: "Pour un échantillon contenant un seul type de noyaux radioactifs et sans apport supplémentaire, Aactivité(t) = Aactivité(0)e^(−λt). Son activité est donc divisée par deux après une demi-vie, comme le nombre de noyaux restants."
          },
          {
            type: "remarque",
            titre: "Activité et danger",
            texte: "L’activité seule ne suffit pas à déterminer le danger : il faut aussi considérer la nature et l’énergie des rayonnements, la durée d’exposition, la distance, les protections et une éventuelle contamination. Becquerel et sievert ne mesurent pas la même grandeur."
          },
          {
            type: "texte",
            titre: "Datation au carbone 14",
            texte: "Après la mort d’un organisme, les échanges de carbone avec le milieu cessent dans le modèle simplifié. La proportion de carbone 14 diminue alors par désintégration. Une mesure peut aider à estimer l’âge de matières organiques, sous réserve d’étalonnages et d’hypothèses adaptés."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice de décroissance",
            texte: "1. Identifier la demi-vie ou la constante λ et choisir des unités de temps cohérentes.\n2. Calculer λ = ln 2/t½ si nécessaire.\n3. Utiliser N(t) = N₀e^(−λt) ou N(t) = N₀ × (1/2)^(t/t½).\n4. Pour l’activité, utiliser Aactivité = λN avec λ en s⁻¹ si l’activité est demandée en Bq.\n5. Vérifier si la question porte sur les noyaux restants, les noyaux désintégrés ou l’activité."
          },
          {
            type: "exemple",
            titre: "Calcul d’activité",
            texte: "Si λ = 2,0 × 10⁻⁵ s⁻¹ et si l’échantillon contient N = 3,0 × 10⁶ noyaux radioactifs, son activité est Aactivité = λN = 60 Bq."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Ne pas rechercher ni manipuler de source radioactive. Les exemples numériques servent uniquement aux calculs. Les sources réelles doivent être utilisées par des personnes autorisées, avec des procédures et des protections adaptées."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Le noyau ¹⁴₆C contient combien de protons et de neutrons ?",
        correction: "Z = 6 : il contient 6 protons. Le nombre de neutrons est A − Z = 14 − 6 = 8."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Deux noyaux isotopes ont-ils le même nombre de protons ou le même nombre de neutrons ?",
        correction: "Ils ont le même nombre de protons Z, mais des nombres de neutrons différents."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que devient le nombre de nucléons A lors d’une désintégration alpha ?",
        correction: "Le noyau émet ⁴₂He : son nombre de nucléons diminue de 4."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que devient Z lors d’une désintégration β⁻ ?",
        correction: "Un neutron se transforme en proton : Z augmente de 1. Le nombre de nucléons A reste inchangé."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Après une demi-vie, quelle fraction du nombre initial de noyaux radioactifs reste en moyenne ?",
        correction: "Il reste en moyenne la moitié du nombre initial : N = N₀/2."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle est l’unité SI de l’activité radioactive ?",
        correction: "C’est le becquerel, symbole Bq. Une activité de 1 Bq correspond en moyenne à une désintégration par seconde."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Compléter la désintégration alpha : ²³⁸₉₂U → ... + ⁴₂He. Le noyau fils est un isotope du thorium, symbole Th.",
        correction: "La conservation de A donne A fils = 238 − 4 = 234 ; celle de Z donne Z fils = 92 − 2 = 90. Donc ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le carbone 14 se désintègre par β⁻. Le noyau fils est un isotope de l’azote N. Compléter : ¹⁴₆C → ... + ⁰₋₁e + antineutrino.",
        correction: "En β⁻, A reste égal à 14 et Z augmente de 1 : Z fils = 7. Donc ¹⁴₆C → ¹⁴₇N + ⁰₋₁e + antineutrino électronique. Vérification des charges : 6 = 7 − 1."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un échantillon contient initialement 800 millions de noyaux radioactifs. Combien en reste-t-il en moyenne après trois demi-vies ?",
        correction: "Après trois demi-vies, N = N₀/2³ = 800/8 = 100 millions de noyaux en moyenne."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une substance a une demi-vie de 5,0 jours. Quelle fraction de ses noyaux initiaux reste-t-il en moyenne après 10 jours ?",
        correction: "10 jours correspondent à deux demi-vies. La fraction restante est (1/2)² = 1/4, soit 25 %."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une activité initiale vaut 1 200 Bq. Quelle est son activité après deux demi-vies si l’échantillon contient un seul type de noyaux radioactifs et ne reçoit aucun apport ?",
        correction: "L’activité est divisée par 2 à chaque demi-vie : A = 1 200/4 = 300 Bq."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un échantillon contient 5,0 × 10⁶ noyaux radioactifs et sa constante radioactive vaut 4,0 × 10⁻⁵ s⁻¹. Calculer son activité.",
        correction: "Aactivité = λN = 4,0 × 10⁻⁵ × 5,0 × 10⁶ = 200 Bq."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une substance a une demi-vie de 8,0 jours. Un échantillon contient initialement 1,6 × 10⁹ noyaux radioactifs. Déterminer le nombre moyen de noyaux restants et le nombre moyen de noyaux désintégrés après 24 jours.",
        correction: "La durée correspond à n = 24/8,0 = 3 demi-vies. Il reste N = N₀/2³ = 1,6 × 10⁹/8 = 2,0 × 10⁸ noyaux en moyenne.\nLe nombre moyen de noyaux initiaux désintégrés est N₀ − N = 1,6 × 10⁹ − 2,0 × 10⁸ = 1,4 × 10⁹."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un échantillon contient initialement 8,0 × 10⁸ noyaux d’un radionucléide de demi-vie 10 jours. On suppose qu’aucun noyau de ce type n’est ajouté et que ses descendants ne contribuent pas à l’activité mesurée. Calculer la constante radioactive en s⁻¹, le nombre moyen de noyaux restants après 30 jours et l’activité à cet instant. Prendre ln 2 = 0,693 et 1 jour = 86 400 s.",
        correction: "La demi-vie vaut t½ = 10 × 86 400 = 864 000 s. Donc λ = ln 2/t½ = 0,693/864 000 ≈ 8,02 × 10⁻⁷ s⁻¹.\nAprès 30 jours, trois demi-vies se sont écoulées. Il reste en moyenne N = N₀/2³ = 8,0 × 10⁸/8 = 1,0 × 10⁸ noyaux.\nL’activité à cet instant est Aactivité = λN ≈ 8,02 × 10⁻⁷ × 1,0 × 10⁸ ≈ 80 Bq."
      }
    ]
  }
]);
