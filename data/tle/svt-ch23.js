enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch23",
    titre: "Chapitre 23 : Régulation de la glycémie",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch23-l1",
        titre: "Leçon 1 : La glycémie et ses variations",

        blocs: [
          {
            type: "introduction",
            titre: "Pourquoi réguler la glycémie ?",
            texte: "Les cellules ont besoin de nutriments pour fonctionner. Le glucose est notamment utilisé dans la respiration cellulaire pour fournir de l'énergie. Sa concentration dans le sang doit rester dans des limites compatibles avec le fonctionnement de l'organisme."
          },
          {
            type: "definition",
            titre: "Glycémie",
            texte: "La glycémie est la concentration de glucose dans le sang. Elle peut être exprimée en grammes par litre (g/L) ou en millimoles par litre (mmol/L).\n\nPour le glucose : 1 g/L correspond approximativement à 5,6 mmol/L."
          },
          {
            type: "texte",
            titre: "Une grandeur variable",
            texte: "La glycémie varie au cours de la journée. Après un repas contenant des glucides, l'absorption intestinale du glucose contribue généralement à son augmentation. Entre les repas ou pendant un jeûne, elle tend à diminuer car les cellules utilisent du glucose.\n\nChez une personne en bonne santé, des mécanismes de régulation limitent ces variations : la glycémie n'est donc pas une valeur fixe à chaque instant."
          },
          {
            type: "remarque",
            titre: "Valeur à jeun et diagnostic",
            texte: "À titre de repère, la glycémie à jeun est souvent voisine de 1 g/L chez l'adulte. Cette valeur n'est ni une constante absolue ni, à elle seule, un diagnostic.\n\nL'interprétation dépend notamment des conditions de prélèvement, de la méthode utilisée et du contexte médical. Le diagnostic d'un diabète repose sur des critères médicaux et peut nécessiter une confirmation."
          },
          {
            type: "definition",
            titre: "Équilibre dynamique",
            texte: "La glycémie résulte d'un équilibre dynamique entre les entrées de glucose dans le sang et sa sortie vers les cellules. Les flux changent en permanence, mais la régulation contribue à maintenir la glycémie dans une plage compatible avec la vie."
          },
          {
            type: "schema",
            titre: "Les flux qui influencent la glycémie",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 290' role='img' aria-label='Entrées et sorties du glucose sanguin'><rect x='235' y='105' width='230' height='70' rx='12' fill='#e8f4ff' stroke='#22577a' stroke-width='3'/><text x='350' y='135' text-anchor='middle' font-size='20'>Glucose sanguin</text><text x='350' y='158' text-anchor='middle' font-size='16'>(glycémie)</text><rect x='20' y='15' width='180' height='65' rx='8' fill='#fff3d6' stroke='#a86a00'/><text x='110' y='42' text-anchor='middle' font-size='16'>Intestin après</text><text x='110' y='63' text-anchor='middle' font-size='16'>un repas</text><rect x='20' y='205' width='180' height='65' rx='8' fill='#e9f8e8' stroke='#3a7d44'/><text x='110' y='232' text-anchor='middle' font-size='16'>Foie : libération</text><text x='110' y='253' text-anchor='middle' font-size='16'>de glucose</text><rect x='500' y='105' width='180' height='70' rx='8' fill='#fce8e8' stroke='#a43c3c'/><text x='590' y='133' text-anchor='middle' font-size='16'>Cellules : utilisation</text><text x='590' y='155' text-anchor='middle' font-size='16'>ou stockage</text><path d='M195 65 L260 105 M195 220 L260 175 M465 140 L500 140' fill='none' stroke='#333' stroke-width='3'/><path d='M260 105 l-13 -4 l5 -8 Z M260 175 l-13 4 l5 8 Z M500 140 l-12 -6 v12 Z' fill='#333'/></svg>",
            legende: "Après un repas, l'intestin apporte du glucose au sang. Le foie peut aussi en libérer. Les cellules prélèvent du glucose pour l'utiliser ou le stocker."
          },
          {
            type: "tableau",
            titre: "Trois situations courantes",
            entetes: ["Situation", "Tendance de la glycémie", "Réponse générale"],
            lignes: [
              ["Après un repas riche en glucides", "Tend à augmenter", "La régulation favorise le prélèvement et le stockage du glucose."],
              ["Entre deux repas", "Tend à diminuer", "La régulation favorise notamment la libération de glucose par le foie."],
              ["Pendant un effort", "Dépend de l'intensité, de la durée et de l'alimentation", "La consommation musculaire et la production hépatique de glucose sont modifiées."]
            ]
          },
          {
            type: "exemple",
            titre: "Suivre une variation",
            texte: "Une personne présente une glycémie de 0,90 g/L avant un repas puis de 1,25 g/L après ce repas. La variation mesurée est : 1,25 − 0,90 = 0,35 g/L.\n\nCette augmentation peut s'expliquer par l'arrivée dans le sang d'une partie du glucose issu de la digestion et de l'absorption des glucides. Une mesure isolée après un repas ne permet pas de conclure à un diabète."
          }
        ]
      },

      {
        id: "tle-svt-ch23-l2",
        titre: "Leçon 2 : Le pancréas, l'insuline et le glucagon",

        blocs: [
          {
            type: "introduction",
            titre: "Un organe sensible aux variations",
            texte: "Le pancréas participe à la régulation de la glycémie grâce à des amas de cellules appelés îlots de Langerhans. Ces îlots libèrent des hormones dans le sang."
          },
          {
            type: "definition",
            titre: "Hormone et cellule cible",
            texte: "Une hormone est un messager chimique libéré dans le sang. Elle agit sur des cellules cibles capables de la reconnaître grâce à des récepteurs adaptés. La réponse dépend de l'hormone et de la cellule cible."
          },
          {
            type: "tableau",
            titre: "Deux hormones pancréatiques essentielles",
            entetes: ["Hormone", "Cellules sécrétrices", "Effet général"],
            lignes: [
              ["Insuline", "Cellules bêta des îlots pancréatiques", "Effet hypoglycémiant : elle contribue à diminuer la glycémie."],
              ["Glucagon", "Cellules alpha des îlots pancréatiques", "Effet hyperglycémiant : il contribue à augmenter la glycémie."]
            ]
          },
          {
            type: "texte",
            titre: "Lorsque la glycémie augmente",
            texte: "Une augmentation de la glycémie stimule généralement la sécrétion d'insuline par les cellules bêta. L'insuline favorise notamment l'entrée du glucose dans les cellules musculaires et adipeuses, ainsi que son stockage. Elle favorise aussi le stockage du glucose dans le foie et limite la production hépatique de glucose.\n\nCes effets contribuent à ramener la glycémie vers sa plage habituelle."
          },
          {
            type: "texte",
            titre: "Lorsque la glycémie diminue",
            texte: "Une diminution de la glycémie favorise généralement la sécrétion de glucagon par les cellules alpha. Le glucagon agit notamment sur le foie : il favorise la libération de glucose dans le sang. Cela contribue à freiner la baisse de la glycémie."
          },
          {
            type: "schema",
            titre: "Les îlots pancréatiques",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 260' role='img' aria-label='Cellules alpha et bêta des îlots pancréatiques'><rect x='20' y='25' width='280' height='205' rx='35' fill='#ffe8c7' stroke='#b66a2c' stroke-width='3'/><text x='160' y='58' text-anchor='middle' font-size='20'>Pancréas</text><ellipse cx='160' cy='145' rx='90' ry='60' fill='#f8f0ff' stroke='#75518d' stroke-width='2'/><text x='160' y='125' text-anchor='middle' font-size='17'>Îlot pancréatique</text><text x='160' y='150' text-anchor='middle' font-size='16'>cellules bêta et alpha</text><path d='M250 135 L350 85 M250 155 L350 190' stroke='#333' stroke-width='3' fill='none'/><path d='M350 85 l-13 0 l6 10 Z M350 190 l-7 -11 l-6 10 Z' fill='#333'/><rect x='355' y='45' width='315' height='65' rx='8' fill='#e4f4ff' stroke='#22577a'/><text x='512' y='72' text-anchor='middle' font-size='17'>Cellules bêta → insuline</text><text x='512' y='95' text-anchor='middle' font-size='15'>contribue à baisser la glycémie</text><rect x='355' y='155' width='315' height='65' rx='8' fill='#fff0e7' stroke='#a45b28'/><text x='512' y='182' text-anchor='middle' font-size='17'>Cellules alpha → glucagon</text><text x='512' y='205' text-anchor='middle' font-size='15'>contribue à augmenter la glycémie</text></svg>",
            legende: "Les cellules des îlots sécrètent les hormones dans le sang. Les effets indiqués sont les effets généraux sur la glycémie."
          },
          {
            type: "remarque",
            titre: "Attention à la généralisation",
            texte: "Toutes les cellules n'ont pas besoin d'insuline pour laisser entrer le glucose. L'action de l'insuline dépend des tissus. De même, l'insuline et le glucagon ne sont pas les seuls facteurs qui influencent la glycémie."
          },
          {
            type: "methode",
            titre: "Analyser l'action d'une hormone",
            texte: "1. Repérer la variation initiale de glycémie.\n2. Identifier les cellules qui sécrètent l'hormone.\n3. Nommer l'hormone libérée dans le sang.\n4. Identifier les organes ou cellules cibles et leurs réponses.\n5. Relier ces réponses à l'évolution de la glycémie."
          }
        ]
      },

      {
        id: "tle-svt-ch23-l3",
        titre: "Leçon 3 : Le foie et les rétrocontrôles",

        blocs: [
          {
            type: "introduction",
            titre: "Le foie, un organe régulateur",
            texte: "Le foie joue un rôle important dans la stabilité de la glycémie. Il peut stocker du glucose sous forme de glycogène et libérer du glucose dans le sang selon les besoins de l'organisme."
          },
          {
            type: "definition",
            titre: "Glycogène et transformations associées",
            texte: "Le glycogène est une molécule de réserve formée à partir de nombreuses unités de glucose.\n\nLa glycogénogenèse est la synthèse de glycogène à partir du glucose. La glycogénolyse est la dégradation du glycogène. Dans le foie, elle contribue à la production de glucose pouvant être libéré dans le sang."
          },
          {
            type: "texte",
            titre: "Stockage et libération",
            texte: "Après un repas, l'insuline favorise le stockage du glucose dans le foie, notamment sous forme de glycogène. Entre les repas, le glucagon favorise la glycogénolyse hépatique et la libération de glucose dans le sang.\n\nLe foie peut aussi fabriquer du glucose à partir de précurseurs non glucidiques : c'est la néoglucogenèse. Elle participe au maintien de la glycémie, notamment pendant le jeûne."
          },
          {
            type: "remarque",
            titre: "Foie et muscles",
            texte: "Les muscles stockent eux aussi du glycogène. Cependant, leur glycogène sert principalement à leurs propres besoins : les cellules musculaires ne libèrent pas directement dans le sang du glucose libre provenant de ce glycogène comme le font les cellules du foie."
          },
          {
            type: "definition",
            titre: "Rétrocontrôle négatif",
            texte: "Dans un rétrocontrôle négatif, une variation déclenche des réponses qui s'opposent à cette variation initiale. Lorsque la glycémie revient vers sa plage habituelle, le stimulus responsable de la réponse diminue."
          },
          {
            type: "schema",
            titre: "Deux boucles de régulation",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 360' role='img' aria-label='Rétrocontrôles de la glycémie par insuline et glucagon'><text x='380' y='30' text-anchor='middle' font-size='20'>Variations de la glycémie</text><rect x='30' y='55' width='300' height='48' rx='8' fill='#ffe5e5' stroke='#a43c3c'/><text x='180' y='85' text-anchor='middle' font-size='17'>Glycémie augmente</text><rect x='430' y='55' width='300' height='48' rx='8' fill='#e4f4ff' stroke='#22577a'/><text x='580' y='85' text-anchor='middle' font-size='17'>Glycémie diminue</text><path d='M180 103 v25 M580 103 v25 M180 205 v25 M580 205 v25' stroke='#333' stroke-width='3'/><path d='M180 128 l-6 -10 h12 Z M580 128 l-6 -10 h12 Z M180 230 l-6 -10 h12 Z M580 230 l-6 -10 h12 Z' fill='#333'/><rect x='30' y='130' width='300' height='75' rx='8' fill='#fff7e5' stroke='#a86a00'/><text x='180' y='160' text-anchor='middle' font-size='17'>Cellules bêta → insuline</text><text x='180' y='184' text-anchor='middle' font-size='15'>prélèvement et stockage favorisés</text><rect x='430' y='130' width='300' height='75' rx='8' fill='#f2ecff' stroke='#75518d'/><text x='580' y='160' text-anchor='middle' font-size='17'>Cellules alpha → glucagon</text><text x='580' y='184' text-anchor='middle' font-size='15'>libération hépatique favorisée</text><rect x='30' y='235' width='300' height='65' rx='8' fill='#e9f8e8' stroke='#3a7d44'/><text x='180' y='263' text-anchor='middle' font-size='16'>La glycémie tend à diminuer</text><text x='180' y='284' text-anchor='middle' font-size='15'>vers sa plage habituelle</text><rect x='430' y='235' width='300' height='65' rx='8' fill='#e9f8e8' stroke='#3a7d44'/><text x='580' y='263' text-anchor='middle' font-size='16'>La glycémie tend à augmenter</text><text x='580' y='284' text-anchor='middle' font-size='15'>vers sa plage habituelle</text><text x='380' y='337' text-anchor='middle' font-size='16'>Dans chaque cas, la réponse s'oppose à la variation initiale.</text></svg>",
            legende: "Modèle simplifié : chaque réponse limite la variation qui l'a déclenchée. Plusieurs autres mécanismes participent aussi à la régulation."
          },
          {
            type: "exemple",
            titre: "Rédiger une boucle après un repas",
            texte: "Après un repas, la glycémie augmente. Cette augmentation stimule les cellules bêta du pancréas, qui sécrètent davantage d'insuline. L'insuline favorise notamment le prélèvement du glucose par les muscles et son stockage, ainsi que son stockage dans le foie. La glycémie tend alors à diminuer : la réponse s'oppose à la variation initiale."
          },
          {
            type: "methode",
            titre: "Construire une réponse de type examen",
            texte: "Présenter les éléments dans l'ordre : variation initiale → cellules sensibles et hormone → organes cibles → effets → évolution de la glycémie. Terminer en expliquant pourquoi il s'agit d'un rétrocontrôle négatif."
          }
        ]
      },

      {
        id: "tle-svt-ch23-l4",
        titre: "Leçon 4 : Diabètes et exploitation de résultats",

        blocs: [
          {
            type: "introduction",
            titre: "Quand la régulation est perturbée",
            texte: "Le diabète est caractérisé par une hyperglycémie chronique. Il existe plusieurs formes de diabète, dont les mécanismes ne sont pas identiques."
          },
          {
            type: "tableau",
            titre: "Deux formes principales de diabète",
            entetes: ["Forme", "Mécanisme fréquent", "Conséquence"],
            lignes: [
              ["Diabète de type 1", "Destruction généralement auto-immune des cellules bêta pancréatiques.", "La production d'insuline devient insuffisante ; un traitement par insuline est nécessaire."],
              ["Diabète de type 2", "Diminution de la réponse des tissus à l'insuline, associée au cours du temps à une sécrétion d'insuline insuffisante pour les besoins.", "La glycémie reste trop élevée ; la prise en charge est adaptée à chaque personne."]
            ]
          },
          {
            type: "remarque",
            titre: "Comprendre sans diagnostiquer seul",
            texte: "Une glycémie élevée à un moment donné ne suffit pas toujours à poser un diagnostic. Celui-ci repose sur des critères médicaux et sur des examens adaptés, parfois répétés. Une personne présentant des symptômes ou des résultats préoccupants doit consulter un professionnel de santé."
          },
          {
            type: "texte",
            titre: "Prise en charge et prévention des complications",
            texte: "Selon la forme de diabète et la situation de la personne, la prise en charge peut associer accompagnement alimentaire, activité physique adaptée, surveillance et médicaments, dont l'insuline si elle est nécessaire. Le traitement doit être établi et suivi avec des professionnels de santé."
          },
          {
            type: "methode",
            titre: "Exploiter un tableau de résultats",
            texte: "1. Lire le titre, les unités et les conditions de mesure : à jeun, après un repas ou après une intervention.\n2. Décrire les valeurs et leur évolution avant de les expliquer.\n3. Comparer les situations en calculant si nécessaire les différences.\n4. Proposer une explication compatible avec les données et les connaissances.\n5. Indiquer les limites : une association ne prouve pas toujours une cause et une mesure isolée ne permet pas nécessairement un diagnostic."
          },
          {
            type: "exemple",
            titre: "Exemple d'exploitation",
            texte: "Dans une expérience fictive, la glycémie d'une personne passe de 0,90 g/L avant un repas à 1,30 g/L après le repas, puis à 1,00 g/L plus tard.\n\nDescription : elle augmente de 0,40 g/L, puis diminue de 0,30 g/L.\nInterprétation : l'absorption intestinale contribue à la hausse ; les mécanismes de régulation, notamment l'action de l'insuline, contribuent ensuite à la diminution.\nLimite : ces seules valeurs ne suffisent pas à établir un diagnostic."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis la glycémie et donne une unité dans laquelle elle peut être exprimée.",
        correction: "La glycémie est la concentration de glucose dans le sang. Elle peut être exprimée en g/L, par exemple."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pourquoi dit-on que la glycémie correspond à un équilibre dynamique ?",
        correction: "Du glucose entre continuellement dans le sang ou en sort vers les cellules. Ces flux varient, mais des mécanismes de régulation contribuent à maintenir la glycémie dans une plage compatible avec le fonctionnement de l'organisme."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Nomme les cellules pancréatiques qui sécrètent l'insuline et celles qui sécrètent le glucagon.",
        correction: "Les cellules bêta des îlots pancréatiques sécrètent l'insuline. Les cellules alpha sécrètent le glucagon."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Indique l'effet général de l'insuline et celui du glucagon sur la glycémie.",
        correction: "L'insuline a un effet hypoglycémiant : elle contribue à diminuer la glycémie. Le glucagon a un effet hyperglycémiant : il contribue à augmenter la glycémie."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu'est-ce que le glycogène ? Cite deux organes ou tissus qui peuvent en stocker.",
        correction: "Le glycogène est une molécule de réserve constituée d'unités de glucose. Le foie et les muscles peuvent en stocker."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Distingue glycogénogenèse et glycogénolyse.",
        correction: "La glycogénogenèse est la synthèse de glycogène à partir du glucose. La glycogénolyse est la dégradation du glycogène."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Après un repas, une glycémie passe de 0,85 g/L à 1,20 g/L. Calcule sa variation et propose une explication à cette augmentation.",
        correction: "Variation = 1,20 − 0,85 = + 0,35 g/L. Après le repas, l'absorption intestinale du glucose issu de la digestion des glucides contribue à faire augmenter la glycémie."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Explique comment l'insuline contribue à diminuer la glycémie après un repas.",
        correction: "L'augmentation de la glycémie stimule généralement les cellules bêta du pancréas. Elles sécrètent davantage d'insuline. Celle-ci favorise notamment l'entrée du glucose dans les cellules musculaires et adipeuses, ainsi que son stockage ; elle favorise aussi le stockage dans le foie et limite la production hépatique de glucose. Ces effets contribuent à diminuer la glycémie."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Explique le rôle du glucagon lorsque la glycémie tend à diminuer entre deux repas.",
        correction: "La baisse de la glycémie favorise généralement la sécrétion de glucagon par les cellules alpha pancréatiques. Le glucagon agit notamment sur le foie : il favorise la glycogénolyse et la libération de glucose dans le sang. Il contribue ainsi à limiter la baisse de la glycémie."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une élève affirme : « Le muscle libère dans le sang le glucose issu de son glycogène comme le foie. » Corrige son affirmation.",
        correction: "Le muscle utilise principalement son glycogène pour ses propres besoins. Contrairement aux cellules du foie, les cellules musculaires ne libèrent pas directement dans le sang du glucose libre issu de ce glycogène. Le foie, lui, peut libérer du glucose dans le sang."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi la réponse à une baisse de la glycémie est-elle un exemple de rétrocontrôle négatif ?",
        correction: "La baisse de la glycémie favorise la sécrétion de glucagon. Celui-ci favorise notamment la libération de glucose par le foie, ce qui tend à augmenter la glycémie. La réponse s'oppose donc à la variation initiale : c'est un rétrocontrôle négatif."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans une expérience fictive, on mesure la glycémie avant un repas : 0,95 g/L ; peu après : 1,35 g/L ; plus tard : 1,05 g/L. Décris son évolution, calcule les deux variations et propose une explication.",
        correction: "La glycémie augmente d'abord de 1,35 − 0,95 = 0,40 g/L, puis diminue de 1,05 − 1,35 = − 0,30 g/L. L'absorption intestinale après le repas contribue à l'augmentation. La sécrétion d'insuline et ses effets sur les tissus contribuent ensuite à la diminution. Ces mesures seules ne permettent pas de poser un diagnostic."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Compare les mécanismes généralement impliqués dans les diabètes de type 1 et de type 2. Peut-on conclure à un diabète à partir d'une seule mesure élevée après un repas ?",
        correction: "Dans le type 1, les cellules bêta sont généralement détruites par une réaction auto-immune, ce qui entraîne une production insuffisante d'insuline. Dans le type 2, les tissus répondent moins bien à l'insuline et la sécrétion devient insuffisante pour les besoins. Une seule mesure élevée après un repas ne suffit pas nécessairement pour conclure : le diagnostic relève de critères et d'une évaluation médicale."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une personne n'a pas mangé depuis plusieurs heures. Sa glycémie tend à diminuer. Rédige un court texte reliant la variation initiale, les cellules pancréatiques concernées, l'hormone, l'organe cible et la réponse. Précise le type de rétrocontrôle.",
        correction: "La baisse de la glycémie favorise la sécrétion de glucagon par les cellules alpha des îlots pancréatiques. Transporté par le sang, le glucagon agit notamment sur le foie. Il y favorise la dégradation du glycogène et la production puis la libération de glucose dans le sang. La glycémie tend ainsi à remonter. Comme cette réponse s'oppose à la baisse initiale, il s'agit d'un rétrocontrôle négatif. Le foie peut aussi produire du glucose par néoglucogenèse, notamment pendant le jeûne."
      }
    ]
  }
]);
