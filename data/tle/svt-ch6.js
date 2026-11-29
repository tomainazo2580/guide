enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch6",
    titre: "Chapitre 6 : Mutations et diversité génétique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch6-l1",
        titre: "Leçon 1 : Comprendre les mutations",
        blocs: [
          {
            type: "introduction",
            titre: "D’où viennent de nouveaux allèles ?",
            texte: "La réplication et les divisions cellulaires transmettent généralement fidèlement l’information génétique. Cependant, la séquence de l’ADN peut parfois être modifiée : une mutation apparaît. Les mutations constituent une source de nouveaux allèles et contribuent ainsi à la diversité génétique."
          },
          {
            type: "definition",
            titre: "Mutation et allèle",
            texte: "Une mutation est une modification durable de la séquence de l’ADN. Un allèle est une version d’un gène. Une mutation touchant un gène peut créer un nouvel allèle de ce gène."
          },
          {
            type: "texte",
            titre: "Trois types de modifications de séquence",
            texte: "Une substitution remplace un nucléotide par un autre. Une insertion ajoute un ou plusieurs nucléotides. Une délétion retire un ou plusieurs nucléotides. Ces modifications peuvent toucher une région codante, une région régulatrice ou une autre partie de l’ADN."
          },
          {
            type: "schema",
            titre: "Substitution, insertion et délétion",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='Exemples de substitution, insertion et délétion dans une séquence ADN'><text x='25' y='45' font-size='17'>Séquence initiale</text><text x='280' y='45' font-size='20' font-family='monospace'>5′–A T G C C A–3′</text><text x='25' y='100' font-size='17'>Substitution</text><text x='280' y='100' font-size='20' font-family='monospace'>5′–A T G <tspan fill='#dc2626'>T</tspan> C A–3′</text><text x='25' y='150' font-size='17'>Insertion</text><text x='280' y='150' font-size='20' font-family='monospace'>5′–A T G <tspan fill='#16a34a'>A</tspan> C C A–3′</text><text x='25' y='200' font-size='17'>Délétion</text><text x='280' y='200' font-size='20' font-family='monospace'>5′–A T G C A–3′</text><text x='25' y='235' font-size='13'>Les séquences sont représentées sur un seul brin, de façon simplifiée.</text></svg>",
            legende: "Dans ces exemples, un C est remplacé par T, un A est ajouté ou un C est retiré. La position précise de la délétion parmi les deux C voisins ne peut pas être distinguée à partir de ces seules séquences."
          },
          {
            type: "remarque",
            titre: "Échelle de l’étude",
            texte: "Ce chapitre étudie surtout les petites modifications de séquence. Il existe aussi des modifications portant sur de grands fragments de chromosomes. Une anomalie du nombre de chromosomes relève d’un autre type de modification génétique et ne doit pas être confondue avec une substitution."
          },
          {
            type: "exemple",
            titre: "Identifier une substitution",
            texte: "Séquence initiale : 5′–ATG CCA–3′.\nSéquence modifiée : 5′–ATG CTA–3′.\nUn C a été remplacé par un T : il s’agit d’une substitution. La longueur du fragment reste inchangée."
          }
        ]
      },

      {
        id: "tle-svt-ch6-l2",
        titre: "Leçon 2 : Origine, réparation et transmission",
        blocs: [
          {
            type: "texte",
            titre: "Apparition d’une mutation",
            texte: "Une mutation peut apparaître spontanément, par exemple à la suite d’une erreur de réplication ou d’une modification chimique de l’ADN. Des agents mutagènes augmentent la probabilité de certaines mutations. Leur action ne signifie pas qu’une mutation précise apparaîtra à chaque exposition."
          },
          {
            type: "tableau",
            titre: "Exemples d’agents mutagènes",
            entetes: ["Agent", "Exemple d’effet ou de contexte"],
            lignes: [
              ["Rayonnements ultraviolets", "Ils peuvent provoquer des lésions de l’ADN ; une exposition excessive augmente notamment le risque de cancers de la peau."],
              ["Rayonnements ionisants", "Ils peuvent provoquer diverses lésions de l’ADN, dont des cassures."],
              ["Certaines substances chimiques", "Certaines molécules peuvent modifier l’ADN ou perturber sa copie ; leur effet dépend notamment de l’exposition."]
            ]
          },
          {
            type: "texte",
            titre: "La réparation de l’ADN",
            texte: "Les cellules possèdent plusieurs mécanismes de réparation. Beaucoup de lésions ou d’erreurs sont corrigées. Si une modification échappe à la réparation et devient stable dans l’ADN, elle peut être transmise lors des divisions cellulaires suivantes."
          },
          {
            type: "schema",
            titre: "De la lésion à une mutation possible",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 230' role='img' aria-label='Une lésion de l’ADN peut être réparée ou conduire à une mutation stable'><rect x='25' y='75' width='155' height='60' rx='8' fill='#dbeafe' stroke='#2563eb'/><text x='102' y='111' text-anchor='middle' font-size='17'>Lésion ou erreur</text><path d='M180 105 H270 M270 105 L330 55 M270 105 L330 155' fill='none' stroke='#374151' stroke-width='3'/><path d='M320 55 L330 55 L325 64 M320 155 L330 155 L325 146' fill='none' stroke='#374151' stroke-width='2'/><rect x='335' y='25' width='185' height='60' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='427' y='61' text-anchor='middle' font-size='17'>Réparation fidèle</text><rect x='335' y='130' width='185' height='65' rx='8' fill='#fee2e2' stroke='#dc2626'/><text x='427' y='156' text-anchor='middle' font-size='16'>Échappement à</text><text x='427' y='179' text-anchor='middle' font-size='16'>la réparation</text><path d='M520 162 H575' stroke='#374151' stroke-width='3'/><path d='M565 156 L575 162 L565 168' fill='none' stroke='#374151' stroke-width='3'/><rect x='580' y='130' width='155' height='65' rx='8' fill='#fef3c7' stroke='#d97706'/><text x='657' y='156' text-anchor='middle' font-size='15'>Mutation stable</text><text x='657' y='179' text-anchor='middle' font-size='15'>possible</text></svg>",
            legende: "Une lésion n’est pas automatiquement une mutation stable. La réparation peut être fidèle ; si elle échoue ou est incorrecte, une mutation peut apparaître."
          },
          {
            type: "definition",
            titre: "Mutation somatique et mutation germinale",
            texte: "Une mutation somatique apparaît dans une cellule qui n’appartient pas à la lignée produisant les gamètes. Elle peut être transmise aux cellules issues de ses divisions, mais elle n’est généralement pas transmise aux descendants par reproduction. Une mutation de la lignée germinale peut être présente dans un gamète et être transmise à un descendant lors de la fécondation."
          },
          {
            type: "remarque",
            titre: "Transmission : attention aux conditions",
            texte: "Une mutation de la lignée germinale n’est pas nécessairement transmise à tous les descendants : elle doit se trouver dans le gamète participant à la fécondation. Une mutation somatique apparue tôt peut concerner une partie importante de l’organisme, mais cela ne suffit pas à la rendre héréditaire."
          },
          {
            type: "methode",
            titre: "Analyser une transmission possible",
            texte: "1. Identifier la cellule dans laquelle la mutation apparaît.\n2. Si elle est somatique, rechercher sa transmission possible aux cellules issues de ses divisions.\n3. Si elle appartient à la lignée germinale, vérifier si un gamète porteur participe à la fécondation.\n4. Ne pas conclure qu’une mutation sera transmise à tous les descendants."
          }
        ]
      },

      {
        id: "tle-svt-ch6-l3",
        titre: "Leçon 3 : Conséquences sur les protéines",
        blocs: [
          {
            type: "introduction",
            titre: "Une conséquence variable",
            texte: "Une mutation peut ne pas modifier une protéine, modifier un acide aminé ou perturber fortement la production de la chaîne. Son effet dépend de sa position, de sa nature et du fonctionnement du gène concerné."
          },
          {
            type: "tableau",
            titre: "Quelques conséquences dans une séquence codante",
            entetes: ["Situation", "Conséquence possible"],
            lignes: [
              ["Substitution synonyme", "Le codon change, mais désigne le même acide aminé dans le code utilisé."],
              ["Substitution faux-sens", "Le codon modifié désigne un autre acide aminé."],
              ["Substitution non-sens", "Un codon désignant un acide aminé devient un codon stop prématuré."],
              ["Insertion ou délétion non multiple de trois", "Le cadre de lecture est décalé à partir de la modification, si elle se situe dans la partie traduite."],
              ["Insertion ou délétion de trois nucléotides", "Le cadre de lecture en aval est généralement conservé, mais un acide aminé peut être ajouté ou retiré."]
            ]
          },
          {
            type: "schema",
            titre: "Effet possible d’une insertion sur le cadre de lecture",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='Comparaison de deux lectures après insertion d’un nucléotide'><text x='25' y='45' font-size='17'>ARNm initial</text><text x='260' y='45' font-size='20' font-family='monospace'>5′–AUG GCU UUU UAA–3′</text><text x='25' y='100' font-size='17'>Insertion de A</text><text x='260' y='100' font-size='20' font-family='monospace'>5′–AUG <tspan fill='#dc2626'>A</tspan>GCUUUUUAA–3′</text><text x='25' y='155' font-size='17'>Nouvelle lecture</text><text x='260' y='155' font-size='20' font-family='monospace'>5′–AUG AGC UUU UUA A–3′</text><text x='25' y='210' font-size='14'>Après AUG, les groupes de trois sont modifiés ; le dernier A seul ne forme pas un codon.</text></svg>",
            legende: "L’insertion d’un nucléotide après AUG décale le cadre de lecture. Dans le fragment montré, le stop initial n’est plus lu comme un codon stop ; la suite de l’ARN n’est pas donnée."
          },
          {
            type: "exemple",
            titre: "Une substitution synonyme",
            texte: "ARNm initial : 5′–AUG GCU UAA–3′.\nARNm modifié : 5′–AUG GCC UAA–3′.\nDans le code standard, GCU et GCC codent l’alanine. Dans les deux cas, la chaîne traduite est méthionine–alanine avant le stop. Une substitution synonyme ne garantit toutefois pas l’absence de tout effet sur l’expression du gène."
          },
          {
            type: "exemple",
            titre: "Une substitution non-sens",
            texte: "ARNm initial : 5′–AUG UGG GCU UAA–3′.\nARNm modifié : 5′–AUG UGA GCU UAA–3′.\nDans le code standard, UGG code le tryptophane, tandis que UGA est un stop. Dans le modèle simplifié, la traduction de l’ARNm modifié s’arrête après la méthionine."
          },
          {
            type: "remarque",
            titre: "Mutation et phénotype",
            texte: "Une modification de la chaîne protéique n’entraîne pas forcément un changement visible du phénotype. Inversement, une mutation dans une région régulatrice peut modifier la quantité ou le lieu de production d’une protéine sans changer sa séquence."
          }
        ]
      },

      {
        id: "tle-svt-ch6-l4",
        titre: "Leçon 4 : Mutations et diversité du vivant",
        blocs: [
          {
            type: "texte",
            titre: "Des effets neutres, défavorables ou avantageux",
            texte: "Selon le contexte, une mutation peut être neutre, défavorable ou avantageuse pour l’organisme. Une même mutation peut avoir des effets différents selon l’environnement ou le fond génétique. L’apparition d’une mutation n’est pas dirigée par les besoins futurs de l’organisme."
          },
          {
            type: "texte",
            titre: "Mutation et sélection",
            texte: "Une mutation transmissible peut introduire un nouvel allèle dans une population. Si cet allèle est transmis et influence la survie ou la reproduction dans un environnement donné, sa fréquence peut évoluer sous l’effet de la sélection naturelle. D’autres mécanismes, comme le hasard, peuvent aussi modifier les fréquences des allèles."
          },
          {
            type: "exemple",
            titre: "Résistance bactérienne",
            texte: "Dans une population bactérienne, une mutation peut parfois conférer une résistance à un antibiotique. En présence de cet antibiotique, les bactéries sensibles sont davantage éliminées et les résistantes peuvent se multiplier : leur proportion augmente. L’antibiotique sélectionne ainsi des bactéries résistantes ; il ne crée pas nécessairement une mutation précise parce que la bactérie en aurait besoin. La résistance peut aussi être acquise par transfert de gènes entre bactéries."
          },
          {
            type: "methode",
            titre: "Comparer deux séquences",
            texte: "1. Vérifier que les séquences sont écrites dans le même sens et concernent le même brin.\n2. Aligner les séquences et repérer la différence : remplacement, ajout ou retrait.\n3. Identifier le type de mutation lorsque les données le permettent.\n4. Si l’on étudie une protéine, établir l’ARNm mature puis découper les codons à partir du même début de lecture.\n5. Comparer les chaînes à l’aide du code génétique fourni.\n6. Distinguer le résultat moléculaire d’un éventuel effet sur le phénotype."
          },
          {
            type: "remarque",
            titre: "Hypothèses des exercices",
            texte: "Dans les exercices de traduction ci-dessous, les séquences fournies sont des portions d’ARNm matures lues à partir de AUG selon le code génétique standard. Les exemples sont simplifiés : on ne déduit pas automatiquement l’effet sur l’organisme de la seule comparaison des chaînes."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis une mutation et indique son lien possible avec les allèles.",
        correction: "Une mutation est une modification durable de la séquence de l’ADN. Lorsqu’elle touche un gène, elle peut produire une nouvelle version de ce gène, appelée nouvel allèle."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Distingue substitution, insertion et délétion.",
        correction: "Une substitution remplace un nucléotide par un autre. Une insertion ajoute un ou plusieurs nucléotides. Une délétion retire un ou plusieurs nucléotides."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Cite deux exemples d’agents mutagènes.",
        correction: "Les rayonnements ultraviolets et les rayonnements ionisants sont deux exemples d’agents mutagènes. Certaines substances chimiques peuvent aussi être mutagènes."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une lésion de l’ADN devient-elle toujours une mutation stable ?",
        correction: "Non. La cellule peut réparer fidèlement la lésion. Si celle-ci échappe à la réparation ou si la réparation est incorrecte, une mutation stable peut apparaître."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une mutation somatique peut-elle être transmise aux cellules issues des divisions de la cellule mutée ? Est-elle généralement transmise aux descendants par reproduction ?",
        correction: "Elle peut être transmise aux cellules issues des divisions de la cellule mutée. Elle n’est généralement pas transmise aux descendants par reproduction, car elle ne se trouve pas dans la lignée produisant les gamètes."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une mutation de la lignée germinale est-elle forcément transmise à tous les enfants d’un individu ?",
        correction: "Non. Elle peut être transmise si elle est présente dans le gamète qui participe à la fécondation. Tous les gamètes ne portent pas nécessairement cette mutation."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Compare les séquences d’un même brin d’ADN : initiale 5′–ATG CCA–3′ ; modifiée 5′–ATG CTA–3′. Identifie la modification.",
        correction: "Les séquences ont la même longueur. Dans le second triplet, un C a été remplacé par un T : c’est une substitution."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Compare les séquences d’un même brin d’ADN : initiale 5′–ATG CCA–3′ ; modifiée 5′–ATG ACC A–3′. Quelle modification simple peut expliquer la différence ?",
        correction: "En supprimant les espaces, on compare ATGCCA et ATGACCA. Un A supplémentaire apparaît après ATG : une insertion d’un nucléotide peut expliquer la différence."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un ARNm initial contient le codon GCU et l’ARNm modifié contient GCC à la même position. Donnée : GCU et GCC codent l’alanine. Quel est l’effet sur l’acide aminé correspondant ?",
        correction: "Le codon a changé, mais il désigne toujours l’alanine. La substitution est synonyme : l’acide aminé correspondant reste identique."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un codon UGG devient UGA. Données : UGG code le tryptophane ; UGA est un codon stop dans le code standard. Quelle est la conséquence possible ?",
        correction: "Le codon désignant le tryptophane devient un codon stop : c’est une substitution non-sens. Si ce codon est lu pendant la traduction, celle-ci s’arrête prématurément."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une insertion d’un nucléotide a lieu dans la partie traduite d’un gène. Quel effet peut-elle avoir sur le cadre de lecture ?",
        correction: "L’insertion d’un nucléotide décale le cadre de lecture à partir de son emplacement. Les codons suivants peuvent changer et un codon stop prématuré peut apparaître ; l’effet exact dépend de la séquence."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi une mutation dans une région régulatrice peut-elle avoir un effet sans modifier la séquence d’une protéine ?",
        correction: "Elle peut modifier l’expression du gène, par exemple la quantité de protéine produite ou le lieu de sa production, sans nécessairement changer la séquence de cette protéine."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Compare deux ARNm matures traduits à partir de AUG : initial 5′–AUG GCU UUU UAA–3′ ; modifié 5′–AUG GCC UUU UAA–3′. Données : AUG = méthionine ; GCU et GCC = alanine ; UUU = phénylalanine ; UAA = stop. Identifie la différence et compare les chaînes.",
        correction: "Le deuxième codon passe de GCU à GCC : une base est remplacée. Les deux codons désignent l’alanine. Les deux chaînes sont donc méthionine–alanine–phénylalanine avant le stop. Cette substitution est synonyme pour la chaîne étudiée ; cela ne prouve pas l’absence de tout autre effet sur l’expression."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : on étudie deux ARNm matures issus d’allèles d’un même gène. ARNm A : 5′–AUG UGG GCU UAA–3′. ARNm B : 5′–AUG UGA GCU UAA–3′. La lecture commence à AUG. Données : AUG = méthionine ; UGG = tryptophane ; GCU = alanine ; UGA et UAA = stop.\n1. Compare les séquences et nomme le type de modification observé.\n2. Détermine la chaîne obtenue à partir de chaque ARNm dans ce modèle simplifié.\n3. Peut-on conclure avec certitude à un effet sur le phénotype ?\n4. À quelle condition une mutation de la lignée germinale peut-elle être transmise à un descendant ?",
        correction: "1. Le deuxième codon passe de UGG à UGA : une base est remplacée. C’est une substitution qui transforme un codon d’acide aminé en stop ; elle est non-sens.\n2. Pour A : méthionine–tryptophane–alanine, puis arrêt à UAA. Pour B : méthionine, puis arrêt prématuré à UGA dans le modèle proposé.\n3. Non. La chaîne prévue est différente, mais les données ne suffisent pas pour déterminer avec certitude l’effet sur le fonctionnement de la protéine ou sur le phénotype.\n4. La mutation peut être transmise si un gamète porteur participe à la fécondation."
      }
    ]
  }
]);
