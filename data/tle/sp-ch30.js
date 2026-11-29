enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch30",
    titre: "Chapitre 30 : Solutions tampons",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch30-l1",
        titre: "Leçon 1 : Reconnaître une solution tampon",
        blocs: [
          {
            type: "introduction",
            titre: "Un pH qui varie peu",
            texte: "Dans de nombreuses situations chimiques ou biologiques, il est utile de maintenir le pH proche d’une valeur donnée. Une solution tampon limite les variations de pH, mais elle ne peut pas les empêcher sans limite."
          },
          {
            type: "definition",
            titre: "Définition",
            texte: "Une solution tampon est une solution dont le pH varie relativement peu lors de l’ajout modéré d’un acide ou d’une base, et lors d’une dilution modérée. Son efficacité dépend de sa composition et des quantités ajoutées."
          },
          {
            type: "texte",
            titre: "Composition habituelle",
            texte: "Une solution tampon contient généralement en proportions appréciables les deux formes d’un même couple acide faible / base conjuguée : AH et A⁻.\nLa forme basique A⁻ peut consommer une partie de l’acide ajouté ; la forme acide AH peut consommer une partie de la base ajoutée."
          },
          {
            type: "exemple",
            titre: "Un couple courant",
            texte: "Le couple acide éthanoïque / ion éthanoate s’écrit CH₃COOH / CH₃COO⁻. Une solution contenant ces deux espèces en proportions appréciables peut jouer le rôle de tampon autour du pKa de ce couple."
          },
          {
            type: "remarque",
            titre: "Limites du tampon",
            texte: "Si l’on ajoute une quantité trop importante d’acide ou de base, l’une des deux formes peut être presque épuisée. Le pH peut alors varier fortement. Un tampon ne conserve donc pas exactement le même pH en toutes circonstances."
          },
          {
            type: "schema",
            titre: "Deux formes pour limiter les variations",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 190' role='img' aria-label='La base conjuguée réagit avec l’acide ajouté et l’acide réagit avec la base ajoutée'><rect width='650' height='190' fill='white'/><rect x='190' y='55' width='270' height='80' rx='12' fill='#e7f4ff' stroke='#367' stroke-width='2'/><text x='235' y='90' font-size='20'>Tampon : AH / A⁻</text><text x='215' y='115' font-size='15'>deux formes présentes</text><text x='15' y='38' font-size='16'>Ajout d’acide</text><path d='M105 48 L205 68' stroke='#a43' stroke-width='2'/><path d='M195 61 L207 68 L195 73' fill='none' stroke='#a43' stroke-width='2'/><text x='15' y='165' font-size='16'>A⁻ consomme H₃O⁺</text><text x='505' y='38' font-size='16'>Ajout de base</text><path d='M545 48 L445 68' stroke='#357' stroke-width='2'/><path d='M455 61 L443 68 L455 73' fill='none' stroke='#357' stroke-width='2'/><text x='475' y='165' font-size='16'>AH consomme HO⁻</text></svg>",
            legende: "L’une ou l’autre forme du couple réagit avec l’espèce ajoutée. La résistance du pH reste limitée."
          }
        ]
      },

      {
        id: "tle-sp-ch30-l2",
        titre: "Leçon 2 : Calculer le pH d’un tampon",
        blocs: [
          {
            type: "definition",
            titre: "Relation de Henderson-Hasselbalch",
            texte: "Pour un couple AH / A⁻ à l’équilibre, dans l’approximation des solutions suffisamment diluées :\npH ≈ pKa + log₁₀([A⁻] / [AH]).\nLes deux concentrations doivent être exprimées dans la même unité. Les deux formes doivent être présentes ; le pKa correspond à la température considérée."
          },
          {
            type: "methode",
            titre: "Utiliser la relation",
            texte: "1. Identifier l’acide AH et sa base conjuguée A⁻.\n2. Relever le pKa du couple à la température de l’étude.\n3. Calculer le rapport [A⁻] / [AH].\n4. Calculer son logarithme décimal, puis ajouter le résultat au pKa.\nSi les deux espèces sont dans le même volume de solution, le rapport de leurs concentrations est égal au rapport de leurs quantités de matière à l’équilibre."
          },
          {
            type: "exemple",
            titre: "Proportions égales",
            texte: "Si [A⁻] = [AH], alors [A⁻] / [AH] = 1 et log₁₀(1) = 0.\nAinsi pH ≈ pKa. Pour un couple de pKa = 4,8, le pH est proche de 4,8."
          },
          {
            type: "exemple",
            titre: "Base conjuguée plus abondante",
            texte: "Pour un couple de pKa = 4,8, si [A⁻] / [AH] = 10 :\npH ≈ 4,8 + log₁₀(10) = 5,8."
          },
          {
            type: "tableau",
            titre: "Rapports utiles",
            entetes: ["Rapport [A⁻] / [AH]", "pH approché"],
            lignes: [
              ["0,1", "pKa − 1"],
              ["1", "pKa"],
              ["10", "pKa + 1"]
            ]
          },
          {
            type: "remarque",
            titre: "Zone utile et capacité",
            texte: "On utilise souvent un tampon lorsque son pH est approximativement compris entre pKa − 1 et pKa + 1 : les deux formes restent alors en proportions appréciables. C’est un repère pratique, pas une frontière absolue.\nÀ rapport identique, un tampon plus concentré dispose généralement d’une plus grande capacité à résister à l’ajout d’acide ou de base. Une dilution modérée peut laisser le pH presque inchangé tout en réduisant cette capacité."
          }
        ]
      },

      {
        id: "tle-sp-ch30-l3",
        titre: "Leçon 3 : Préparer une solution tampon",
        blocs: [
          {
            type: "introduction",
            titre: "Choisir un couple adapté",
            texte: "Pour obtenir un pH donné, on choisit généralement un couple dont le pKa est proche du pH souhaité. Il faut ensuite déterminer les proportions de ses deux formes et choisir une concentration totale adaptée à l’usage."
          },
          {
            type: "methode",
            titre: "Déterminer les proportions",
            texte: "À partir de pH ≈ pKa + log₁₀([A⁻] / [AH]) :\n[A⁻] / [AH] ≈ 10^(pH − pKa).\nSi l’énoncé donne la concentration totale C = [AH] + [A⁻], poser r = [A⁻] / [AH], puis calculer :\n[AH] = C / (1 + r) et [A⁻] = rC / (1 + r).\nCes valeurs représentent les concentrations à l’équilibre dans le modèle utilisé."
          },
          {
            type: "exemple",
            titre: "Un tampon au pH voisin du pKa",
            texte: "On souhaite un tampon tel que pH = pKa et C = [AH] + [A⁻] = 0,20 mol·L⁻¹.\nLe rapport r = 10⁰ = 1. Donc [AH] = 0,20 / 2 = 0,10 mol·L⁻¹ et [A⁻] = 0,10 mol·L⁻¹."
          },
          {
            type: "texte",
            titre: "Deux principes de préparation",
            texte: "On peut réunir en proportions adaptées un acide faible et un composé soluble apportant sa base conjuguée. On peut aussi transformer partiellement un acide faible en sa base conjuguée par ajout contrôlé d’une base forte.\nAprès les calculs de quantité, la préparation précise utilise un matériel adapté et une mesure de pH. Elle se fait dans le respect des consignes du laboratoire."
          },
          {
            type: "remarque",
            titre: "Quantités introduites et équilibre",
            texte: "Les quantités initialement introduites ne sont pas toujours exactement égales aux quantités présentes à l’équilibre. Dans certains exercices, on les assimile : cette approximation doit être indiquée et vérifiée si nécessaire."
          },
          {
            type: "schema",
            titre: "Choisir et préparer un tampon",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 160' role='img' aria-label='Choisir un couple puis calculer les proportions et contrôler le pH'><rect width='720' height='160' fill='white'/><rect x='15' y='45' width='175' height='65' rx='8' fill='#e7f4ff' stroke='#367'/><text x='32' y='70' font-size='15'>Choisir un couple</text><text x='32' y='92' font-size='15'>pKa proche du pH</text><path d='M195 78 L235 78' stroke='#333' stroke-width='2'/><path d='M225 72 L237 78 L225 84' fill='none' stroke='#333' stroke-width='2'/><rect x='240' y='45' width='200' height='65' rx='8' fill='#fff3dc' stroke='#967'/><text x='255' y='70' font-size='15'>Calculer le rapport</text><text x='255' y='92' font-size='15'>[A⁻] / [AH]</text><path d='M445 78 L485 78' stroke='#333' stroke-width='2'/><path d='M475 72 L487 78 L475 84' fill='none' stroke='#333' stroke-width='2'/><rect x='490' y='45' width='215' height='65' rx='8' fill='#e8f8e8' stroke='#476'/><text x='505' y='70' font-size='15'>Préparer et contrôler</text><text x='505' y='92' font-size='15'>le pH au laboratoire</text></svg>",
            legende: "Le calcul donne une composition cible ; la réalisation et le contrôle suivent les consignes expérimentales."
          }
        ]
      },

      {
        id: "tle-sp-ch30-l4",
        titre: "Leçon 4 : Réaction d’un tampon à un ajout",
        blocs: [
          {
            type: "texte",
            titre: "Ajout modéré d’acide",
            texte: "Lors d’un ajout d’ions oxonium à un tampon AH / A⁻, la base conjuguée peut réagir :\nA⁻ + H₃O⁺ → AH + H₂O.\nDans les exercices de cette leçon, on suppose cette réaction pratiquement totale et l’ajout assez faible pour que les deux formes restent présentes."
          },
          {
            type: "texte",
            titre: "Ajout modéré de base",
            texte: "Lors d’un ajout d’ions hydroxyde, l’acide faible peut réagir :\nAH + HO⁻ → A⁻ + H₂O.\nDans le modèle de calcul utilisé ici, la réaction est supposée pratiquement totale et les deux formes restent présentes après l’ajout."
          },
          {
            type: "methode",
            titre: "Méthode en deux étapes",
            texte: "1. Faire d’abord le bilan de la réaction de l’acide ou de la base ajoutée avec le tampon. Utiliser les quantités en mol et les coefficients de l’équation.\n2. Vérifier que les quantités restantes de AH et de A⁻ sont positives.\n3. Si l’énoncé autorise l’approximation, assimiler ces quantités après réaction aux quantités à l’équilibre, puis calculer pH ≈ pKa + log₁₀(n(A⁻) / n(AH)). Les deux espèces étant dans le même volume final, celui-ci se simplifie dans le rapport.\n4. Comparer le nouveau pH au pH initial et discuter les limites du modèle."
          },
          {
            type: "exemple",
            titre: "Ajout d’une petite quantité de base",
            texte: "Un tampon contient initialement 0,010 mol de AH et 0,010 mol de A⁻. On ajoute 0,001 mol de HO⁻. La réaction AH + HO⁻ → A⁻ + H₂O est supposée totale.\nAprès réaction : n(AH) = 0,009 mol et n(A⁻) = 0,011 mol.\nSi ces quantités approchent les quantités à l’équilibre : pH ≈ pKa + log₁₀(0,011 / 0,009) ≈ pKa + 0,09. Le pH a augmenté légèrement."
          },
          {
            type: "remarque",
            titre: "Dilution",
            texte: "Dans le modèle idéal, si les concentrations des deux formes sont divisées par le même facteur, leur rapport ne change pas et la relation prévoit le même pH. En pratique, l’équilibre, les activités et la contribution de l’eau peuvent conduire à une variation, surtout si la dilution est importante."
          },
          {
            type: "remarque",
            titre: "Précaution de calcul",
            texte: "Si l’ajout consomme totalement ou presque totalement l’une des deux formes, le modèle simple du tampon n’est plus adapté. Il faut étudier les espèces restantes et les équilibres pertinents, au lieu d’appliquer la relation avec une quantité nulle ou négative."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’est-ce qu’une solution tampon ?",
        correction: "C’est une solution dont le pH varie relativement peu lors de l’ajout modéré d’un acide ou d’une base et lors d’une dilution modérée. Cette résistance a des limites."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pour le couple AH / A⁻, quelle forme réagit avec un ajout d’ions H₃O⁺ ? Quelle forme réagit avec un ajout d’ions HO⁻ ?",
        correction: "La base A⁻ réagit avec H₃O⁺ : A⁻ + H₃O⁺ → AH + H₂O.\nL’acide AH réagit avec HO⁻ : AH + HO⁻ → A⁻ + H₂O."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un tampon contient les deux formes d’un couple de pKa = 4,8 en concentrations égales. Estimer son pH.",
        correction: "Le rapport [A⁻] / [AH] vaut 1. Donc pH ≈ pKa + log₁₀(1) = 4,8."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pourquoi un tampon ne peut-il pas maintenir son pH si l’on ajoute une quantité très importante de base ?",
        correction: "La base ajoutée consomme progressivement la forme acide du tampon. Si celle-ci est presque épuisée, la solution ne peut plus neutraliser efficacement un nouvel ajout : le pH peut alors varier fortement."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pour préparer un tampon de pH voisin de 7, quel couple choisir en priorité parmi deux couples de pKa 4,8 et 7,1 ?",
        correction: "On choisit en priorité le couple de pKa 7,1, car son pKa est le plus proche du pH souhaité. Il faut aussi tenir compte des autres contraintes de la préparation."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un tampon a pKa = 5,0 et [A⁻] / [AH] = 10. Estimer son pH.",
        correction: "pH ≈ pKa + log₁₀([A⁻] / [AH]) = 5,0 + log₁₀(10) = 6,0."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un tampon a pKa = 6,0 et pH = 5,0. Estimer le rapport [A⁻] / [AH].",
        correction: "log₁₀([A⁻] / [AH]) ≈ pH − pKa = −1,0.\nDonc [A⁻] / [AH] ≈ 10⁻¹ = 0,10."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un tampon, [AH] = 0,040 mol·L⁻¹ et [A⁻] = 0,040 mol·L⁻¹. On effectue une dilution modérée par 4. Dans le modèle idéal, calculer les nouvelles concentrations et expliquer l’effet prévu sur le pH.",
        correction: "Les deux concentrations sont divisées par 4 : [AH] ≈ 0,010 mol·L⁻¹ et [A⁻] ≈ 0,010 mol·L⁻¹.\nLeur rapport reste égal à 1 : le modèle prévoit un pH presque inchangé, proche du pKa. La capacité du tampon à résister aux ajouts diminue."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On souhaite un tampon tel que pH = pKa et que [AH] + [A⁻] = 0,10 mol·L⁻¹. Estimer les deux concentrations à l’équilibre.",
        correction: "Si pH = pKa, le rapport [A⁻] / [AH] vaut 1. Les concentrations sont donc égales et leur somme vaut 0,10 mol·L⁻¹.\nAinsi [AH] = [A⁻] ≈ 0,050 mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un tampon contient initialement 0,020 mol de AH et 0,020 mol de A⁻. On ajoute 0,002 mol de H₃O⁺. En supposant la réaction totale, calculer les quantités de AH et A⁻ après réaction.",
        correction: "La réaction est A⁻ + H₃O⁺ → AH + H₂O. Chaque mole de H₃O⁺ consomme une mole de A⁻ et forme une mole de AH.\nn(A⁻) = 0,020 − 0,002 = 0,018 mol.\nn(AH) = 0,020 + 0,002 = 0,022 mol."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un tampon contient initialement 0,015 mol de AH et 0,010 mol de A⁻. On ajoute 0,003 mol de HO⁻. En supposant la réaction totale, calculer les quantités de AH et A⁻ après réaction.",
        correction: "La réaction est AH + HO⁻ → A⁻ + H₂O.\nn(AH) = 0,015 − 0,003 = 0,012 mol.\nn(A⁻) = 0,010 + 0,003 = 0,013 mol."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un tampon contient initialement 0,010 mol de AH et 0,010 mol de A⁻ ; son pKa vaut 4,8. On ajoute 0,001 mol de H₃O⁺. La réaction avec A⁻ est supposée totale et les quantités après réaction sont assimilées aux quantités à l’équilibre. Calculer le pH final. On donne log₁₀(0,009 / 0,011) ≈ −0,09.",
        correction: "A⁻ + H₃O⁺ → AH + H₂O.\nAprès réaction : n(A⁻) = 0,010 − 0,001 = 0,009 mol et n(AH) = 0,010 + 0,001 = 0,011 mol.\npH ≈ 4,8 + log₁₀(0,009 / 0,011) ≈ 4,8 − 0,09 = 4,71.\nLe pH initial était proche de 4,8 : il a légèrement diminué."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Pour un tampon AH / A⁻, on souhaite pH = pKa + 1 et [AH] + [A⁻] = 0,11 mol·L⁻¹. Calculer les concentrations des deux formes.",
        correction: "pH − pKa = 1, donc [A⁻] / [AH] ≈ 10. Posons [AH] = a et [A⁻] = 10a.\nLa somme vaut 11a = 0,11 mol·L⁻¹, d’où a = 0,010 mol·L⁻¹.\nAinsi [AH] ≈ 0,010 mol·L⁻¹ et [A⁻] ≈ 0,10 mol·L⁻¹."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un tampon AH / A⁻ de pKa = 6,0 contient initialement 0,020 mol de chaque forme. On lui ajoute 0,004 mol de HO⁻. La réaction est supposée totale ; après réaction, les quantités obtenues sont assimilées à celles à l’équilibre. 1. Estimer le pH initial. 2. Écrire la réaction avec HO⁻ et calculer les quantités finales de AH et A⁻. 3. Estimer le pH final et commenter. On donne log₁₀(1,5) ≈ 0,18.",
        correction: "1. Les quantités initiales sont égales dans le même volume, donc pH initial ≈ pKa = 6,0.\n2. AH + HO⁻ → A⁻ + H₂O. Après réaction : n(AH) = 0,020 − 0,004 = 0,016 mol et n(A⁻) = 0,020 + 0,004 = 0,024 mol.\n3. Le rapport vaut 0,024 / 0,016 = 1,5. Ainsi pH final ≈ 6,0 + log₁₀(1,5) ≈ 6,18.\nLe pH augmente légèrement dans ce modèle. Les deux formes restent présentes : le tampon n’est pas épuisé."
      }
    ]
  }
]);
