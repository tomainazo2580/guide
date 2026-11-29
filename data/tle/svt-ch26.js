enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch26",
    titre: "Chapitre 26 : Réponse immunitaire, vaccination et mémoire",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch26-l1",
        titre: "Leçon 1 : La réponse immunitaire adaptative",

        blocs: [
          {
            type: "introduction",
            titre: "Rappel du chapitre précédent",
            texte: "L'immunité innée intervient rapidement et participe à l'activation de l'immunité adaptative. Cette dernière repose notamment sur des lymphocytes B et T capables d'une reconnaissance spécifique."
          },
          {
            type: "definition",
            titre: "Spécificité",
            texte: "La spécificité immunitaire est la capacité d'un récepteur ou d'un anticorps à reconnaître une structure particulière d'un antigène. Les lymphocytes possèdent des récepteurs de spécificités variées avant même la rencontre avec cet antigène."
          },
          {
            type: "texte",
            titre: "Sélection, multiplication et différenciation",
            texte: "Lorsqu'un antigène est reconnu, certains lymphocytes de spécificité adaptée peuvent être activés si les autres signaux nécessaires sont présents. Ils se multiplient : c'est l'expansion clonale. Une partie des cellules obtenues se différencie en cellules effectrices et une autre peut devenir des cellules mémoire."
          },
          {
            type: "texte",
            titre: "Réponse à médiation humorale",
            texte: "Dans la réponse humorale, les anticorps sont des acteurs importants. Des lymphocytes B activés se différencient en plasmocytes qui sécrètent des anticorps. Ces derniers peuvent se fixer à un antigène, neutraliser certains agents ou faciliter leur élimination."
          },
          {
            type: "texte",
            titre: "Réponse à médiation cellulaire",
            texte: "Dans la réponse à médiation cellulaire étudiée ici, les lymphocytes T cytotoxiques reconnaissent certaines cellules infectées présentant un fragment antigénique approprié associé à une molécule du CMH. Ils peuvent provoquer leur destruction. Les lymphocytes T auxiliaires participent à la coordination de différentes réponses."
          },
          {
            type: "schema",
            titre: "Deux modes d'action complémentaires",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 300' role='img' aria-label='Réponses humorale et cellulaire'><rect x='30' y='30' width='320' height='55' rx='8' fill='#e8f4ff' stroke='#22577a' stroke-width='2'/><text x='190' y='63' text-anchor='middle' font-size='18'>Lymphocyte B activé</text><rect x='410' y='30' width='320' height='55' rx='8' fill='#f8f0ff' stroke='#75518d' stroke-width='2'/><text x='570' y='63' text-anchor='middle' font-size='18'>Lymphocyte T activé</text><path d='M190 85 V115 M570 85 V115 M190 175 V205 M570 175 V205' stroke='#333' stroke-width='3'/><path d='M190 115 l-6 -10 h12 Z M570 115 l-6 -10 h12 Z M190 205 l-6 -10 h12 Z M570 205 l-6 -10 h12 Z' fill='#333'/><rect x='30' y='120' width='320' height='55' rx='8' fill='#e9f8e8' stroke='#3a7d44'/><text x='190' y='153' text-anchor='middle' font-size='17'>Plasmocyte → anticorps</text><rect x='410' y='120' width='320' height='55' rx='8' fill='#ffe9e9' stroke='#a43c3c'/><text x='570' y='153' text-anchor='middle' font-size='17'>Lymphocyte T cytotoxique</text><rect x='30' y='210' width='320' height='65' rx='8' fill='#fff3d6' stroke='#a86a00'/><text x='190' y='238' text-anchor='middle' font-size='16'>Fixation à l'antigène :</text><text x='190' y='260' text-anchor='middle' font-size='15'>neutralisation ou élimination facilitée</text><rect x='410' y='210' width='320' height='65' rx='8' fill='#fff3d6' stroke='#a86a00'/><text x='570' y='238' text-anchor='middle' font-size='16'>Reconnaissance et destruction</text><text x='570' y='260' text-anchor='middle' font-size='15'>de cellules infectées adaptées</text></svg>",
            legende: "Modèle simplifié : les deux réponses peuvent coopérer et leur activation exige des signaux appropriés."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre",
            texte: "Un anticorps se fixe à une structure antigénique ; il ne détruit pas nécessairement seul l'agent qui la porte. Un lymphocyte T cytotoxique agit sur une cellule cible ; il ne sécrète pas d'anticorps."
          }
        ]
      },

      {
        id: "tle-svt-ch26-l2",
        titre: "Leçon 2 : La mémoire immunitaire",

        blocs: [
          {
            type: "introduction",
            titre: "Une réponse modifiée par le premier contact",
            texte: "Après une première exposition à un antigène, des lymphocytes mémoire peuvent persister. Un nouveau contact avec le même antigène peut déclencher une réponse plus rapide et plus importante."
          },
          {
            type: "definition",
            titre: "Réponse primaire et réponse secondaire",
            texte: "La réponse primaire est la réponse adaptative observée lors d'un premier contact avec un antigène. La réponse secondaire est celle observée lors d'un contact ultérieur avec cet antigène chez un organisme ayant développé une mémoire."
          },
          {
            type: "schema",
            titre: "Réponses primaire et secondaire : modèle qualitatif",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 350' role='img' aria-label='Courbe qualitative de la quantité d'anticorps après deux contacts avec le même antigène'><rect width='760' height='350' fill='#fffdf8'/><path d='M90 285 H710 M90 285 V40' stroke='#333' stroke-width='3'/><path d='M710 285 l-12 -6 v12 Z M90 40 l-6 12 h12 Z' fill='#333'/><text x='400' y='330' text-anchor='middle' font-size='16'>Temps</text><text x='28' y='165' text-anchor='middle' font-size='15' transform='rotate(-90 28 165)'>Quantité d'anticorps</text><path d='M90 280 L155 280 C175 280 185 235 215 225 C250 215 270 275 320 280 L425 280 C440 280 450 110 500 70 C560 30 605 165 650 225 C670 250 690 265 710 270' fill='none' stroke='#22577a' stroke-width='4'/><path d='M155 300 V280 M425 300 V280' stroke='#a43c3c' stroke-width='3'/><text x='155' y='319' text-anchor='middle' font-size='14'>1er contact</text><text x='425' y='319' text-anchor='middle' font-size='14'>2e contact</text><text x='230' y='195' text-anchor='middle' font-size='15'>Réponse primaire</text><text x='535' y='55' text-anchor='middle' font-size='15'>Réponse secondaire</text></svg>",
            legende: "Courbe qualitative et non chiffrée pour deux contacts avec le même antigène. Les délais et l'intensité réels varient selon l'antigène et la personne."
          },
          {
            type: "texte",
            titre: "Pourquoi la réponse change",
            texte: "Lors du premier contact, des lymphocytes spécifiques sont activés et certains deviennent des cellules mémoire. Lors d'un contact ultérieur avec le même antigène, ces cellules peuvent être réactivées plus rapidement et contribuer à une réponse plus efficace."
          },
          {
            type: "remarque",
            titre: "Mémoire ne signifie pas protection absolue",
            texte: "La mémoire immunitaire ne garantit pas une protection totale ou permanente. Son efficacité dépend notamment de l'agent, de ses éventuelles modifications, du temps écoulé et de l'état immunitaire de la personne."
          },
          {
            type: "methode",
            titre: "Lire une courbe de réponse immunitaire",
            texte: "1. Identifier ce qui est mesuré et les unités éventuelles.\n2. Repérer les dates des contacts avec l'antigène.\n3. Comparer le délai d'apparition, l'intensité et la durée des réponses.\n4. Relier une réponse secondaire plus rapide à l'existence de cellules mémoire.\n5. Ne pas attribuer la différence à la mémoire sans vérifier que les conditions de comparaison sont adaptées."
          }
        ]
      },

      {
        id: "tle-svt-ch26-l3",
        titre: "Leçon 3 : Vaccination et protection",

        blocs: [
          {
            type: "definition",
            titre: "Vaccination",
            texte: "La vaccination consiste à administrer une préparation destinée à entraîner le système immunitaire à reconnaître un agent ou certains de ses composants. Elle vise à obtenir une protection contre une maladie, notamment grâce à la mémoire immunitaire, sans devoir subir la maladie elle-même."
          },
          {
            type: "texte",
            titre: "Des vaccins de différentes sortes",
            texte: "Selon le vaccin, la préparation peut notamment contenir un agent atténué, un agent inactivé, une partie de l'agent ou des instructions permettant aux cellules de produire un antigène. Les vaccins sont évalués avant leur utilisation et leur sécurité continue d'être surveillée."
          },
          {
            type: "texte",
            titre: "Principe de la protection",
            texte: "Après la vaccination, une réponse immunitaire peut produire des anticorps et des cellules mémoire. Lors d'une exposition ultérieure à l'agent, ces éléments contribuent à une défense plus rapide. Selon le vaccin et la maladie, la vaccination peut surtout réduire le risque de maladie grave, et parfois aussi réduire l'infection ou la transmission."
          },
          {
            type: "schema",
            titre: "Principe de la vaccination",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 300' role='img' aria-label='Vaccination, réponse immunitaire, mémoire et contact ultérieur'><rect x='20' y='35' width='200' height='75' rx='8' fill='#e8f4ff' stroke='#22577a'/><text x='120' y='65' text-anchor='middle' font-size='17'>Vaccination</text><text x='120' y='88' text-anchor='middle' font-size='14'>présentation d'antigène</text><rect x='280' y='35' width='200' height='75' rx='8' fill='#fff3d6' stroke='#a86a00'/><text x='380' y='65' text-anchor='middle' font-size='17'>Réponse adaptative</text><text x='380' y='88' text-anchor='middle' font-size='14'>anticorps et cellules mémoire</text><rect x='540' y='35' width='200' height='75' rx='8' fill='#e9f8e8' stroke='#3a7d44'/><text x='640' y='65' text-anchor='middle' font-size='17'>Mémoire</text><text x='640' y='88' text-anchor='middle' font-size='14'>persistance variable</text><path d='M220 72 H280 M480 72 H540 M640 110 V165' stroke='#333' stroke-width='3'/><path d='M280 72 l-12 -6 v12 Z M540 72 l-12 -6 v12 Z M640 165 l-6 -12 h12 Z' fill='#333'/><rect x='400' y='170' width='340' height='80' rx='8' fill='#f8f0ff' stroke='#75518d'/><text x='570' y='199' text-anchor='middle' font-size='16'>Contact ultérieur avec l'agent</text><text x='570' y='223' text-anchor='middle' font-size='15'>→ réponse généralement plus rapide</text></svg>",
            legende: "Le schéma représente le principe général. La protection n'est ni immédiate ni absolue et varie selon les vaccins et les personnes."
          },
          {
            type: "texte",
            titre: "Doses et rappels",
            texte: "Selon le vaccin, plusieurs doses peuvent être nécessaires pour construire ou entretenir une protection satisfaisante. Les calendriers et les indications dépendent notamment de l'âge, des risques et des recommandations sanitaires en vigueur."
          },
          {
            type: "remarque",
            titre: "Protection collective",
            texte: "Lorsqu'un vaccin réduit suffisamment la transmission et qu'une part suffisante de la population est protégée, la circulation de l'agent peut diminuer. Cela peut protéger indirectement certaines personnes non protégées. Cet effet dépend de la maladie, du vaccin et de la couverture vaccinale : il n'est pas garanti pour tous les vaccins."
          }
        ]
      },

      {
        id: "tle-svt-ch26-l4",
        titre: "Leçon 4 : Prévention, sérothérapie et analyse de données",

        blocs: [
          {
            type: "definition",
            titre: "Sérothérapie",
            texte: "La sérothérapie consiste à administrer des anticorps déjà formés. Elle peut procurer une protection ou une action immédiate contre une cible donnée, mais généralement temporaire. Elle ne crée pas à elle seule la même mémoire immunitaire qu'une vaccination."
          },
          {
            type: "tableau",
            titre: "Vaccination et administration d'anticorps",
            entetes: ["Critère", "Vaccination", "Sérothérapie"],
            lignes: [
              ["Ce qui est administré", "Une préparation destinée à déclencher une réponse immunitaire", "Des anticorps déjà formés"],
              ["Délai", "La réponse protectrice demande généralement du temps", "Action possible rapidement après administration"],
              ["Mémoire propre", "Peut induire une mémoire immunitaire", "Ne crée pas à elle seule une mémoire durable comparable"],
              ["Durée", "Variable ; des rappels peuvent être nécessaires", "Généralement temporaire"]
            ]
          },
          {
            type: "texte",
            titre: "Des moyens complémentaires",
            texte: "Selon la maladie et la situation, la prévention peut associer vaccination, hygiène, protection contre les vecteurs ou autres mesures adaptées. La prise en charge d'une infection relève des professionnels de santé."
          },
          {
            type: "remarque",
            titre: "Antibiotiques et virus",
            texte: "Les antibiotiques agissent contre certaines bactéries ; ils ne détruisent pas les virus. Leur utilisation inutile favorise notamment l'apparition et la diffusion de résistances bactériennes. Ils doivent être utilisés selon les indications d'un professionnel de santé."
          },
          {
            type: "methode",
            titre: "Comparer deux groupes",
            texte: "1. Vérifier les effectifs et les conditions de comparaison des groupes.\n2. Calculer la proportion de personnes concernées dans chaque groupe : nombre de cas ÷ effectif.\n3. Comparer les proportions plutôt que les nombres seuls si les effectifs diffèrent.\n4. Chercher les autres facteurs pouvant influencer le résultat.\n5. Conclure dans les limites des données ; une différence observée ne prouve pas toujours à elle seule une relation de cause à effet."
          },
          {
            type: "exemple",
            titre: "Calcul de proportions",
            texte: "Dans une étude fictive, 8 personnes sur 200 dans le groupe A et 15 personnes sur 150 dans le groupe B présentent une maladie.\n\nGroupe A : 8 ÷ 200 = 0,04, soit 4 %.\nGroupe B : 15 ÷ 150 = 0,10, soit 10 %.\n\nLa proportion observée est plus faible dans le groupe A. Pour expliquer cette différence, il faut aussi étudier la comparabilité des groupes et les conditions de l'étude."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle cellule sécrète les anticorps ? De quel type de lymphocyte provient-elle ?",
        correction: "Le plasmocyte sécrète des anticorps. Il provient de la différenciation d'un lymphocyte B activé."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel est le rôle d'un lymphocyte T cytotoxique dans la réponse étudiée ?",
        correction: "Il peut reconnaître et détruire une cellule infectée présentant le fragment antigénique approprié associé à une molécule du CMH."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définis la mémoire immunitaire en citant un acteur.",
        correction: "La mémoire immunitaire correspond à la persistance d'éléments issus d'une première réponse, permettant généralement une réponse ultérieure plus rapide. Des lymphocytes B ou T mémoire y participent."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu'appelle-t-on réponse primaire ?",
        correction: "La réponse primaire est la réponse immunitaire adaptative observée lors d'un premier contact avec un antigène."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel est le principe général de la vaccination ?",
        correction: "La vaccination présente à l'organisme un agent, un composant ou une information permettant de produire un antigène afin de déclencher une réponse immunitaire et de favoriser une protection, notamment grâce à la mémoire."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Les antibiotiques détruisent-ils les virus ?",
        correction: "Non. Les antibiotiques agissent contre certaines bactéries ; ils ne détruisent pas les virus."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Compare généralement les réponses primaire et secondaire au même antigène.",
        correction: "Lors d'un nouveau contact, la réponse secondaire est généralement plus rapide et peut être plus intense grâce aux cellules mémoire formées après le premier contact. L'importance et la durée de cette différence varient selon la situation."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Explique pourquoi une personne vaccinée peut malgré tout tomber malade.",
        correction: "La vaccination ne garantit pas une protection absolue. Son efficacité dépend notamment du vaccin, de l'agent, du temps écoulé et de la réponse de la personne. Certains vaccins réduisent surtout le risque de forme grave sans empêcher toutes les infections."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Distingue vaccination et sérothérapie selon ce qui est administré et le délai d'action.",
        correction: "La vaccination administre une préparation destinée à déclencher une réponse immunitaire ; la protection demande généralement du temps à se développer. La sérothérapie administre des anticorps déjà formés, qui peuvent agir rapidement, mais dont l'effet est généralement temporaire."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi des rappels vaccinaux peuvent-ils être nécessaires ?",
        correction: "La protection immunitaire peut diminuer avec le temps ou un schéma vaccinal peut nécessiter plusieurs doses. Selon le vaccin, un rappel aide à construire ou à entretenir une protection adaptée."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un groupe fictif, 12 personnes sur 300 présentent une maladie. Calcule la proportion correspondante en pourcentage.",
        correction: "Proportion = 12 ÷ 300 = 0,04, soit 4 %."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans une étude fictive, 10 personnes sur 250 du groupe A et 18 personnes sur 300 du groupe B présentent une maladie. Calcule et compare les proportions.",
        correction: "Groupe A : 10 ÷ 250 = 0,04, soit 4 %. Groupe B : 18 ÷ 300 = 0,06, soit 6 %. La proportion observée est plus faible dans le groupe A, de 2 points de pourcentage. Les données seules ne suffisent pas à expliquer la cause de cette différence."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une courbe montre qu'après un second contact avec le même antigène, la quantité d'anticorps augmente plus vite et atteint un maximum plus élevé qu'après le premier contact. Décris le résultat et propose une explication.",
        correction: "La réponse observée après le second contact est plus rapide et plus intense. Une explication compatible est la présence de lymphocytes mémoire formés après le premier contact, capables de participer rapidement à la production d'anticorps lors du second. Il faut toutefois vérifier que les conditions de comparaison sont adaptées."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une personne reçoit un vaccin, puis rencontre plus tard l'agent visé. Explique les étapes possibles depuis la vaccination jusqu'à la réponse ultérieure. Précise une limite de la protection.",
        correction: "Le vaccin présente un antigène ou permet sa production. Des lymphocytes spécifiques peuvent être activés, se multiplier et se différencier ; des anticorps et des cellules mémoire peuvent être formés. Lors d'un contact ultérieur avec l'agent, les cellules mémoire contribuent généralement à une réponse plus rapide. La protection n'est cependant pas absolue : une infection ou une maladie reste possible selon le vaccin, l'agent et la personne."
      }
    ]
  }
]);
