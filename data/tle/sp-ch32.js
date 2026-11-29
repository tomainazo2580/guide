enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch32",
    titre: "Chapitre 32 : Oxydoréduction et dosages redox",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch32-l1",
        titre: "Leçon 1 : Oxydants, réducteurs et couples",
        blocs: [
          {
            type: "introduction",
            titre: "Un transfert d’électrons",
            texte: "Une réaction d’oxydoréduction, ou réaction redox, met en jeu un transfert d’électrons entre un réducteur et un oxydant. Elle intervient notamment dans les piles, la corrosion et certains dosages."
          },
          {
            type: "definition",
            titre: "Oxydant et réducteur",
            texte: "Un oxydant est une espèce capable de capter un ou plusieurs électrons. Un réducteur est une espèce capable de céder un ou plusieurs électrons.\nUne réduction est un gain d’électrons. Une oxydation est une perte d’électrons."
          },
          {
            type: "definition",
            titre: "Couple oxydant-réducteur",
            texte: "Un couple redox est constitué d’un oxydant et de son réducteur conjugué. On le note dans l’ordre oxydant/réducteur et on écrit sa demi-équation dans le sens de la réduction :\nOx + ne⁻ ⇌ Red.\nSelon le couple et le milieu, d’autres espèces, comme H₂O ou H⁺, peuvent intervenir dans la demi-équation."
          },
          {
            type: "tableau",
            titre: "Exemples de couples",
            entetes: ["Couple Ox/Red", "Demi-équation écrite dans le sens de la réduction"],
            lignes: [
              ["Cu²⁺ / Cu", "Cu²⁺ + 2 e⁻ ⇌ Cu"],
              ["Fe³⁺ / Fe²⁺", "Fe³⁺ + e⁻ ⇌ Fe²⁺"],
              ["I₂ / I⁻", "I₂ + 2 e⁻ ⇌ 2 I⁻"]
            ]
          },
          {
            type: "exemple",
            titre: "Reconnaître le rôle de chaque espèce",
            texte: "Dans Cu²⁺ + 2 e⁻ → Cu, l’ion Cu²⁺ capte deux électrons : c’est l’oxydant et il est réduit. Le cuivre métallique Cu est son réducteur conjugué."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre",
            texte: "L’oxydant provoque l’oxydation de son partenaire, mais lui-même est réduit. Le réducteur provoque la réduction de son partenaire, mais lui-même est oxydé."
          }
        ]
      },

      {
        id: "tle-sp-ch32-l2",
        titre: "Leçon 2 : Équilibrer une réaction redox",
        blocs: [
          {
            type: "introduction",
            titre: "Associer deux couples",
            texte: "Une réaction redox associe l’oxydant d’un couple au réducteur d’un autre couple. Les électrons cédés par le réducteur sont captés par l’oxydant : ils ne figurent pas dans l’équation globale."
          },
          {
            type: "schema",
            titre: "Transfert d’électrons",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 175' role='img' aria-label='Le réducteur cède des électrons à l’oxydant'><rect width='650' height='175' fill='white'/><rect x='30' y='55' width='160' height='55' rx='8' fill='#fff0dc' stroke='#a65'/><text x='49' y='88' font-size='18'>Réducteur</text><rect x='460' y='55' width='160' height='55' rx='8' fill='#e0f0ff' stroke='#467'/><text x='495' y='88' font-size='18'>Oxydant</text><path d='M195 82 L455 82' stroke='#333' stroke-width='3'/><path d='M443 74 L457 82 L443 90' fill='none' stroke='#333' stroke-width='3'/><text x='285' y='65' font-size='19'>électrons</text><text x='45' y='145' font-size='15'>est oxydé</text><text x='490' y='145' font-size='15'>est réduit</text></svg>",
            legende: "Le réducteur cède des électrons ; l’oxydant les capte. Ce schéma représente le bilan du transfert."
          },
          {
            type: "methode",
            titre: "Équilibrer une demi-équation en milieu acide",
            texte: "1. Écrire les deux formes du couple de part et d’autre.\n2. Équilibrer les atomes autres que O et H.\n3. Équilibrer O avec H₂O, puis H avec H⁺.\n4. Équilibrer la charge électrique en ajoutant des électrons e⁻.\n5. Vérifier les nombres d’atomes et la charge totale. H⁺ est une écriture conventionnelle pour les demi-équations en milieu aqueux acide."
          },
          {
            type: "exemple",
            titre: "Couple permanganate / manganèse(II)",
            texte: "En milieu acide, le couple MnO₄⁻ / Mn²⁺ possède la demi-équation :\nMnO₄⁻ + 8 H⁺ + 5 e⁻ ⇌ Mn²⁺ + 4 H₂O.\nOn vérifie : un atome Mn, quatre O et huit H de chaque côté. Les charges valent −1 + 8 − 5 = +2 à gauche et +2 à droite."
          },
          {
            type: "methode",
            titre: "Construire l’équation globale",
            texte: "1. Écrire les demi-équations des deux couples.\n2. Orienter l’une dans le sens de l’oxydation du réducteur et l’autre dans le sens de la réduction de l’oxydant.\n3. Multiplier les demi-équations pour que le nombre d’électrons cédés égale le nombre d’électrons captés.\n4. Additionner et simplifier les espèces communes aux deux membres.\n5. Vérifier les atomes et la charge. L’équation équilibrée ne suffit pas, à elle seule, à prouver que la réaction est rapide ou pratiquement totale."
          },
          {
            type: "exemple",
            titre: "Ions fer(II) et permanganate en milieu acide",
            texte: "Réduction : MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O.\nOxydation : Fe²⁺ → Fe³⁺ + e⁻.\nOn multiplie la deuxième équation par 5, puis on additionne :\nMnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺.\nLes cinq électrons ont disparu du bilan global."
          },
          {
            type: "remarque",
            titre: "Le milieu compte",
            texte: "Les espèces formées et les demi-équations peuvent dépendre du milieu. Une équation écrite en milieu acide ne doit pas être transposée automatiquement à un milieu basique."
          }
        ]
      },

      {
        id: "tle-sp-ch32-l3",
        titre: "Leçon 3 : Principe d’un dosage redox",
        blocs: [
          {
            type: "definition",
            titre: "Dosage par titrage redox",
            texte: "Un titrage redox détermine la quantité d’une espèce à partir de sa réaction avec un titrant oxydant ou réducteur de concentration connue. Comme pour les autres titrages, la réaction support doit être suffisamment rapide, pratiquement totale et unique dans les conditions de l’expérience."
          },
          {
            type: "definition",
            titre: "À l’équivalence",
            texte: "À l’équivalence, les quantités de l’espèce titrée initiale et du titrant versé sont dans les proportions de l’équation équilibrée.\nPour a A + b B → produits : n₀(A) / a = nE(B) / b."
          },
          {
            type: "methode",
            titre: "Exploiter un titrage redox",
            texte: "1. Identifier l’espèce titrée et le titrant.\n2. Écrire et équilibrer la réaction support dans le milieu indiqué.\n3. Écrire la relation stœchiométrique à l’équivalence.\n4. Remplacer les quantités en solution par cV, avec des volumes en litres pour obtenir des moles.\n5. Déterminer la concentration cherchée ; si la solution a été diluée, remonter ensuite à la solution initiale."
          },
          {
            type: "exemple",
            titre: "Titrage de Fe²⁺ par MnO₄⁻",
            texte: "En milieu acide, la réaction support est :\nMnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺.\nÀ l’équivalence : n₀(Fe²⁺) = 5 nE(MnO₄⁻).\nPour un prélèvement de volume VA et un titrant de concentration cB : cAVA = 5 cBVE."
          },
          {
            type: "texte",
            titre: "Repérer l’équivalence",
            texte: "La méthode dépend des espèces et du protocole : on peut utiliser un changement de couleur, un indicateur adapté ou une mesure instrumentale.\nDans certains titrages par les ions permanganate, la première coloration persistante due à un léger excès de titrant sert à repérer le point final. Celui-ci est une estimation expérimentale de l’équivalence."
          },
          {
            type: "remarque",
            titre: "Sécurité",
            texte: "Les solutions oxydantes et les solutions acides peuvent présenter des dangers. Les manipulations se font en laboratoire, avec les protections et le protocole prescrits. Ne jamais pipeter à la bouche et ne pas improviser de mélange."
          }
        ]
      },

      {
        id: "tle-sp-ch32-l4",
        titre: "Leçon 4 : Exemple du diiode et du thiosulfate",
        blocs: [
          {
            type: "introduction",
            titre: "Un autre rapport stœchiométrique",
            texte: "Le diiode peut être dosé par une solution de thiosulfate dans des conditions adaptées. Ce titrage permet de s’entraîner à exploiter une réaction dont les coefficients ne sont pas tous égaux à 1."
          },
          {
            type: "texte",
            titre: "Demi-équations et bilan",
            texte: "Réduction du diiode : I₂ + 2 e⁻ → 2 I⁻.\nOxydation du thiosulfate : 2 S₂O₃²⁻ → S₄O₆²⁻ + 2 e⁻.\nAprès addition :\nI₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻.\nLe diiode est l’oxydant ; le thiosulfate est le réducteur."
          },
          {
            type: "definition",
            titre: "Relation à l’équivalence",
            texte: "D’après l’équation, une mole de I₂ réagit avec deux moles de S₂O₃²⁻. À l’équivalence :\nnE(S₂O₃²⁻) = 2 n₀(I₂).\nSi les deux espèces sont en solution : cBVE = 2 cAVA."
          },
          {
            type: "exemple",
            titre: "Calcul d’une concentration de diiode",
            texte: "On dose VA = 10,0 mL d’une solution de I₂ par du thiosulfate de concentration cB = 0,0200 mol·L⁻¹. L’équivalence est obtenue pour VE = 15,0 mL.\ncA = cBVE / (2VA) = 0,0200 × 15,0 / (2 × 10,0) = 0,0150 mol·L⁻¹."
          },
          {
            type: "texte",
            titre: "Repérage colorimétrique",
            texte: "Dans un protocole approprié, l’amidon peut servir d’indicateur du diiode : une coloration bleue apparaît en sa présence. Lors du titrage du diiode par le thiosulfate, la disparition persistante de cette coloration peut repérer le point final. Les conditions d’utilisation de l’indicateur suivent le protocole du laboratoire."
          },
          {
            type: "remarque",
            titre: "Ne pas mémoriser un coefficient isolé",
            texte: "Le facteur 2 vient de l’équation équilibrée du titrage du diiode par le thiosulfate. Dans un autre dosage redox, il faut repartir de sa propre équation : le rapport stœchiométrique peut être différent."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définir un oxydant et un réducteur.",
        correction: "Un oxydant est une espèce capable de capter des électrons. Un réducteur est une espèce capable de céder des électrons."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans la demi-équation Fe³⁺ + e⁻ → Fe²⁺, identifier l’oxydant et préciser s’il est oxydé ou réduit.",
        correction: "Fe³⁺ capte un électron : c’est l’oxydant. Il subit une réduction et devient Fe²⁺."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans le couple Cu²⁺ / Cu, écrire la demi-équation de réduction.",
        correction: "Cu²⁺ + 2 e⁻ ⇌ Cu. L’ion Cu²⁺ est l’oxydant et Cu le réducteur conjugué."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une espèce perd deux électrons. Subit-elle une oxydation ou une réduction ?",
        correction: "La perte d’électrons est une oxydation. L’espèce qui les cède joue le rôle de réducteur."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une burette indique 0,20 mL avant le titrage et 14,80 mL à l’équivalence. Quel volume de titrant a été versé ?",
        correction: "VE = 14,80 − 0,20 = 14,60 mL."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On associe les couples Cu²⁺ / Cu et Zn²⁺ / Zn. Écrire l’équation globale de la réaction entre Cu²⁺ et Zn.",
        correction: "Réduction : Cu²⁺ + 2 e⁻ → Cu.\nOxydation : Zn → Zn²⁺ + 2 e⁻.\nEn additionnant : Cu²⁺ + Zn → Cu + Zn²⁺. Les atomes et la charge totale sont conservés."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Écrire la réaction entre Fe³⁺ et I⁻ à partir des couples Fe³⁺ / Fe²⁺ et I₂ / I⁻. Identifier l’oxydant et le réducteur réactifs.",
        correction: "Réduction : Fe³⁺ + e⁻ → Fe²⁺.\nOxydation : 2 I⁻ → I₂ + 2 e⁻.\nOn multiplie la première demi-équation par 2 :\n2 Fe³⁺ + 2 I⁻ → 2 Fe²⁺ + I₂.\nFe³⁺ est l’oxydant réactif et I⁻ le réducteur réactif."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Vérifier la conservation des atomes et des charges dans : MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O.",
        correction: "Il y a un Mn, quatre O et huit H de chaque côté. À gauche, la charge vaut −1 + 8 − 5 = +2 ; à droite, elle vaut +2. La demi-équation est équilibrée."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un titrage, la réaction support est A + 2 B → produits. Écrire la relation à l’équivalence entre n₀(A) et nE(B).",
        correction: "Une mole de A réagit avec deux moles de B. À l’équivalence : n₀(A) / 1 = nE(B) / 2, soit nE(B) = 2 n₀(A)."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On dose 10,0 mL d’une solution de I₂ par une solution de thiosulfate à 0,0200 mol·L⁻¹. VE = 10,0 mL. La réaction est I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻. Calculer la concentration de I₂.",
        correction: "À l’équivalence : cBVE = 2cAVA.\ncA = 0,0200 × 10,0 / (2 × 10,0) = 0,0100 mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une solution analysée a été obtenue en diluant cinq fois une solution initiale. Le titrage donne pour la solution diluée une concentration de 0,012 mol·L⁻¹. Quelle est la concentration initiale ?",
        correction: "La concentration initiale est cinq fois celle de la solution diluée : cInitiale = 5 × 0,012 = 0,060 mol·L⁻¹."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "En milieu acide, on titre 20,0 mL d’une solution de Fe²⁺ par des ions MnO₄⁻ à 0,0200 mol·L⁻¹. VE = 12,0 mL. La réaction support est MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺. Calculer la concentration de Fe²⁺.",
        correction: "À l’équivalence : n₀(Fe²⁺) = 5nE(MnO₄⁻).\ncFeVA = 5cMnVE, donc cFe = 5 × 0,0200 × 12,0 / 20,0 = 0,0600 mol·L⁻¹."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "En milieu acide, les couples sont MnO₄⁻ / Mn²⁺ et Fe³⁺ / Fe²⁺. Écrire la réaction entre MnO₄⁻ et Fe²⁺ à partir des demi-équations, puis identifier les espèces oxydée et réduite.",
        correction: "Réduction : MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O.\nOxydation, multipliée par 5 : 5 Fe²⁺ → 5 Fe³⁺ + 5 e⁻.\nBilan : MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺.\nFe²⁺ est oxydé en Fe³⁺ ; MnO₄⁻ est réduit en Mn²⁺."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une solution contenant Fe²⁺ est diluée dix fois. On prélève 25,0 mL de la solution diluée et on la titre en milieu acide par une solution de MnO₄⁻ à 0,0100 mol·L⁻¹. Le volume équivalent est 15,0 mL. La réaction support est MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺. 1. Identifier l’oxydant et le réducteur réactifs. 2. Calculer la quantité de MnO₄⁻ versée à l’équivalence. 3. Déterminer la concentration de Fe²⁺ dans la solution diluée puis dans la solution initiale.",
        correction: "1. MnO₄⁻ est l’oxydant réactif et Fe²⁺ le réducteur réactif.\n2. VE = 0,0150 L. Donc nE(MnO₄⁻) = 0,0100 × 0,0150 = 1,50 × 10⁻⁴ mol.\n3. À l’équivalence, n₀(Fe²⁺) = 5nE(MnO₄⁻) = 7,50 × 10⁻⁴ mol dans le prélèvement.\nLe volume prélevé vaut 0,0250 L ; la concentration diluée est donc c = 7,50 × 10⁻⁴ / 0,0250 = 0,0300 mol·L⁻¹.\nLa dilution étant de facteur 10, la concentration initiale vaut 10 × 0,0300 = 0,300 mol·L⁻¹."
      }
    ]
  }
]);
