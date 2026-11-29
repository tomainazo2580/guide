enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch22",
    titre: "Chapitre 22 : Message nerveux et transmission synaptique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch22-l1",
        titre: "Leçon 1 : Le potentiel de membrane",
        blocs: [
          {
            type: "introduction",
            titre: "Une différence électrique",
            texte: "La membrane d’un neurone sépare le milieu intérieur de la cellule du milieu extérieur. La répartition inégale des ions et la perméabilité sélective de la membrane créent une différence de potentiel électrique entre ces deux milieux."
          },
          {
            type: "definition",
            titre: "Potentiel de membrane",
            texte: "Le potentiel de membrane est la différence de potentiel électrique entre l’intérieur et l’extérieur d’une cellule. Par convention, on exprime ici le potentiel intérieur par rapport au potentiel extérieur, pris comme référence."
          },
          {
            type: "texte",
            titre: "Potentiel de repos",
            texte: "Au repos, l’intérieur d’un neurone est généralement négatif par rapport à l’extérieur. Une valeur souvent utilisée dans les exercices est −70 mV, mais elle varie selon les cellules et les conditions."
          },
          {
            type: "schema",
            titre: "Mesurer le potentiel de membrane",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='Une électrode à l’intérieur du neurone et une électrode à l’extérieur mesurent une différence de potentiel'><rect x='40' y='125' width='680' height='75' rx='30' fill='#dbeafe' stroke='#2563eb' stroke-width='3'/><text x='380' y='171' text-anchor='middle' font-size='17'>Intérieur du neurone</text><text x='380' y='43' text-anchor='middle' font-size='17'>Milieu extérieur</text><path d='M215 55 V160 M545 55 V105' stroke='#374151' stroke-width='5'/><rect x='285' y='55' width='190' height='55' rx='8' fill='#f3f4f6' stroke='#6b7280'/><text x='380' y='89' text-anchor='middle' font-size='18'>−70 mV</text><path d='M215 55 H285 M475 55 H545' stroke='#374151' stroke-width='3'/><text x='215' y='220' text-anchor='middle' font-size='13'>Électrode interne</text><text x='545' y='220' text-anchor='middle' font-size='13'>Électrode externe</text></svg>",
            legende: "Dans cet exemple, l’intérieur est à −70 mV par rapport à l’extérieur. La valeur est indicative."
          },
          {
            type: "texte",
            titre: "Rôle des ions",
            texte: "Les ions sodium Na⁺ et potassium K⁺ sont répartis inégalement de part et d’autre de la membrane. Au repos, la membrane est généralement plus perméable à K⁺ qu’à Na⁺. La pompe sodium-potassium contribue au maintien des différences de concentration ionique, tandis que les canaux membranaires participent à l’établissement du potentiel."
          },
          {
            type: "remarque",
            titre: "Une convention à vérifier",
            texte: "La valeur −70 mV signifie ici : potentiel intérieur moins potentiel extérieur. Si un document utilise une autre convention ou d’autres unités, il faut en tenir compte avant de comparer les valeurs."
          }
        ]
      },

      {
        id: "tle-svt-ch22-l2",
        titre: "Leçon 2 : Le potentiel d’action",
        blocs: [
          {
            type: "definition",
            titre: "Potentiel d’action",
            texte: "Un potentiel d’action est une variation brève et stéréotypée du potentiel de membrane qui peut se propager le long d’une fibre nerveuse. Il apparaît lorsque la dépolarisation atteint un seuil dans une région excitable de la membrane."
          },
          {
            type: "texte",
            titre: "Les principales phases",
            texte: "Dans un modèle classique de neurone, l’ouverture de canaux Na⁺ dépendants du voltage favorise une entrée de Na⁺ et une dépolarisation rapide. Puis l’inactivation de ces canaux et l’ouverture de canaux K⁺ favorisent la repolarisation. Une hyperpolarisation transitoire peut suivre avant le retour vers le potentiel de repos."
          },
          {
            type: "schema",
            titre: "Potentiel d’action : courbe schématique",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 320' role='img' aria-label='Courbe schématique d’un potentiel d’action avec repos, dépolarisation et repolarisation'><path d='M90 30 V250 H700' fill='none' stroke='#374151' stroke-width='2'/><text x='20' y='30' font-size='14'>mV</text><text x='45' y='80' font-size='13'>+30</text><text x='57' y='135' font-size='13'>0</text><text x='38' y='215' font-size='13'>−70</text><path d='M90 210 H220 C240 210 245 195 255 175 C270 130 285 75 305 75 C325 75 340 130 355 180 C370 225 390 235 410 225 C425 215 435 210 450 210 H690' fill='none' stroke='#2563eb' stroke-width='4'/><path d='M90 210 H690 M90 135 H690' stroke='#cbd5e1' stroke-dasharray='5 5'/><text x='185' y='275' text-anchor='middle' font-size='14'>Repos</text><text x='270' y='120' text-anchor='middle' font-size='13'>Dépolarisation</text><text x='370' y='120' text-anchor='middle' font-size='13'>Repolarisation</text><text x='420' y='248' text-anchor='middle' font-size='12'>Hyperpolarisation</text><text x='620' y='285' text-anchor='middle' font-size='14'>Temps</text></svg>",
            legende: "Les valeurs et durées sont indicatives. Le seuil n’est pas représenté ; les formes exactes varient selon les cellules."
          },
          {
            type: "texte",
            titre: "La loi du tout ou rien",
            texte: "Pour une fibre donnée et dans des conditions comparables, une stimulation insuffisante pour atteindre le seuil ne déclenche pas de potentiel d’action propagé. Lorsque le seuil est atteint, un potentiel d’action est déclenché avec une amplitude généralement comparable. Une stimulation plus forte n’augmente pas progressivement l’amplitude de chaque potentiel d’action."
          },
          {
            type: "remarque",
            titre: "Fibre et nerf",
            texte: "La loi du tout ou rien concerne ici le potentiel d’action d’une fibre isolée. Un enregistrement sur un nerf entier additionne les réponses de nombreuses fibres : son amplitude peut augmenter avec le recrutement de fibres supplémentaires."
          },
          {
            type: "methode",
            titre: "Lire une courbe",
            texte: "1. Lire les axes et les unités.\n2. Repérer la valeur de repos.\n3. Identifier la dépolarisation, la repolarisation et une éventuelle hyperpolarisation.\n4. Comparer les valeurs indiquées sans supposer que toutes les cellules ont exactement les mêmes."
          }
        ]
      },

      {
        id: "tle-svt-ch22-l3",
        titre: "Leçon 3 : Propagation et codage du message",
        blocs: [
          {
            type: "texte",
            titre: "Propagation le long de l’axone",
            texte: "Un potentiel d’action déclenché en un point peut provoquer l’apparition de potentiels d’action dans les régions voisines de la membrane. Le message se propage ainsi le long de l’axone sans diminution progressive de l’amplitude de chaque potentiel d’action, dans les conditions normales."
          },
          {
            type: "texte",
            titre: "Rôle de la myéline",
            texte: "Dans un axone myélinisé, la propagation repose notamment sur des échanges ioniques concentrés aux nœuds de Ranvier, entre les segments de myéline. Le message semble passer d’un nœud à l’autre : on parle de conduction saltatoire. Elle est généralement plus rapide que dans une fibre comparable non myélinisée."
          },
          {
            type: "schema",
            titre: "Propagation dans un axone myélinisé",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 220' role='img' aria-label='Axone myélinisé avec trois nœuds et propagation du message'><path d='M35 100 H725' stroke='#374151' stroke-width='8'/><rect x='60' y='75' width='130' height='50' rx='15' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><rect x='230' y='75' width='130' height='50' rx='15' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><rect x='400' y='75' width='130' height='50' rx='15' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><rect x='570' y='75' width='130' height='50' rx='15' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='210' y='155' text-anchor='middle' font-size='13'>Nœud</text><text x='380' y='155' text-anchor='middle' font-size='13'>Nœud</text><text x='550' y='155' text-anchor='middle' font-size='13'>Nœud</text><path d='M210 55 H550' stroke='#2563eb' stroke-width='3'/><path d='M540 49 L550 55 L540 61' fill='none' stroke='#2563eb' stroke-width='3'/><text x='380' y='35' text-anchor='middle' font-size='14'>Sens de propagation représenté</text><text x='380' y='200' text-anchor='middle' font-size='13'>Les segments colorés représentent la myéline.</text></svg>",
            legende: "La conduction saltatoire est représentée de façon simplifiée. Le signal électrique se propage sous la myéline et les potentiels d’action sont régénérés aux nœuds."
          },
          {
            type: "texte",
            titre: "Codage en fréquence",
            texte: "Dans une fibre sensorielle, une stimulation plus intense peut produire une fréquence plus élevée de potentiels d’action, dans certaines limites. L’information peut ainsi être codée par le nombre de potentiels d’action par unité de temps, et non par une augmentation progressive de l’amplitude de chacun."
          },
          {
            type: "remarque",
            titre: "Le sens de propagation",
            texte: "Dans un circuit physiologique, le message suit généralement un sens défini vers les terminaisons de l’axone. Une stimulation artificielle appliquée au milieu d’un axone peut cependant déclencher une propagation dans les deux directions à partir du point stimulé."
          },
          {
            type: "exemple",
            titre: "Calculer une vitesse",
            texte: "Si un message parcourt 0,60 m en 0,003 s, sa vitesse moyenne est v = distance / durée = 0,60 / 0,003 = 200 m/s. Cette valeur est un exemple de calcul et ne représente pas la vitesse habituelle de toutes les fibres."
          }
        ]
      },

      {
        id: "tle-svt-ch22-l4",
        titre: "Leçon 4 : La transmission synaptique",
        blocs: [
          {
            type: "definition",
            titre: "Synapse chimique",
            texte: "Une synapse chimique est une zone de communication entre une cellule présynaptique et une cellule postsynaptique. Un neurotransmetteur libéré par la première traverse la fente synaptique et agit sur des récepteurs de la seconde."
          },
          {
            type: "schema",
            titre: "Étapes d’une transmission synaptique chimique",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 330' role='img' aria-label='Arrivée du potentiel d’action, libération de neurotransmetteurs et fixation sur des récepteurs'><rect x='100' y='35' width='560' height='95' rx='30' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='380' y='62' text-anchor='middle' font-size='16'>Terminaison présynaptique</text><circle cx='300' cy='95' r='12' fill='#93c5fd' stroke='#2563eb'/><circle cx='380' cy='95' r='12' fill='#93c5fd' stroke='#2563eb'/><circle cx='460' cy='95' r='12' fill='#93c5fd' stroke='#2563eb'/><path d='M380 5 V30' stroke='#374151' stroke-width='3'/><text x='510' y='20' font-size='13'>Arrivée du potentiel d’action</text><circle cx='325' cy='155' r='5' fill='#dc2626'/><circle cx='380' cy='165' r='5' fill='#dc2626'/><circle cx='435' cy='155' r='5' fill='#dc2626'/><text x='580' y='160' font-size='13'>Fente synaptique</text><rect x='100' y='200' width='560' height='70' rx='20' fill='#dcfce7' stroke='#16a34a' stroke-width='2'/><path d='M315 200 V185 H335 V200 M370 200 V185 H390 V200 M425 200 V185 H445 V200' fill='none' stroke='#15803d' stroke-width='4'/><text x='380' y='245' text-anchor='middle' font-size='16'>Cellule postsynaptique</text><text x='380' y='305' text-anchor='middle' font-size='13'>Les points rouges représentent les neurotransmetteurs.</text></svg>",
            legende: "À l’arrivée du potentiel d’action, la terminaison libère un neurotransmetteur. Celui-ci se fixe sur des récepteurs de la cellule postsynaptique."
          },
          {
            type: "texte",
            titre: "De l’électricité à la chimie, puis à une réponse",
            texte: "L’arrivée d’un potentiel d’action à la terminaison présynaptique provoque l’ouverture de canaux calciques et l’entrée de Ca²⁺. Cela favorise la fusion de vésicules avec la membrane et la libération d’un neurotransmetteur. Celui-ci se fixe sur des récepteurs postsynaptiques et modifie l’activité de la cellule cible."
          },
          {
            type: "texte",
            titre: "Excitation, inhibition et fin du signal",
            texte: "Selon la synapse et les récepteurs, la réponse postsynaptique peut favoriser ou limiter le déclenchement d’un potentiel d’action. Le neurotransmetteur est ensuite éliminé ou rendu moins disponible, par exemple par recapture ou dégradation. La cellule postsynaptique peut intégrer plusieurs signaux."
          },
          {
            type: "remarque",
            titre: "Un sens privilégié",
            texte: "Dans une synapse chimique classique, la libération a lieu du côté présynaptique et les récepteurs se trouvent du côté postsynaptique : la transmission suit donc ce sens. Il existe aussi d’autres formes de communication, notamment des synapses électriques."
          },
          {
            type: "methode",
            titre: "Expliquer une transmission",
            texte: "1. Indiquer l’arrivée du potentiel d’action à la terminaison.\n2. Expliquer l’entrée de Ca²⁺ et la libération du neurotransmetteur.\n3. Décrire sa traversée de la fente et sa fixation sur les récepteurs.\n4. Préciser que la réponse peut être excitatrice ou inhibitrice.\n5. Indiquer que le neurotransmetteur est ensuite éliminé ou rendu moins disponible."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Que signifie un potentiel de repos de −70 mV si l’extérieur est pris comme référence ?",
        correction: "L’intérieur de la cellule est à un potentiel inférieur de 70 mV à celui du milieu extérieur."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’est-ce qu’un potentiel d’action ?",
        correction: "C’est une variation brève et stéréotypée du potentiel de membrane qui peut se propager le long d’une fibre nerveuse."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que se passe-t-il si une stimulation n’atteint pas le seuil de déclenchement dans le modèle étudié ?",
        correction: "Elle ne déclenche pas de potentiel d’action propagé dans la fibre étudiée."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel ion entre principalement lors de la dépolarisation rapide dans le modèle classique présenté ?",
        correction: "L’ouverture de canaux Na⁺ favorise une entrée de sodium Na⁺, qui participe à la dépolarisation rapide."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel est le rôle d’un neurotransmetteur dans une synapse chimique ?",
        correction: "Il est libéré par la cellule présynaptique, traverse la fente synaptique et se fixe sur des récepteurs de la cellule postsynaptique."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’appelle-t-on conduction saltatoire ?",
        correction: "Dans un axone myélinisé, le signal se propage sous la myéline et les potentiels d’action sont régénérés aux nœuds de Ranvier. Le message semble ainsi passer d’un nœud à l’autre."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Distingue dépolarisation et repolarisation lors d’un potentiel d’action.",
        correction: "Lors de la dépolarisation, le potentiel devient moins négatif puis peut devenir positif. Lors de la repolarisation, il revient vers des valeurs négatives proches du repos."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une stimulation plus forte augmente-t-elle progressivement l’amplitude de chaque potentiel d’action dans une fibre isolée ?",
        correction: "Non, pas dans le modèle du tout ou rien. Une fois le seuil atteint, les potentiels d’action ont une amplitude généralement comparable. Une stimulation plus intense peut notamment augmenter leur fréquence."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi l’amplitude enregistrée sur un nerf entier peut-elle augmenter avec l’intensité de stimulation ?",
        correction: "Un nerf contient de nombreuses fibres. Une stimulation plus forte peut recruter des fibres supplémentaires ; l’enregistrement additionne alors davantage de réponses."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un message parcourt 0,30 m en 0,006 s. Calcule sa vitesse moyenne.",
        correction: "v = distance / durée = 0,30 / 0,006 = 50 m/s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quel ion entre dans la terminaison présynaptique à l’arrivée du potentiel d’action et favorise la libération du neurotransmetteur ?",
        correction: "Le calcium Ca²⁺ entre par des canaux calciques. Cette entrée favorise la fusion des vésicules et la libération du neurotransmetteur."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une réponse postsynaptique provoque-t-elle toujours un potentiel d’action ?",
        correction: "Non. La réponse peut favoriser ou limiter le déclenchement d’un potentiel d’action. La cellule intègre plusieurs signaux et un potentiel d’action n’apparaît que si les conditions de déclenchement sont réunies."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans une expérience fictive, une fibre isolée produit 10 potentiels d’action en 1 seconde avec une stimulation, puis 30 en 1 seconde avec une stimulation plus intense. Leur amplitude reste comparable. Quel mode de codage cela illustre-t-il ?",
        correction: "La fréquence passe de 10 à 30 potentiels d’action par seconde, tandis que leur amplitude reste comparable. Cela illustre un codage de l’intensité par la fréquence des potentiels d’action dans les conditions de l’expérience."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un stimulus active une fibre sensitive. Un potentiel d’action arrive ensuite à une terminaison présynaptique, puis une réponse est observée dans la cellule suivante.\n1. Nomme les principales phases d’un potentiel d’action après le repos.\n2. Explique comment une augmentation de l’intensité du stimulus peut être codée dans la fibre.\n3. Décris les étapes de la transmission dans une synapse chimique.\n4. La réponse de la cellule postsynaptique conduit-elle toujours à un nouveau potentiel d’action ?\n5. Distingue ce qui se propage le long de la fibre de ce qui traverse la fente synaptique.",
        correction: "1. On observe une dépolarisation, puis une repolarisation, parfois suivie d’une hyperpolarisation transitoire avant le retour vers le repos.\n2. Une intensité plus élevée peut augmenter la fréquence des potentiels d’action, dont l’amplitude reste généralement comparable dans une fibre donnée.\n3. Le potentiel d’action arrive à la terminaison ; l’entrée de Ca²⁺ favorise la libération du neurotransmetteur. Celui-ci traverse la fente et se fixe sur des récepteurs postsynaptiques.\n4. Non. La réponse peut être excitatrice ou inhibitrice ; un potentiel d’action n’apparaît que si les conditions de déclenchement sont réunies.\n5. Le potentiel d’action se propage le long de la fibre. Dans une synapse chimique, un neurotransmetteur traverse la fente synaptique."
      }
    ]
  }
]);
