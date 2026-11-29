enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch21",
    titre: "Chapitre 21 : Ondes électromagnétiques et lumière",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch21-l1",
        titre: "Leçon 1 : Les ondes électromagnétiques",
        blocs: [
          {
            type: "introduction",
            titre: "Une autre famille d’ondes",
            texte: "La lumière visible, les ondes radio et les rayons X appartiennent à la même famille : les ondes électromagnétiques. Contrairement aux ondes mécaniques, elles peuvent se propager dans le vide. Elles transportent de l’énergie."
          },
          {
            type: "definition",
            titre: "Propagation dans le vide",
            texte: "Dans le vide, les ondes électromagnétiques se propagent à la célérité c = 299 792 458 m/s, souvent arrondie à 3,00 × 10⁸ m/s. Pour une onde périodique de fréquence f, la longueur d’onde dans le vide vaut λ₀ = c/f."
          },
          {
            type: "texte",
            titre: "Champs électrique et magnétique",
            texte: "Une onde électromagnétique comporte des champs électrique et magnétique variables. Pour une onde plane progressive dans le vide, ces champs sont perpendiculaires entre eux et à la direction de propagation. Leurs variations sont liées."
          },
          {
            type: "schema",
            titre: "Directions des champs",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 210'><circle cx='110' cy='110' r='17' fill='white' stroke='#374151' stroke-width='2'/><line x1='104' y1='104' x2='116' y2='116' stroke='#374151' stroke-width='2'/><line x1='104' y1='116' x2='116' y2='104' stroke='#374151' stroke-width='2'/><line x1='110' y1='110' x2='110' y2='35' stroke='#dc2626' stroke-width='3'/><path d='M 110 26 L 103 40 L 117 40 Z' fill='#dc2626'/><line x1='110' y1='110' x2='210' y2='110' stroke='#16a34a' stroke-width='3'/><path d='M 219 110 L 205 103 L 205 117 Z' fill='#16a34a'/><text x='120' y='45' font-size='17' fill='#dc2626'>E</text><text x='170' y='100' font-size='17' fill='#16a34a'>B</text><text x='245' y='80' font-size='15'>⊗ : propagation entrant</text><text x='245' y='105' font-size='15'>dans le plan du dessin</text><text x='245' y='140' font-size='15'>E, B et la direction</text><text x='245' y='165' font-size='15'>de propagation sont perpendiculaires.</text></svg>",
            legende: "Pour cette onde plane dans le vide, E pointe vers le haut, B vers la droite et la propagation entre dans le plan du dessin. Le schéma ne représente pas les variations des champs."
          },
          {
            type: "remarque",
            titre: "Milieu matériel",
            texte: "Dans un milieu matériel transparent, la célérité de la lumière est généralement inférieure à c et dépend du milieu ainsi que, souvent, de la fréquence. La fréquence reste la même lors du passage d’un milieu à un autre dans les situations usuelles."
          },
          {
            type: "exemple",
            titre: "Longueur d’onde dans le vide",
            texte: "Une onde de fréquence 6,0 × 10¹⁴ Hz possède dans le vide la longueur d’onde λ₀ = c/f = 3,00 × 10⁸/(6,0 × 10¹⁴) = 5,0 × 10⁻⁷ m, soit 500 nm."
          }
        ]
      },

      {
        id: "tle-sp-ch21-l2",
        titre: "Leçon 2 : Le spectre électromagnétique",
        blocs: [
          {
            type: "texte",
            titre: "Une famille très étendue",
            texte: "Le spectre électromagnétique regroupe des ondes de fréquences et de longueurs d’onde très variées. Dans le vide, une fréquence plus grande correspond à une longueur d’onde plus petite puisque λ₀ = c/f."
          },
          {
            type: "tableau",
            titre: "Quelques domaines du spectre",
            entetes: ["Domaine", "Exemples ou repères"],
            lignes: [
              ["Ondes radio et micro-ondes", "Radiocommunications et certaines applications de chauffage."],
              ["Infrarouge", "Rayonnement associé notamment à des objets chauds."],
              ["Lumière visible", "Environ 400 à 800 nm dans le vide, limites approximatives."],
              ["Ultraviolet", "Situé au-delà du violet, à des longueurs d’onde plus courtes."],
              ["Rayons X et gamma", "Rayonnements de longueurs d’onde très courtes et de fréquences élevées."]
            ]
          },
          {
            type: "schema",
            titre: "Ordre des domaines",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 190'><rect x='20' y='70' width='70' height='40' fill='#dbeafe' stroke='#374151'/><rect x='90' y='70' width='70' height='40' fill='#bfdbfe' stroke='#374151'/><rect x='160' y='70' width='65' height='40' fill='#fed7aa' stroke='#374151'/><rect x='225' y='70' width='65' height='40' fill='#fde047' stroke='#374151'/><rect x='290' y='70' width='60' height='40' fill='#c4b5fd' stroke='#374151'/><rect x='350' y='70' width='60' height='40' fill='#a5b4fc' stroke='#374151'/><rect x='410' y='70' width='70' height='40' fill='#94a3b8' stroke='#374151'/><text x='31' y='95' font-size='13'>Radio</text><text x='94' y='95' font-size='13'>Micro</text><text x='177' y='95' font-size='13'>IR</text><text x='234' y='95' font-size='13'>Visible</text><text x='306' y='95' font-size='13'>UV</text><text x='370' y='95' font-size='13'>X</text><text x='430' y='95' font-size='13'>γ</text><line x1='35' y1='145' x2='465' y2='145' stroke='#dc2626' stroke-width='2'/><path d='M 473 145 L 461 139 L 461 151 Z' fill='#dc2626'/><text x='140' y='175' font-size='15'>Fréquence croissante</text></svg>",
            legende: "De gauche à droite, la fréquence augmente et la longueur d’onde dans le vide diminue. Le dessin n’est pas à l’échelle."
          },
          {
            type: "remarque",
            titre: "Limites approximatives",
            texte: "Les limites des domaines du spectre sont conventionnelles et peuvent se chevaucher selon les usages. Les rayons X et gamma sont notamment distingués aussi par leur origine, pas uniquement par leur longueur d’onde."
          },
          {
            type: "texte",
            titre: "Sécurité des rayonnements",
            texte: "Certains rayonnements peuvent être dangereux. Les ultraviolets peuvent endommager la peau et les yeux ; les rayons X et gamma sont ionisants. Les applications utilisant des rayonnements nécessitent des équipements et des règles de protection adaptés."
          }
        ]
      },

      {
        id: "tle-sp-ch21-l3",
        titre: "Leçon 3 : Réflexion et réfraction de la lumière",
        blocs: [
          {
            type: "definition",
            titre: "Indice de réfraction",
            texte: "Pour une lumière monochromatique dans un milieu transparent, l’indice de réfraction est n = c/v, où v est la célérité de cette lumière dans le milieu. La fréquence reste inchangée lors du passage entre deux milieux ; la longueur d’onde devient λ = v/f = λ₀/n."
          },
          {
            type: "texte",
            titre: "Réflexion",
            texte: "À la séparation de deux milieux, une partie de la lumière peut être réfléchie. L’angle de réflexion r est égal à l’angle d’incidence i, les deux angles étant mesurés par rapport à la normale à la surface : r = i."
          },
          {
            type: "definition",
            titre: "Loi de Snell-Descartes",
            texte: "Pour un rayon passant d’un milieu d’indice n₁ à un milieu d’indice n₂, les angles d’incidence i₁ et de réfraction i₂ sont mesurés par rapport à la normale. La loi est n₁ sin i₁ = n₂ sin i₂. Les rayons incident et réfracté ainsi que la normale sont dans un même plan."
          },
          {
            type: "schema",
            titre: "Réfraction à une interface",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 240'><rect x='0' y='120' width='460' height='120' fill='#dbeafe'/><line x1='20' y1='120' x2='440' y2='120' stroke='#374151' stroke-width='2'/><line x1='230' y1='20' x2='230' y2='220' stroke='#9ca3af' stroke-width='2' stroke-dasharray='5 4'/><line x1='100' y1='35' x2='230' y2='120' stroke='#dc2626' stroke-width='3'/><path d='M 230 120 L 215 116 L 223 106 Z' fill='#dc2626'/><line x1='230' y1='120' x2='295' y2='215' stroke='#2563eb' stroke-width='3'/><path d='M 295 215 L 284 206 L 296 202 Z' fill='#2563eb'/><path d='M 230 80 A 40 40 0 0 0 196 98' fill='none' stroke='#374151' stroke-width='2'/><path d='M 230 160 A 40 40 0 0 0 252 153' fill='none' stroke='#374151' stroke-width='2'/><text x='205' y='75' font-size='16'>i₁</text><text x='240' y='175' font-size='16'>i₂</text><text x='325' y='70' font-size='15'>Milieu 1 : n₁</text><text x='325' y='155' font-size='15'>Milieu 2 : n₂</text></svg>",
            legende: "Les angles sont mesurés par rapport à la normale. Dans l’exemple dessiné, le rayon se rapproche de la normale en entrant dans le milieu 2."
          },
          {
            type: "texte",
            titre: "Réflexion totale",
            texte: "Si la lumière passe d’un milieu d’indice n₁ vers un milieu d’indice n₂ plus faible, une réflexion totale peut se produire pour une incidence supérieure à l’angle limite ic défini par sin ic = n₂/n₁. À l’angle limite, le rayon réfracté est rasant dans le modèle. Ce phénomène est utilisé dans certaines fibres optiques."
          },
          {
            type: "exemple",
            titre: "Rayon entrant dans le verre",
            texte: "Un rayon passe de l’air d’indice approximatif n₁ = 1,00 à un verre d’indice n₂ = 1,50 avec i₁ = 30°. Alors sin i₂ = n₁ sin i₁/n₂ = 1,00 × 0,5/1,50 = 1/3. Donc i₂ ≈ 19,5°."
          }
        ]
      },

      {
        id: "tle-sp-ch21-l4",
        titre: "Leçon 4 : Lumière, photons et méthode",
        blocs: [
          {
            type: "definition",
            titre: "Énergie d’un photon",
            texte: "La lumière peut aussi être décrite par des photons. Un photon de fréquence f possède l’énergie E = hf, où h = 6,63 × 10⁻³⁴ J·s environ. Dans le vide, on peut aussi écrire E = hc/λ₀. Une fréquence plus élevée correspond à une énergie de photon plus grande."
          },
          {
            type: "remarque",
            titre: "Longueur d’onde à utiliser",
            texte: "Dans E = hc/λ₀, λ₀ est la longueur d’onde dans le vide. Dans un milieu matériel, la fréquence reste la même mais la longueur d’onde change ; la relation E = hf évite toute confusion."
          },
          {
            type: "exemple",
            titre: "Énergie d’un photon",
            texte: "Pour f = 5,0 × 10¹⁴ Hz, E = hf = 6,63 × 10⁻³⁴ × 5,0 × 10¹⁴ = 3,32 × 10⁻¹⁹ J environ."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice de réfraction",
            texte: "1. Identifier les milieux, leurs indices et le sens du trajet lumineux.\n2. Tracer la normale à l’interface.\n3. Mesurer les angles par rapport à cette normale.\n4. Écrire n₁ sin i₁ = n₂ sin i₂ et calculer l’angle demandé.\n5. Si n₁ > n₂, vérifier si une réflexion totale est possible."
          },
          {
            type: "methode",
            titre: "Relier fréquence et longueur d’onde",
            texte: "1. Dans le vide, utiliser λ₀ = c/f.\n2. Dans un milieu transparent d’indice n, calculer v = c/n puis λ = v/f = λ₀/n.\n3. Conserver la même fréquence au passage de l’interface dans le modèle usuel.\n4. Pour l’énergie d’un photon, utiliser E = hf avec f en hertz."
          },
          {
            type: "remarque",
            titre: "Précautions",
            texte: "Ne jamais regarder directement une source laser ni diriger son faisceau vers une personne ou une surface réfléchissante. Les expériences d’optique doivent être encadrées et utiliser du matériel adapté."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Une onde électromagnétique peut-elle se propager dans le vide ? Donner sa célérité dans le vide à trois chiffres significatifs.",
        correction: "Oui. Dans le vide, sa célérité est c ≈ 3,00 × 10⁸ m/s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Convertir 600 nm en mètres.",
        correction: "1 nm = 10⁻⁹ m, donc 600 nm = 600 × 10⁻⁹ m = 6,00 × 10⁻⁷ m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une onde électromagnétique de fréquence 3,0 × 10⁸ Hz se propage dans le vide. Calculer sa longueur d’onde.",
        correction: "λ₀ = c/f = 3,00 × 10⁸/(3,0 × 10⁸) = 1,0 m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Lorsqu’une lumière passe d’un milieu transparent à un autre, sa fréquence change-t-elle dans le modèle usuel ?",
        correction: "Non. Sa fréquence reste la même. Sa célérité et sa longueur d’onde peuvent changer."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un rayon lumineux arrive sur un miroir avec un angle d’incidence de 35° par rapport à la normale. Quel est l’angle de réflexion ?",
        correction: "La loi de la réflexion donne r = i = 35°, les deux angles étant mesurés par rapport à la normale."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Classer par fréquence croissante : ultraviolet, lumière visible et infrarouge.",
        correction: "L’ordre est : infrarouge, lumière visible, ultraviolet."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un milieu d’indice n = 1,50, calculer la célérité de la lumière. Prendre c = 3,00 × 10⁸ m/s.",
        correction: "n = c/v, donc v = c/n = 3,00 × 10⁸/1,50 = 2,00 × 10⁸ m/s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une lumière possède une longueur d’onde dans le vide de 600 nm. Calculer sa longueur d’onde dans un milieu d’indice 1,50.",
        correction: "La fréquence reste la même et λ = λ₀/n = 600/1,50 = 400 nm."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un rayon passe de l’air d’indice 1,00 à un milieu d’indice 1,50 avec un angle d’incidence de 30°. Calculer l’angle de réfraction.",
        correction: "La loi de Snell-Descartes donne sin i₂ = n₁ sin i₁/n₂ = 1,00 × 0,5/1,50 = 1/3. Donc i₂ ≈ 19,5°. Le rayon se rapproche de la normale."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une lumière passe d’un verre d’indice 1,50 à l’air d’indice 1,00. Calculer l’angle limite de réflexion totale.",
        correction: "sin ic = n₂/n₁ = 1,00/1,50 = 2/3. Donc ic = arcsin(2/3) ≈ 41,8°."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Calculer l’énergie d’un photon de fréquence 4,0 × 10¹⁴ Hz. Prendre h = 6,63 × 10⁻³⁴ J·s.",
        correction: "E = hf = 6,63 × 10⁻³⁴ × 4,0 × 10¹⁴ = 2,65 × 10⁻¹⁹ J environ."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une lumière traverse une interface entre deux milieux. Sa célérité diminue. Que devient sa longueur d’onde si sa fréquence reste constante ?",
        correction: "Comme λ = v/f et que f reste constante, la longueur d’onde diminue lorsque la célérité diminue."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un rayon passe d’un milieu d’indice 1,50 vers l’air d’indice 1,00 avec un angle d’incidence de 50°. Déterminer s’il existe un rayon réfracté dans le modèle.",
        correction: "L’angle limite vérifie sin ic = 1,00/1,50 = 2/3, donc ic ≈ 41,8°. L’incidence de 50° est supérieure à cet angle : il y a réflexion totale dans le modèle, sans rayon réfracté propagatif dans l’air."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une lumière monochromatique de longueur d’onde dans le vide λ₀ = 600 nm arrive de l’air sur un verre d’indice 1,50 avec un angle de 30° par rapport à la normale. Prendre l’indice de l’air égal à 1,00, c = 3,00 × 10⁸ m/s et h = 6,63 × 10⁻³⁴ J·s. Calculer la fréquence, la célérité et la longueur d’onde dans le verre, l’angle de réfraction et l’énergie d’un photon.",
        correction: "λ₀ = 600 nm = 6,00 × 10⁻⁷ m. La fréquence est f = c/λ₀ = 3,00 × 10⁸/(6,00 × 10⁻⁷) = 5,00 × 10¹⁴ Hz.\nDans le verre, v = c/n = 3,00 × 10⁸/1,50 = 2,00 × 10⁸ m/s. La fréquence reste la même et λ = v/f = 4,00 × 10⁻⁷ m = 400 nm.\nLa loi de Snell-Descartes donne sin i₂ = 1,00 × sin 30°/1,50 = 1/3. Donc i₂ ≈ 19,5°.\nEnfin, E = hf = 6,63 × 10⁻³⁴ × 5,00 × 10¹⁴ = 3,32 × 10⁻¹⁹ J environ."
      }
    ]
  }
]);
