enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch24",
    titre: "Chapitre 24 : Régulation de la pression artérielle",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch24-l1",
        titre: "Leçon 1 : Comprendre la pression artérielle",

        blocs: [
          {
            type: "introduction",
            titre: "Un paramètre indispensable",
            texte: "La circulation sanguine apporte aux organes du dioxygène et des nutriments, et contribue à l'élimination de leurs déchets. Une pression suffisante dans les artères participe à cette circulation. Sa régulation aide à adapter l'apport sanguin aux besoins de l'organisme."
          },
          {
            type: "definition",
            titre: "Pression artérielle",
            texte: "La pression artérielle est la pression exercée par le sang sur la paroi des artères. Elle varie notamment au cours du cycle cardiaque et selon l'état de l'organisme."
          },
          {
            type: "texte",
            titre: "Deux valeurs à distinguer",
            texte: "La pression systolique correspond à la valeur maximale de la pression artérielle pendant une contraction du cœur. La pression diastolique correspond à sa valeur minimale entre deux contractions.\n\nLa mesure est souvent exprimée en millimètres de mercure, notés mmHg. Par exemple, 120/80 mmHg se lit : pression systolique de 120 mmHg et pression diastolique de 80 mmHg."
          },
          {
            type: "remarque",
            titre: "Une mesure dépend des conditions",
            texte: "La pression artérielle varie avec l'activité, les émotions, la posture et d'autres facteurs. Une valeur isolée ne suffit pas toujours à établir un diagnostic d'hypertension ou d'hypotension. La mesure et son interprétation doivent tenir compte des conditions et des recommandations médicales."
          },
          {
            type: "definition",
            titre: "Fréquence et débit cardiaques",
            texte: "La fréquence cardiaque est le nombre de battements du cœur par minute. Le débit cardiaque est le volume de sang éjecté par un ventricule en une minute.\n\nDébit cardiaque = fréquence cardiaque × volume de sang éjecté à chaque battement."
          },
          {
            type: "texte",
            titre: "Ce qui influence la pression",
            texte: "Dans un modèle simplifié de la circulation, la pression artérielle moyenne dépend notamment du débit cardiaque et de la résistance rencontrée par le sang dans les vaisseaux. Une modification du diamètre des petites artères et des artérioles modifie cette résistance.\n\nLa pression artérielle dépend aussi du volume de sang circulant et des propriétés des vaisseaux. Ces facteurs interagissent : leur effet ne se réduit pas à une seule cause."
          },
          {
            type: "schema",
            titre: "Une vue simplifiée de la circulation",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 740 240' role='img' aria-label='Cœur, artères et organes dans la circulation'><rect x='25' y='65' width='160' height='90' rx='12' fill='#ffe5e5' stroke='#a43c3c' stroke-width='3'/><text x='105' y='105' text-anchor='middle' font-size='21'>Cœur</text><text x='105' y='130' text-anchor='middle' font-size='15'>propulse le sang</text><rect x='275' y='65' width='190' height='90' rx='12' fill='#fff3d6' stroke='#a86a00' stroke-width='3'/><text x='370' y='105' text-anchor='middle' font-size='21'>Artères</text><text x='370' y='130' text-anchor='middle' font-size='15'>pression artérielle</text><rect x='555' y='65' width='160' height='90' rx='12' fill='#e8f4ff' stroke='#22577a' stroke-width='3'/><text x='635' y='105' text-anchor='middle' font-size='21'>Organes</text><text x='635' y='130' text-anchor='middle' font-size='15'>échanges</text><path d='M185 110 H275 M465 110 H555' stroke='#333' stroke-width='3'/><path d='M275 110 l-12 -6 v12 Z M555 110 l-12 -6 v12 Z' fill='#333'/><path d='M635 155 V195 H105 V155' fill='none' stroke='#555' stroke-width='3'/><path d='M105 155 l-6 12 h12 Z' fill='#555'/><text x='370' y='221' text-anchor='middle' font-size='15'>Retour du sang vers le cœur : trajet simplifié</text></svg>",
            legende: "Le cœur propulse le sang vers les organes. Le schéma simplifie les circulations pulmonaire et générale et ne représente pas tous les vaisseaux."
          },
          {
            type: "exemple",
            titre: "Calculer un débit cardiaque",
            texte: "Si la fréquence cardiaque est de 75 battements par minute et si le volume éjecté est de 70 mL par battement :\nDébit = 75 × 70 = 5 250 mL/min, soit 5,25 L/min.\n\nCe calcul décrit la situation donnée ; les valeurs réelles varient selon les personnes et les conditions."
          }
        ]
      },

      {
        id: "tle-svt-ch24-l2",
        titre: "Leçon 2 : Le baroréflexe, une régulation rapide",

        blocs: [
          {
            type: "introduction",
            titre: "Détecter une variation",
            texte: "L'organisme dispose de mécanismes rapides qui limitent certaines variations de pression artérielle. L'un d'eux est le baroréflexe, un réflexe nerveux."
          },
          {
            type: "definition",
            titre: "Barorécepteurs",
            texte: "Les barorécepteurs sont des récepteurs sensibles à l'étirement de la paroi artérielle. Ceux qui participent à ce réflexe se trouvent notamment dans les sinus carotidiens et la crosse de l'aorte."
          },
          {
            type: "texte",
            titre: "Des récepteurs aux centres nerveux",
            texte: "Lorsque la pression artérielle varie, l'étirement des parois et la fréquence des messages nerveux émis par les barorécepteurs varient également. Ces messages sont transmis à des centres nerveux situés notamment dans le bulbe rachidien.\n\nLes centres nerveux modifient en retour l'activité des voies nerveuses autonomes qui agissent sur le cœur et les vaisseaux."
          },
          {
            type: "schema",
            titre: "Organisation générale du baroréflexe",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 310' role='img' aria-label='Récepteurs artériels, centre nerveux et organes effecteurs'><rect x='20' y='25' width='210' height='75' rx='8' fill='#fff3d6' stroke='#a86a00' stroke-width='2'/><text x='125' y='55' text-anchor='middle' font-size='17'>Barorécepteurs</text><text x='125' y='78' text-anchor='middle' font-size='14'>carotides et aorte</text><rect x='275' y='25' width='210' height='75' rx='8' fill='#e8f4ff' stroke='#22577a' stroke-width='2'/><text x='380' y='55' text-anchor='middle' font-size='17'>Centres nerveux</text><text x='380' y='78' text-anchor='middle' font-size='14'>bulbe rachidien</text><rect x='530' y='25' width='210' height='75' rx='8' fill='#e9f8e8' stroke='#3a7d44' stroke-width='2'/><text x='635' y='55' text-anchor='middle' font-size='17'>Cœur et vaisseaux</text><text x='635' y='78' text-anchor='middle' font-size='14'>organes effecteurs</text><path d='M230 62 H275 M485 62 H530' stroke='#333' stroke-width='3'/><path d='M275 62 l-12 -6 v12 Z M530 62 l-12 -6 v12 Z' fill='#333'/><text x='252' y='125' text-anchor='middle' font-size='13'>voie sensitive</text><text x='507' y='125' text-anchor='middle' font-size='13'>voies autonomes</text><rect x='115' y='175' width='530' height='75' rx='8' fill='#f8f0ff' stroke='#75518d' stroke-width='2'/><text x='380' y='204' text-anchor='middle' font-size='17'>Modification de l'activité cardiaque</text><text x='380' y='227' text-anchor='middle' font-size='17'>et du diamètre de certains vaisseaux</text><path d='M635 100 V155 H600 V175' fill='none' stroke='#333' stroke-width='3'/><path d='M600 175 l-6 -12 h12 Z' fill='#333'/><text x='380' y='290' text-anchor='middle' font-size='15'>La réponse tend à limiter la variation initiale de pression.</text></svg>",
            legende: "Schéma fonctionnel simplifié : les barorécepteurs informent les centres nerveux, qui modifient l'activité du cœur et de certains vaisseaux."
          },
          {
            type: "texte",
            titre: "Si la pression augmente",
            texte: "Une augmentation de la pression étire davantage les zones portant les barorécepteurs. La fréquence de leurs messages nerveux augmente généralement. Les centres nerveux modifient alors l'activité autonome : l'activité parasympathique vers le cœur augmente et l'activité sympathique diminue.\n\nLe cœur tend à ralentir et certains vaisseaux se dilatent. Ces réponses contribuent à faire diminuer la pression artérielle."
          },
          {
            type: "texte",
            titre: "Si la pression diminue",
            texte: "Une diminution de la pression réduit généralement l'étirement et la fréquence des messages des barorécepteurs. Les centres nerveux modifient l'activité autonome : l'activité sympathique augmente et l'activité parasympathique vers le cœur diminue.\n\nLe cœur tend à accélérer et à se contracter plus fortement ; certains vaisseaux se resserrent. Ces réponses contribuent à faire remonter la pression."
          },
          {
            type: "remarque",
            titre: "Un modèle à ne pas trop simplifier",
            texte: "Le système sympathique peut agir sur le cœur et sur de nombreux vaisseaux. Le parasympathique agit notamment sur la fréquence cardiaque, mais ne commande pas de la même manière tous les vaisseaux. Les réponses dépendent aussi du contexte physiologique."
          }
        ]
      },

      {
        id: "tle-svt-ch24-l3",
        titre: "Leçon 3 : Rétrocontrôle et autres régulations",

        blocs: [
          {
            type: "definition",
            titre: "Rétrocontrôle négatif",
            texte: "Il y a rétrocontrôle négatif lorsqu'une variation déclenche des réponses qui tendent à s'opposer à cette variation. Le baroréflexe participe ainsi à la stabilisation rapide de la pression artérielle."
          },
          {
            type: "schema",
            titre: "Deux réponses opposées",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 350' role='img' aria-label='Réponses du baroréflexe à une hausse ou une baisse de pression'><rect x='25' y='20' width='320' height='50' rx='8' fill='#ffe5e5' stroke='#a43c3c'/><text x='185' y='51' text-anchor='middle' font-size='17'>Pression artérielle augmente</text><rect x='415' y='20' width='320' height='50' rx='8' fill='#e8f4ff' stroke='#22577a'/><text x='575' y='51' text-anchor='middle' font-size='17'>Pression artérielle diminue</text><path d='M185 70 V95 M575 70 V95 M185 170 V195 M575 170 V195 M185 265 V290 M575 265 V290' stroke='#333' stroke-width='3'/><path d='M185 95 l-6 -10 h12 Z M575 95 l-6 -10 h12 Z M185 195 l-6 -10 h12 Z M575 195 l-6 -10 h12 Z M185 290 l-6 -10 h12 Z M575 290 l-6 -10 h12 Z' fill='#333'/><rect x='25' y='100' width='320' height='70' rx='8' fill='#fff3d6' stroke='#a86a00'/><text x='185' y='130' text-anchor='middle' font-size='16'>Messages des barorécepteurs</text><text x='185' y='153' text-anchor='middle' font-size='16'>plus fréquents</text><rect x='415' y='100' width='320' height='70' rx='8' fill='#fff3d6' stroke='#a86a00'/><text x='575' y='130' text-anchor='middle' font-size='16'>Messages des barorécepteurs</text><text x='575' y='153' text-anchor='middle' font-size='16'>moins fréquents</text><rect x='25' y='200' width='320' height='65' rx='8' fill='#f8f0ff' stroke='#75518d'/><text x='185' y='227' text-anchor='middle' font-size='16'>Cœur ralenti ; dilatation</text><text x='185' y='250' text-anchor='middle' font-size='16'>de certains vaisseaux</text><rect x='415' y='200' width='320' height='65' rx='8' fill='#f8f0ff' stroke='#75518d'/><text x='575' y='227' text-anchor='middle' font-size='16'>Cœur accéléré ; resserrement</text><text x='575' y='250' text-anchor='middle' font-size='16'>de certains vaisseaux</text><text x='185' y='320' text-anchor='middle' font-size='16'>Pression tend à diminuer</text><text x='575' y='320' text-anchor='middle' font-size='16'>Pression tend à augmenter</text></svg>",
            legende: "Dans les deux cas, les centres nerveux interviennent entre les messages des récepteurs et la réponse des organes effecteurs."
          },
          {
            type: "texte",
            titre: "Une régulation à différentes échelles de temps",
            texte: "Le baroréflexe agit rapidement, en quelques secondes, pour limiter certaines variations. D'autres mécanismes interviennent sur des durées plus longues. Les reins participent notamment au contrôle du volume d'eau et de sels dans l'organisme, ce qui influence le volume sanguin et la pression artérielle.\n\nDes hormones participent également à ces régulations. Elles agissent en interaction avec les mécanismes nerveux et rénaux."
          },
          {
            type: "remarque",
            titre: "Une limite du baroréflexe",
            texte: "Le baroréflexe ne suffit pas à lui seul à maintenir durablement une pression normale dans toutes les situations. Ses réponses peuvent s'adapter à une pression élevée maintenue ; les mécanismes rénaux et hormonaux sont importants à plus long terme."
          },
          {
            type: "exemple",
            titre: "Lorsqu'une personne se lève",
            texte: "Lors du passage rapide de la position couchée à la position debout, une partie du sang tend momentanément à s'accumuler dans les membres inférieurs. La pression artérielle peut alors diminuer brièvement. Le baroréflexe contribue à la corriger en augmentant notamment la fréquence cardiaque et le resserrement de certains vaisseaux."
          },
          {
            type: "methode",
            titre: "Rédiger une boucle de régulation",
            texte: "1. Nommer la variation initiale de pression.\n2. Préciser son effet sur l'étirement et les messages des barorécepteurs.\n3. Indiquer le rôle des centres nerveux et des voies autonomes.\n4. Décrire les réponses du cœur et des vaisseaux.\n5. Expliquer en quoi ces réponses s'opposent à la variation initiale."
          }
        ]
      },

      {
        id: "tle-svt-ch24-l4",
        titre: "Leçon 4 : Exploiter des mesures et des expériences",

        blocs: [
          {
            type: "introduction",
            titre: "Observer avant d'interpréter",
            texte: "Les tableaux et les expériences permettent d'étudier les relations entre pression artérielle, fréquence cardiaque et activité nerveuse. Il faut distinguer les résultats observés de leur interprétation."
          },
          {
            type: "methode",
            titre: "Analyser des résultats",
            texte: "1. Relever les conditions : repos, changement de posture ou intervention expérimentale.\n2. Lire les unités et décrire les variations.\n3. Comparer les mesures sans supposer d'emblée leur cause.\n4. Relier les résultats aux mécanismes connus.\n5. Préciser les limites de l'expérience : taille de l'échantillon, contrôles et autres facteurs possibles."
          },
          {
            type: "exemple",
            titre: "Changement de posture",
            texte: "Données fictives : au repos couché, une personne présente une fréquence cardiaque de 68 battements/min et une pression de 120/80 mmHg. Peu après s'être levée, sa fréquence est de 82 battements/min et sa pression de 110/75 mmHg.\n\nDescription : la fréquence augmente de 14 battements/min ; les deux valeurs de pression diminuent dans ces mesures.\nInterprétation possible : le changement de posture a pu contribuer à une baisse de pression et à une réponse compensatrice. Ces seules mesures ne démontrent pas, à elles seules, l'ensemble du mécanisme."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre fréquence et pression",
            texte: "Une hausse de fréquence cardiaque ne signifie pas automatiquement une hausse de pression artérielle. Celle-ci dépend aussi du volume éjecté, de l'état des vaisseaux et d'autres facteurs."
          },
          {
            type: "remarque",
            titre: "Santé",
            texte: "L'hypertension artérielle peut rester longtemps sans symptôme et nécessite une évaluation médicale. En cas de malaise, de symptômes importants ou de mesures préoccupantes, il faut demander un avis médical adapté. Le cours ne remplace pas une consultation."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis la pression artérielle.",
        correction: "La pression artérielle est la pression exercée par le sang sur la paroi des artères."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que signifient les deux nombres d'une mesure de 120/80 mmHg ?",
        correction: "120 mmHg est la pression systolique, valeur maximale pendant une contraction du cœur. 80 mmHg est la pression diastolique, valeur minimale entre deux contractions."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définis la fréquence cardiaque et donne son unité habituelle.",
        correction: "La fréquence cardiaque est le nombre de battements du cœur par minute. Elle s'exprime habituellement en battements par minute."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu'est-ce qu'un barorécepteur et où en trouve-t-on pour le baroréflexe ?",
        correction: "C'est un récepteur sensible à l'étirement de la paroi artérielle. Des barorécepteurs participant au réflexe sont situés notamment dans les sinus carotidiens et la crosse de l'aorte."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Nomme les organes effecteurs principaux du baroréflexe étudiés dans ce chapitre.",
        correction: "Le cœur et certains vaisseaux sanguins sont les principaux organes effecteurs étudiés."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Calcule le débit cardiaque si la fréquence est de 80 battements/min et le volume éjecté de 60 mL par battement.",
        correction: "Débit cardiaque = 80 × 60 = 4 800 mL/min, soit 4,8 L/min."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Décris la variation des messages des barorécepteurs lorsque la pression artérielle augmente.",
        correction: "La hausse de pression étire davantage la paroi artérielle au niveau des barorécepteurs. Ceux-ci émettent généralement des messages nerveux plus fréquents vers les centres nerveux."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Explique comment le baroréflexe peut limiter une augmentation de la pression artérielle.",
        correction: "La hausse de pression augmente l'étirement des barorécepteurs et la fréquence de leurs messages. Les centres nerveux augmentent notamment l'activité parasympathique vers le cœur et diminuent l'activité sympathique. Le cœur tend à ralentir et certains vaisseaux se dilatent : ces réponses contribuent à diminuer la pression."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Explique comment le baroréflexe peut limiter une diminution de la pression artérielle.",
        correction: "La baisse de pression réduit généralement l'étirement des barorécepteurs et la fréquence de leurs messages. Les centres nerveux augmentent l'activité sympathique et diminuent l'activité parasympathique vers le cœur. Le cœur tend à accélérer et à se contracter plus fortement ; certains vaisseaux se resserrent. La pression tend ainsi à remonter."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi le baroréflexe est-il qualifié de rétrocontrôle négatif ?",
        correction: "La réponse déclenchée tend à s'opposer à la variation initiale : une hausse de pression déclenche des réponses qui tendent à la diminuer, tandis qu'une baisse déclenche des réponses qui tendent à l'augmenter."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une personne passe de la position couchée à la position debout. Sa fréquence cardiaque passe de 70 à 84 battements/min. Calcule la variation. Cette seule donnée prouve-t-elle que sa pression artérielle a augmenté ?",
        correction: "La fréquence augmente de 84 − 70 = 14 battements/min. Non, cette donnée seule ne prouve pas une hausse de pression : la pression dépend aussi du volume éjecté et de l'état des vaisseaux. Il faut disposer de mesures de pression pour décrire son évolution."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans une expérience fictive, une augmentation de l'étirement des barorécepteurs est accompagnée d'une augmentation de la fréquence de leurs messages. Prévois la tendance de la fréquence cardiaque si le baroréflexe fonctionne et explique.",
        correction: "La fréquence cardiaque tend à diminuer. Les messages plus fréquents parviennent aux centres nerveux, qui modifient les voies autonomes : notamment, l'activité parasympathique vers le cœur augmente et l'activité sympathique diminue. Le cœur tend alors à ralentir."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Distingue le rôle du baroréflexe de celui des reins dans la régulation de la pression artérielle.",
        correction: "Le baroréflexe est une régulation nerveuse rapide qui agit notamment sur le cœur et les vaisseaux pour limiter certaines variations de pression. Les reins participent à une régulation plus lente, notamment en contrôlant l'équilibre de l'eau et des sels, ce qui influence le volume sanguin et la pression. Ces mécanismes interagissent."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : après un changement rapide de posture, la pression artérielle tend à baisser. Rédige la chaîne du baroréflexe en précisant les récepteurs, les centres nerveux, les voies autonomes, les effecteurs et le résultat.",
        correction: "La baisse de pression réduit généralement l'étirement des barorécepteurs des sinus carotidiens et de la crosse de l'aorte ; la fréquence de leurs messages diminue. Les centres nerveux du bulbe rachidien modifient les voies autonomes : l'activité sympathique augmente et l'activité parasympathique vers le cœur diminue. Le cœur tend à accélérer et à se contracter plus fortement ; certains vaisseaux se resserrent. Ces réponses contribuent à faire remonter la pression et s'opposent à la baisse initiale : c'est un rétrocontrôle négatif."
      }
    ]
  }
]);
