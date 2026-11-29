enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch3",
    titre: "Chapitre 3 : Réplication de l’ADN",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch3-l1",
        titre: "Leçon 1 : Pourquoi et quand l’ADN est-il répliqué ?",
        blocs: [
          {
            type: "introduction",
            titre: "Préparer la division cellulaire",
            texte: "Avant qu’une cellule se divise, son ADN doit généralement être copié. Chaque cellule fille pourra ainsi recevoir une copie de l’information génétique. La réplication est le mécanisme qui permet cette copie."
          },
          {
            type: "definition",
            titre: "Réplication de l’ADN",
            texte: "La réplication est la copie d’une molécule d’ADN. À partir d’une molécule initiale, elle produit deux molécules d’ADN dont les séquences sont normalement identiques à celle de départ, sous réserve d’éventuelles erreurs non corrigées."
          },
          {
            type: "texte",
            titre: "Place dans le cycle cellulaire",
            texte: "Dans un cycle cellulaire eucaryote classique, l’interphase comprend les phases G1, S et G2. La réplication de l’ADN a lieu pendant la phase S. Elle précède la division cellulaire.\nToutes les cellules ne se divisent pas continuellement : certaines quittent temporairement ou durablement le cycle."
          },
          {
            type: "schema",
            titre: "La réplication dans le cycle cellulaire",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 170' role='img' aria-label='Phases G1, S, G2 puis division cellulaire'><rect width='720' height='170' fill='white'/><rect x='15' y='45' width='130' height='60' rx='8' fill='#e5f2ff' stroke='#467'/><text x='58' y='72' font-size='19'>G1</text><text x='30' y='93' font-size='13'>avant copie</text><path d='M150 75 L180 75' stroke='#333' stroke-width='2'/><path d='M170 69 L182 75 L170 81' fill='none' stroke='#333' stroke-width='2'/><rect x='185' y='45' width='130' height='60' rx='8' fill='#fff0dc' stroke='#a65'/><text x='240' y='72' font-size='19'>S</text><text x='200' y='93' font-size='13'>réplication</text><path d='M320 75 L350 75' stroke='#333' stroke-width='2'/><path d='M340 69 L352 75 L340 81' fill='none' stroke='#333' stroke-width='2'/><rect x='355' y='45' width='130' height='60' rx='8' fill='#e9f7e9' stroke='#476'/><text x='398' y='72' font-size='19'>G2</text><text x='365' y='93' font-size='13'>après copie</text><path d='M490 75 L520 75' stroke='#333' stroke-width='2'/><path d='M510 69 L522 75 L510 81' fill='none' stroke='#333' stroke-width='2'/><rect x='525' y='45' width='175' height='60' rx='8' fill='#f3eaff' stroke='#758'/><text x='540' y='80' font-size='16'>division cellulaire</text><text x='120' y='145' font-size='15'>G1, S et G2 constituent l’interphase</text></svg>",
            legende: "Schéma simplifié d’un cycle cellulaire. La phase S est la phase de réplication de l’ADN."
          },
          {
            type: "texte",
            titre: "Que devient un chromosome ?",
            texte: "Avant la phase S, chaque chromosome considéré possède une chromatide. Après la réplication, il possède deux chromatides sœurs associées. Chacune contient une molécule d’ADN.\nLe nombre de chromosomes ne double donc pas pendant la phase S, mais la quantité d’ADN double."
          },
          {
            type: "exemple",
            titre: "Une cellule à 2n = 6",
            texte: "Avant la réplication : 6 chromosomes à une chromatide, soit 6 chromatides.\nAprès la réplication et avant leur séparation : toujours 6 chromosomes, mais 12 chromatides. La quantité d’ADN a doublé."
          },
          {
            type: "remarque",
            titre: "Après la réplication",
            texte: "La réplication prépare la répartition de l’ADN, mais elle n’est pas elle-même la division cellulaire. La séparation des chromatides sera étudiée avec la mitose."
          }
        ]
      },

      {
        id: "tle-svt-ch3-l2",
        titre: "Leçon 2 : Le principe semi-conservatif",
        blocs: [
          {
            type: "introduction",
            titre: "Chaque brin sert de modèle",
            texte: "La molécule d’ADN initiale possède deux brins complémentaires. Lors de la réplication, ils se séparent localement et chacun sert de modèle pour la synthèse d’un nouveau brin."
          },
          {
            type: "definition",
            titre: "Complémentarité",
            texte: "Dans l’ADN, l’adénine A s’apparie avec la thymine T, et la cytosine C avec la guanine G. Le nouveau brin est construit en respectant cette complémentarité avec le brin qui lui sert de modèle."
          },
          {
            type: "definition",
            titre: "Réplication semi-conservative",
            texte: "Chaque molécule d’ADN obtenue contient un brin de la molécule initiale, appelé brin parental ou ancien, et un brin nouvellement synthétisé. On dit que la réplication est semi-conservative."
          },
          {
            type: "schema",
            titre: "Deux molécules après réplication",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 240' role='img' aria-label='Deux brins parentaux produisent deux molécules comprenant chacune un brin ancien et un brin nouveau'><rect width='700' height='240' fill='white'/><line x1='70' y1='55' x2='70' y2='150' stroke='#3268a8' stroke-width='5'/><line x1='100' y1='55' x2='100' y2='150' stroke='#3268a8' stroke-width='5'/><text x='28' y='185' font-size='15'>ADN initial</text><path d='M130 103 L235 103' stroke='#333' stroke-width='2'/><path d='M225 97 L237 103 L225 109' fill='none' stroke='#333' stroke-width='2'/><text x='145' y='85' font-size='14'>réplication</text><line x1='300' y1='55' x2='300' y2='150' stroke='#3268a8' stroke-width='5'/><line x1='330' y1='55' x2='330' y2='150' stroke='#dd7a35' stroke-width='5'/><line x1='430' y1='55' x2='430' y2='150' stroke='#dd7a35' stroke-width='5'/><line x1='460' y1='55' x2='460' y2='150' stroke='#3268a8' stroke-width='5'/><text x='270' y='185' font-size='15'>molécule 1</text><text x='400' y='185' font-size='15'>molécule 2</text><line x1='510' y1='70' x2='545' y2='70' stroke='#3268a8' stroke-width='5'/><text x='555' y='75' font-size='14'>brin ancien</text><line x1='510' y1='110' x2='545' y2='110' stroke='#dd7a35' stroke-width='5'/><text x='555' y='115' font-size='14'>brin nouveau</text></svg>",
            legende: "Les brins sont représentés droits pour faciliter la lecture. Chaque molécule fille contient un ancien et un nouveau brin."
          },
          {
            type: "exemple",
            titre: "Suivre un brin modèle",
            texte: "Un brin parental est : 3′–T A C G–5′.\nLe nouveau brin complémentaire formé en face est : 5′–A T G C–3′.\nLes orientations sont opposées et les bases s’apparient selon A–T et C–G."
          },
          {
            type: "remarque",
            titre: "Que signifie « conservatif » ici ?",
            texte: "Ce n’est pas une molécule parentale entière qui reste inchangée à côté d’une molécule entièrement nouvelle. Ce sont les deux brins parentaux qui sont séparés et conservés chacun dans une molécule fille."
          }
        ]
      },

      {
        id: "tle-svt-ch3-l3",
        titre: "Leçon 3 : Les étapes et les acteurs de la réplication",
        blocs: [
          {
            type: "introduction",
            titre: "Une ouverture locale de l’ADN",
            texte: "La réplication commence en des zones particulières de l’ADN appelées origines de réplication. L’ouverture des deux brins forme des zones de réplication. Chez les eucaryotes, un chromosome possède généralement de nombreuses origines."
          },
          {
            type: "definition",
            titre: "Fourche de réplication",
            texte: "Une fourche de réplication est une zone où les deux brins parentaux se séparent et où de nouveaux brins sont synthétisés. Une région ouverte peut comporter deux fourches progressant en sens opposés."
          },
          {
            type: "tableau",
            titre: "Quelques acteurs de la réplication",
            entetes: ["Acteur", "Rôle simplifié"],
            lignes: [
              ["Hélicase", "Participe à l’ouverture de la double hélice en séparant localement les brins"],
              ["ADN polymérase", "Ajoute des nucléotides au nouveau brin en utilisant un brin modèle"],
              ["Amorce", "Court segment fournissant un point de départ à la synthèse par l’ADN polymérase"],
              ["ADN ligase", "Relie des fragments d’ADN formés sur le brin synthétisé de façon discontinue"]
            ]
          },
          {
            type: "texte",
            titre: "Sens de synthèse",
            texte: "Les deux brins parentaux sont antiparallèles. L’ADN polymérase allonge un nouveau brin dans le sens 5′ vers 3′, en ajoutant des nucléotides à son extrémité 3′.\nÀ une fourche de réplication, un nouveau brin est synthétisé de façon continue dans le sens de progression de la fourche. L’autre est synthétisé par fragments, appelés fragments d’Okazaki, qui sont ensuite reliés."
          },
          {
            type: "schema",
            titre: "Ouverture et copie de l’ADN",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 240' role='img' aria-label='Fourche de réplication schématique avec brins parentaux séparés et nouveaux brins'><rect width='700' height='240' fill='white'/><path d='M40 65 L320 65 L480 115' fill='none' stroke='#3268a8' stroke-width='5'/><path d='M40 175 L320 175 L480 125' fill='none' stroke='#3268a8' stroke-width='5'/><line x1='480' y1='115' x2='650' y2='115' stroke='#3268a8' stroke-width='5'/><line x1='480' y1='125' x2='650' y2='125' stroke='#3268a8' stroke-width='5'/><path d='M55 82 L310 82 L405 110' fill='none' stroke='#dd7a35' stroke-width='4'/><line x1='55' y1='158' x2='140' y2='158' stroke='#dd7a35' stroke-width='4'/><line x1='155' y1='158' x2='240' y2='158' stroke='#dd7a35' stroke-width='4'/><line x1='255' y1='158' x2='315' y2='158' stroke='#dd7a35' stroke-width='4'/><text x='45' y='40' font-size='15'>brins parentaux</text><text x='65' y='110' font-size='15'>nouveau brin continu</text><text x='65' y='205' font-size='15'>nouveau brin en fragments</text><text x='470' y='70' font-size='15'>fourche</text><line x1='500' y1='78' x2='475' y2='110' stroke='#333'/><path d='M525 165 L625 165' stroke='#333' stroke-width='2'/><path d='M615 159 L627 165 L615 171' fill='none' stroke='#333' stroke-width='2'/><text x='500' y='190' font-size='14'>progression de la fourche</text></svg>",
            legende: "Schéma simplifié d’une fourche progressant vers la droite. Les détails moléculaires et les orientations des brins ne sont pas représentés."
          },
          {
            type: "methode",
            titre: "Expliquer la copie d’un brin",
            texte: "1. Identifier le brin parental qui sert de modèle.\n2. Associer à chaque base la base complémentaire : A avec T et C avec G.\n3. Indiquer que les brins sont antiparallèles.\n4. Préciser que le nouveau brin est synthétisé dans le sens 5′ vers 3′."
          },
          {
            type: "remarque",
            titre: "Un mécanisme coordonné",
            texte: "L’ouverture, l’amorçage, l’allongement, la correction et la liaison des fragments font intervenir plusieurs protéines. Le tableau présente leurs rôles essentiels, sans détailler tous les mécanismes."
          }
        ]
      },

      {
        id: "tle-svt-ch3-l4",
        titre: "Leçon 4 : Fidélité, erreurs et mise en évidence",
        blocs: [
          {
            type: "texte",
            titre: "Une copie généralement fidèle",
            texte: "La complémentarité des bases contribue à la fidélité de la réplication. Certaines ADN polymérases peuvent corriger des erreurs pendant la synthèse ; d’autres systèmes de réparation interviennent aussi après celle-ci."
          },
          {
            type: "definition",
            titre: "Erreur et mutation",
            texte: "Une erreur de copie est un mauvais appariement ou une autre modification apparue pendant la réplication. Si elle est corrigée, elle ne persiste pas. Si elle n’est pas corrigée et devient une modification stable de la séquence, elle peut constituer une mutation."
          },
          {
            type: "texte",
            titre: "Conséquences possibles",
            texte: "Une mutation peut être sans effet observable, modifier le fonctionnement d’une cellule ou avoir d’autres conséquences. Son effet dépend notamment de sa nature et de son emplacement.\nUne mutation d’une cellule somatique peut être transmise aux cellules issues de ses divisions. Une mutation présente dans une cellule à l’origine d’un gamète peut, si elle se retrouve dans ce gamète, être transmise à un descendant."
          },
          {
            type: "texte",
            titre: "L’expérience de Meselson et Stahl",
            texte: "Des bactéries ont d’abord été cultivées dans un milieu contenant de l’azote lourd, noté ¹⁵N, puis transférées dans un milieu contenant de l’azote léger, ¹⁴N. Les chercheurs ont séparé les molécules d’ADN selon leur densité après réplication.\nAprès une génération dans le milieu léger, l’ADN observé avait une densité intermédiaire. Après deux générations, on observait de l’ADN de densité intermédiaire et de l’ADN léger. Ces résultats sont compatibles avec le modèle semi-conservatif."
          },
          {
            type: "schema",
            titre: "Résultats simplifiés de l’expérience",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 690 250' role='img' aria-label='Bandes d’ADN lourd, intermédiaire puis intermédiaire et léger'><rect width='690' height='250' fill='white'/><text x='20' y='35' font-size='15'>Avant transfert</text><text x='250' y='35' font-size='15'>Après 1 génération</text><text x='475' y='35' font-size='15'>Après 2 générations</text><rect x='65' y='55' width='75' height='150' rx='8' fill='#f4f4f4' stroke='#555'/><rect x='285' y='55' width='75' height='150' rx='8' fill='#f4f4f4' stroke='#555'/><rect x='510' y='55' width='75' height='150' rx='8' fill='#f4f4f4' stroke='#555'/><rect x='66' y='170' width='73' height='9' fill='#315b8e'/><rect x='286' y='125' width='73' height='9' fill='#6c7f9a'/><rect x='511' y='125' width='73' height='9' fill='#6c7f9a'/><rect x='511' y='80' width='73' height='9' fill='#b2c0cf'/><text x='65' y='230' font-size='14'>lourd</text><text x='280' y='230' font-size='14'>intermédiaire</text><text x='490' y='230' font-size='14'>intermédiaire + léger</text></svg>",
            legende: "Représentation simplifiée des bandes de densité. Dans ce schéma, l’ADN le plus dense est placé plus bas."
          },
          {
            type: "methode",
            titre: "Exploiter un résultat expérimental",
            texte: "1. Repérer les conditions initiales et ce qui change dans l’expérience.\n2. Décrire les résultats sans les interpréter immédiatement.\n3. Comparer les résultats aux prévisions des modèles proposés.\n4. Conclure sur le modèle compatible, sans oublier les conditions de l’expérience."
          },
          {
            type: "remarque",
            titre: "Une expérience, plusieurs générations",
            texte: "L’ADN de densité intermédiaire observé après une génération contient un brin ancien marqué à l’azote lourd et un brin nouveau formé dans le milieu léger. Après une deuxième génération, des molécules entièrement légères apparaissent."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définir la réplication de l’ADN.",
        correction: "La réplication est le mécanisme de copie de l’ADN. À partir d’une molécule initiale, elle produit deux molécules dont les séquences sont normalement identiques à celle de départ."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pendant quelle phase de l’interphase l’ADN est-il répliqué ?",
        correction: "La réplication de l’ADN a lieu pendant la phase S de l’interphase."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pourquoi la réplication est-elle dite semi-conservative ?",
        correction: "Chaque molécule d’ADN obtenue possède un brin provenant de la molécule initiale et un brin nouvellement synthétisé."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel est le rôle simplifié de l’ADN polymérase ?",
        correction: "L’ADN polymérase ajoute des nucléotides au nouveau brin en utilisant un brin parental comme modèle. Elle allonge le nouveau brin dans le sens 5′ vers 3′."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Après réplication et avant séparation des chromatides, combien de chromatides possède un chromosome dupliqué ?",
        correction: "Il possède deux chromatides sœurs. Il reste compté comme un seul chromosome avant leur séparation."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule possède 2n = 12 chromosomes à une chromatide avant la phase S. Combien possède-t-elle de chromosomes et de chromatides après réplication, avant leur séparation ?",
        correction: "Le nombre de chromosomes reste égal à 12. Chaque chromosome possède alors deux chromatides : la cellule compte 12 × 2 = 24 chromatides."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un brin parental est écrit 3′–A C T G–5′. Écrire le nouveau brin complémentaire en face, avec son orientation.",
        correction: "En appliquant A–T et C–G, et en respectant les orientations opposées :\n3′–A C T G–5′\n5′–T G A C–3′."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans quel sens l’ADN polymérase allonge-t-elle un nouveau brin ? À quelle extrémité ajoute-t-elle les nucléotides ?",
        correction: "Elle synthétise le nouveau brin dans le sens 5′ vers 3′, en ajoutant les nucléotides à son extrémité 3′."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quel est le rôle de l’hélicase pendant la réplication ?",
        correction: "L’hélicase participe à l’ouverture locale de la double hélice en séparant les deux brins parentaux."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi l’un des nouveaux brins est-il synthétisé par fragments à une fourche de réplication ?",
        correction: "Les brins parentaux sont antiparallèles et l’ADN polymérase ne synthétise l’ADN que dans le sens 5′ vers 3′. À une fourche, cette contrainte permet une synthèse continue sur un brin, tandis que l’autre est synthétisé par fragments ensuite reliés."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une erreur apparaît pendant la copie de l’ADN. Devient-elle toujours une mutation ?",
        correction: "Non. Des systèmes peuvent corriger l’erreur. Si elle n’est pas corrigée et devient une modification stable de la séquence, elle peut constituer une mutation."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une molécule d’ADN initiale possède deux brins marqués. Elle est répliquée une fois dans un milieu fournissant des nucléotides non marqués. Combien de molécules obtient-on et combien de brins marqués contient chacune ?",
        correction: "On obtient deux molécules d’ADN. La réplication étant semi-conservative, chacune contient un brin ancien marqué et un brin nouveau non marqué."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans l’expérience de Meselson et Stahl, l’ADN de bactéries cultivées avec ¹⁵N présente une densité intermédiaire après une génération dans un milieu contenant ¹⁴N. Expliquer ce résultat avec le modèle semi-conservatif.",
        correction: "Chaque molécule obtenue contient un ancien brin marqué au ¹⁵N et un nouveau brin synthétisé dans le milieu contenant ¹⁴N. Elle est donc hybride et possède une densité intermédiaire."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une cellule diploïde possède 2n = 8 chromosomes à une chromatide avant la phase S. Un fragment d’un brin parental est 3′–T A C C G A–5′. 1. Écrire en face le nouveau brin complémentaire avec son orientation. 2. Donner le nombre de chromosomes et de chromatides après réplication, avant leur séparation. 3. Expliquer pourquoi chaque molécule obtenue est dite semi-conservative. 4. Indiquer ce qui peut arriver à une erreur de copie.",
        correction: "1. Le nouveau brin est complémentaire et antiparallèle :\n3′–T A C C G A–5′\n5′–A T G G C T–3′.\n2. La cellule possède toujours 8 chromosomes. Chacun ayant deux chromatides, elle possède 16 chromatides.\n3. Chaque molécule d’ADN obtenue contient un brin parental et un brin nouvellement synthétisé.\n4. L’erreur peut être corrigée par les systèmes de correction ou de réparation. Si elle persiste et devient une modification stable de la séquence, elle peut constituer une mutation."
      }
    ]
  }
]);
