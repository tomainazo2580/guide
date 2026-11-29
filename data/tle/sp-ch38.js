enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch38",
    titre: "Chapitre 38 : Sécurité et démarche expérimentale",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch38-l1",
        titre: "Leçon 1 : Prévenir les risques au laboratoire",
        blocs: [
          {
            type: "introduction",
            titre: "La sécurité fait partie de la démarche scientifique",
            texte: "Une expérience doit être préparée avant de commencer. Il faut identifier les dangers, choisir le matériel approprié et suivre les consignes du laboratoire. Une équation chimique ou un schéma ne constitue pas à lui seul un protocole sûr."
          },
          {
            type: "definition",
            titre: "Danger et risque",
            texte: "Un danger est une propriété ou une situation susceptible de causer un dommage : un produit corrosif ou une source électrique, par exemple.\nLe risque dépend du danger et des conditions d’exposition : quantité, durée, matériel utilisé et protections disponibles."
          },
          {
            type: "tableau",
            titre: "Exemples de dangers et de précautions",
            entetes: ["Danger", "Précaution générale"],
            lignes: [
              ["Produit corrosif ou irritant", "Porter les protections prescrites et éviter toute projection ou tout contact"],
              ["Produit inflammable", "Éloigner les sources d’inflammation et suivre le protocole"],
              ["Vapeurs dangereuses", "Utiliser les dispositifs de protection et de ventilation prescrits"],
              ["Chauffage", "Utiliser le matériel adapté et prévenir les brûlures"],
              ["Électricité", "Couper l’alimentation avant de modifier le circuit"]
            ]
          },
          {
            type: "texte",
            titre: "Étiquette et pictogrammes",
            texte: "Avant d’utiliser un produit, lire son étiquette et les consignes associées. Les pictogrammes signalent notamment des dangers d’inflammabilité, de corrosion, de toxicité ou de danger pour l’environnement.\nUn pictogramme ne remplace pas la lecture complète des informations de sécurité et du protocole."
          },
          {
            type: "schema",
            titre: "Avant de manipuler",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 150' role='img' aria-label='Lire les consignes, identifier les dangers et préparer les protections'><rect width='700' height='150' fill='white'/><rect x='15' y='35' width='185' height='70' rx='8' fill='#e6f3ff' stroke='#467'/><text x='30' y='65' font-size='16'>Lire le protocole</text><text x='30' y='88' font-size='16'>et les étiquettes</text><path d='M205 70 L240 70' stroke='#333' stroke-width='2'/><path d='M230 64 L242 70 L230 76' fill='none' stroke='#333' stroke-width='2'/><rect x='245' y='35' width='185' height='70' rx='8' fill='#fff0dc' stroke='#a65'/><text x='260' y='65' font-size='16'>Identifier</text><text x='260' y='88' font-size='16'>les dangers</text><path d='M435 70 L470 70' stroke='#333' stroke-width='2'/><path d='M460 64 L472 70 L460 76' fill='none' stroke='#333' stroke-width='2'/><rect x='475' y='35' width='205' height='70' rx='8' fill='#e9f7e9' stroke='#476'/><text x='490' y='65' font-size='16'>Préparer matériel</text><text x='490' y='88' font-size='16'>et protections</text></svg>",
            legende: "Ces étapes précèdent toute manipulation. En cas de doute, demander au responsable du laboratoire."
          },
          {
            type: "methode",
            titre: "Règles de base",
            texte: "Porter les équipements prescrits, notamment lunettes et blouse lorsque le protocole l’exige ; attacher les cheveux longs. Ne pas manger ni boire au laboratoire, ne jamais goûter les produits et ne jamais pipeter à la bouche.\nGarder la paillasse dégagée, étiqueter les récipients et suivre les consignes de collecte des déchets."
          },
          {
            type: "remarque",
            titre: "En cas d’incident",
            texte: "Prévenir immédiatement le responsable et suivre les procédures d’urgence de l’établissement. Ne pas chercher à gérer seul un déversement, une projection ou un départ de feu sans formation ni consignes adaptées."
          }
        ]
      },

      {
        id: "tle-sp-ch38-l2",
        titre: "Leçon 2 : Matériel et gestes expérimentaux",
        blocs: [
          {
            type: "introduction",
            titre: "Choisir un matériel adapté",
            texte: "Le choix du matériel dépend de la grandeur à mesurer et de la précision recherchée. Un bécher sert surtout à contenir ou mélanger ; ses graduations ne remplacent pas celles d’une verrerie jaugée pour une mesure précise."
          },
          {
            type: "tableau",
            titre: "Quelques instruments",
            entetes: ["Matériel", "Utilisation principale"],
            lignes: [
              ["Balance", "Mesurer une masse"],
              ["Éprouvette graduée", "Mesurer un volume avec une précision modérée"],
              ["Pipette jaugée avec propipette", "Prélever un volume fixé avec précision"],
              ["Fiole jaugée", "Préparer un volume final précis de solution"],
              ["Burette graduée", "Verser et mesurer progressivement un volume, notamment lors d’un titrage"],
              ["pH-mètre", "Mesurer le pH après étalonnage adapté"]
            ]
          },
          {
            type: "schema",
            titre: "Verrerie de mesure",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 230' role='img' aria-label='Éprouvette, pipette, fiole jaugée et burette'><rect width='720' height='230' fill='white'/><rect x='55' y='35' width='42' height='145' fill='#e3f4ff' stroke='#333' stroke-width='2'/><line x1='45' y1='180' x2='107' y2='180' stroke='#333' stroke-width='3'/><line x1='75' y1='25' x2='75' y2='175' stroke='#777' stroke-dasharray='2 8'/><text x='20' y='215' font-size='15'>Éprouvette</text><line x1='230' y1='25' x2='230' y2='80' stroke='#333' stroke-width='3'/><ellipse cx='230' cy='105' rx='17' ry='25' fill='#e3f4ff' stroke='#333' stroke-width='2'/><line x1='230' y1='130' x2='230' y2='180' stroke='#333' stroke-width='3'/><text x='190' y='215' font-size='15'>Pipette jaugée</text><path d='M375 25 L375 90 C375 110 345 125 345 160 C345 185 365 190 390 190 C415 190 435 185 435 160 C435 125 405 110 405 90 L405 25' fill='none' stroke='#333' stroke-width='2'/><line x1='370' y1='65' x2='410' y2='65' stroke='#a33' stroke-width='2'/><text x='350' y='215' font-size='15'>Fiole jaugée</text><rect x='555' y='25' width='25' height='135' fill='#e3f4ff' stroke='#333' stroke-width='2'/><line x1='567' y1='160' x2='567' y2='190' stroke='#333' stroke-width='2'/><line x1='552' y1='175' x2='582' y2='175' stroke='#333' stroke-width='2'/><text x='530' y='215' font-size='15'>Burette</text></svg>",
            legende: "Représentations simplifiées : la verrerie jaugée porte des indications de volume et de conditions d’utilisation."
          },
          {
            type: "methode",
            titre: "Préparer une solution par dissolution",
            texte: "1. Calculer puis peser la masse de solide nécessaire.\n2. Transférer quantitativement le solide dans une fiole jaugée, en recueillant les eaux de rinçage dans la fiole.\n3. Ajouter une partie de l’eau distillée et agiter jusqu’à dissolution complète.\n4. Si nécessaire, laisser revenir à la température appropriée, puis compléter au trait de jauge.\n5. Boucher, homogénéiser par retournements et étiqueter."
          },
          {
            type: "methode",
            titre: "Réaliser une dilution",
            texte: "Prélever le volume calculé de solution mère avec une pipette adaptée et une propipette. Le transférer dans une fiole jaugée de volume final approprié, compléter avec le solvant jusqu’au trait, boucher et homogénéiser.\nPour un ménisque concave, lire le bas du ménisque à hauteur des yeux. Suivre le protocole particulier lorsque les produits présentent des risques."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre les volumes",
            texte: "Dans une fiole jaugée, le trait indique le volume final de solution. Ce n’est pas le volume d’eau à ajouter avant d’introduire le soluté ou la solution mère."
          }
        ]
      },

      {
        id: "tle-sp-ch38-l3",
        titre: "Leçon 3 : Construire une démarche expérimentale",
        blocs: [
          {
            type: "introduction",
            titre: "De la question à la conclusion",
            texte: "Une expérience répond à une question précise. Elle permet de confronter une hypothèse à des observations, à condition de contrôler les paramètres importants et d’utiliser des mesures adaptées."
          },
          {
            type: "definition",
            titre: "Hypothèse et protocole",
            texte: "Une hypothèse est une proposition que l’expérience doit permettre de confronter aux observations. Un protocole décrit les opérations, le matériel, les conditions et les mesures prévues."
          },
          {
            type: "methode",
            titre: "Étapes de la démarche",
            texte: "1. Formuler la question.\n2. Proposer une hypothèse testable.\n3. Identifier la grandeur que l’on fait varier, celle que l’on mesure et les conditions à maintenir constantes.\n4. Prévoir un protocole sûr et, si nécessaire, un témoin ou une référence.\n5. Réaliser les mesures, noter les résultats et leurs unités.\n6. Traiter les données et conclure en tenant compte des limites de l’expérience."
          },
          {
            type: "schema",
            titre: "Cycle d’une démarche expérimentale",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 180' role='img' aria-label='Question, hypothèse, expérience, résultats et conclusion'><rect width='720' height='180' fill='white'/><rect x='10' y='55' width='120' height='55' rx='7' fill='#e6f3ff' stroke='#467'/><text x='28' y='88' font-size='15'>Question</text><path d='M135 82 L165 82' stroke='#333' stroke-width='2'/><path d='M155 76 L167 82 L155 88' fill='none' stroke='#333' stroke-width='2'/><rect x='170' y='55' width='120' height='55' rx='7' fill='#fff0dc' stroke='#a65'/><text x='185' y='88' font-size='15'>Hypothèse</text><path d='M295 82 L325 82' stroke='#333' stroke-width='2'/><path d='M315 76 L327 82 L315 88' fill='none' stroke='#333' stroke-width='2'/><rect x='330' y='55' width='120' height='55' rx='7' fill='#e9f7e9' stroke='#476'/><text x='342' y='88' font-size='15'>Expérience</text><path d='M455 82 L485 82' stroke='#333' stroke-width='2'/><path d='M475 76 L487 82 L475 88' fill='none' stroke='#333' stroke-width='2'/><rect x='490' y='55' width='100' height='55' rx='7' fill='#f3eaff' stroke='#758'/><text x='500' y='88' font-size='15'>Résultats</text><path d='M595 82 L620 82' stroke='#333' stroke-width='2'/><path d='M610 76 L622 82 L610 88' fill='none' stroke='#333' stroke-width='2'/><text x='625' y='88' font-size='15'>Conclusion</text></svg>",
            legende: "Une conclusion peut conduire à modifier l’hypothèse ou à proposer une nouvelle expérience."
          },
          {
            type: "exemple",
            titre: "Étudier une dilution",
            texte: "Question : comment évolue la concentration d’une solution mère lorsqu’on la dilue ?\nHypothèse : si la quantité de soluté du prélèvement est conservée, la concentration diminue lorsque le volume final augmente.\nOn compare des solutions préparées selon un protocole adapté et l’on mesure leur concentration par une méthode appropriée. Il faut garder les conditions de mesure comparables."
          },
          {
            type: "remarque",
            titre: "Le rôle d’un témoin",
            texte: "Un témoin aide à interpréter un résultat par comparaison. Sa nature dépend de la question étudiée : il peut par exemple vérifier l’effet d’un réactif ou servir de référence connue."
          }
        ]
      },

      {
        id: "tle-sp-ch38-l4",
        titre: "Leçon 4 : Mesures, incertitudes et compte rendu",
        blocs: [
          {
            type: "introduction",
            titre: "Une mesure n’est jamais parfaitement exacte",
            texte: "Toute mesure comporte une incertitude liée notamment à l’instrument, à la méthode, aux conditions et à la lecture. Répéter une mesure et examiner la dispersion des résultats peut aider à évaluer sa variabilité."
          },
          {
            type: "definition",
            titre: "Présenter une mesure",
            texte: "Une mesure peut être présentée sous la forme x = valeur ± incertitude, avec son unité et, si nécessaire, les conditions de mesure. L’incertitude indique un intervalle associé au résultat selon la méthode d’évaluation retenue ; elle ne garantit pas à elle seule l’absence d’erreur."
          },
          {
            type: "exemple",
            titre: "Lire une écriture",
            texte: "Une longueur donnée par L = (12,4 ± 0,1) cm signifie que la valeur retenue est 12,4 cm et que l’incertitude associée est 0,1 cm, selon la méthode précisée. La valeur et l’incertitude sont exprimées dans la même unité."
          },
          {
            type: "texte",
            titre: "Chiffres significatifs",
            texte: "Un résultat ne doit pas donner une précision artificielle. On arrondit généralement la valeur au même rang décimal que son incertitude. Dans un calcul sans incertitude explicitée, on adapte le nombre de chiffres significatifs à la précision des données."
          },
          {
            type: "methode",
            titre: "Tracer et exploiter un graphique",
            texte: "1. Choisir les axes et indiquer pour chacun la grandeur et son unité.\n2. Choisir une échelle régulière qui utilise suffisamment l’espace disponible.\n3. Placer les points expérimentaux.\n4. Tracer une courbe ou une droite d’ajustement adaptée : elle ne passe pas nécessairement par tous les points.\n5. Lire ou calculer les grandeurs demandées, sans extrapoler loin du domaine étudié sans justification."
          },
          {
            type: "methode",
            titre: "Rédiger un compte rendu",
            texte: "Présenter la question et l’objectif, les principes et le protocole, les observations et mesures, puis les calculs ou graphiques. Terminer par une conclusion qui répond à la question et mentionne les limites ou incertitudes utiles.\nUne observation et son interprétation doivent rester distinctes."
          },
          {
            type: "exemple",
            titre: "Observation et interprétation",
            texte: "Observation : « Un précipité blanc apparaît après ajout du réactif. »\nInterprétation : « Ce résultat est compatible avec la présence de l’ion recherché, sous réserve des conditions du test et des espèces interférentes. »"
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle différence fait-on entre un danger et un risque ?",
        correction: "Le danger est une propriété ou une situation susceptible de causer un dommage. Le risque dépend du danger et des conditions d’exposition."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pourquoi ne faut-il jamais pipeter à la bouche ?",
        correction: "Cela peut entraîner l’ingestion ou l’inhalation d’un produit dangereux. On utilise une propipette ou un dispositif adapté."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel matériel utilise-t-on pour préparer précisément un volume final fixé de solution ?",
        correction: "On utilise une fiole jaugée du volume final souhaité, en suivant les conditions d’utilisation indiquées."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que faut-il faire avant de modifier les branchements d’un circuit électrique ?",
        correction: "Il faut couper l’alimentation, puis suivre les consignes de sécurité du laboratoire."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel est le rôle général d’un témoin expérimental ?",
        correction: "Un témoin sert de comparaison pour aider à interpréter les résultats. Sa composition dépend de la question étudiée."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On veut préparer 100 mL de solution en dissolvant un solide. Pourquoi ne suffit-il pas de mélanger le solide avec 100 mL d’eau ?",
        correction: "Le volume demandé est celui de la solution finale. Après ajout du solide, le volume du mélange n’est pas nécessairement égal au volume d’eau initial. On dissout le solide puis on ajuste au trait dans une fiole jaugée de 100 mL."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour préparer une dilution, quel matériel permet de prélever précisément un volume fixé de solution mère et quel matériel permet d’ajuster le volume final ?",
        correction: "On prélève le volume fixé avec une pipette jaugée et une propipette. On ajuste le volume final dans une fiole jaugée adaptée."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On souhaite étudier l’influence de la température sur la durée d’un phénomène. Identifier la grandeur que l’on fait varier, celle que l’on mesure et une condition à maintenir comparable.",
        correction: "La grandeur que l’on fait varier est la température. On mesure la durée du phénomène. Il faut garder comparables les autres conditions pertinentes, par exemple les quantités de matière ou le matériel utilisé, selon l’expérience."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une mesure est notée m = (5,20 ± 0,05) g. Donner la valeur retenue et l’incertitude associée.",
        correction: "La valeur retenue est 5,20 g et l’incertitude associée est 0,05 g. Les deux sont exprimées dans la même unité."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Distinguer l’observation et l’interprétation dans les phrases : « Une coloration bleue apparaît » et « Le test est compatible avec la présence de l’espèce recherchée ».",
        correction: "« Une coloration bleue apparaît » est l’observation. « Le test est compatible avec la présence de l’espèce recherchée » est l’interprétation."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Citer trois éléments à inscrire sur les axes d’un graphique expérimental.",
        correction: "Pour chaque axe, on indique la grandeur représentée et son unité. On choisit aussi une échelle régulière avec des graduations lisibles."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Lors d’un titrage, la lecture initiale de la burette est 0,30 mL et la lecture finale est 18,45 mL. Calculer le volume versé et expliquer une précaution de lecture.",
        correction: "Le volume versé vaut 18,45 − 0,30 = 18,15 mL. Les lectures doivent être faites à hauteur des yeux, en suivant la convention adaptée au ménisque et à la burette utilisée."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Trois mesures d’une durée sont 2,1 s, 2,2 s et 2,0 s. Calculer leur moyenne. Cette moyenne prouve-t-elle l’absence d’erreur systématique ?",
        correction: "La moyenne est (2,1 + 2,2 + 2,0) / 3 = 2,1 s. Non : des mesures proches peuvent toutes être décalées par une erreur systématique, par exemple un instrument mal réglé."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : on souhaite vérifier qu’une dilution par 5 divise approximativement la concentration d’une solution par 5. On dispose d’une solution mère de concentration connue et d’une méthode adaptée pour mesurer la concentration. 1. Formuler une hypothèse. 2. Proposer les grandes étapes d’un protocole sûr avec du matériel jaugé, sans choisir de produit particulier. 3. Indiquer les résultats à comparer. 4. Donner deux limites ou précautions pour conclure.",
        correction: "1. Hypothèse : si le soluté n’est ni perdu ni transformé, la concentration de la solution fille est environ cinq fois plus faible que celle de la solution mère.\n2. Dans un laboratoire encadré, prélever un volume adapté de solution mère avec une pipette et une propipette. Le transférer dans une fiole jaugée de volume cinq fois plus grand, compléter au trait avec le solvant approprié, boucher et homogénéiser. Respecter les protections et le protocole du produit utilisé.\n3. Mesurer la concentration de la solution fille et la comparer à cMère / 5, en utilisant la même unité.\n4. Tenir compte de l’incertitude de mesure et de la précision de la verrerie. Vérifier aussi l’absence de perte ou de transformation du soluté et la validité de la méthode analytique."
      }
    ]
  }
]);
