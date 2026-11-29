enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch11",
    titre: "Chapitre 11 : Régulation hormonale de la reproduction",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch11-l1",
        titre: "Leçon 1 : Hormones et centres de commande",
        blocs: [
          {
            type: "introduction",
            titre: "Comment les organes communiquent-ils ?",
            texte: "Le fonctionnement reproducteur dépend de communications entre le cerveau et les gonades. Ces communications utilisent notamment des hormones, transportées par le sang jusqu’à des cellules capables d’y répondre."
          },
          {
            type: "definition",
            titre: "Hormone et cellule cible",
            texte: "Une hormone est une molécule messagère libérée dans le sang et agissant à distance sur des cellules cibles. Une cellule cible possède les récepteurs permettant de reconnaître cette hormone et de produire une réponse."
          },
          {
            type: "texte",
            titre: "L’axe hypothalamo-hypophyso-gonadique",
            texte: "L’hypothalamus libère la GnRH de manière pulsatile. Cette hormone stimule l’hypophyse, qui sécrète les hormones FSH et LH. Transportées par le sang, la FSH et la LH agissent sur les gonades : testicules ou ovaires."
          },
          {
            type: "schema",
            titre: "Organisation générale de l’axe",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='Hypothalamus, hypophyse et gonades reliés par des hormones'><rect x='20' y='70' width='180' height='65' rx='10' fill='#dbeafe' stroke='#2563eb'/><text x='110' y='109' text-anchor='middle' font-size='17'>Hypothalamus</text><path d='M200 102 H265' stroke='#374151' stroke-width='3'/><path d='M255 96 L265 102 L255 108' fill='none' stroke='#374151' stroke-width='3'/><text x='232' y='87' text-anchor='middle' font-size='15'>GnRH</text><rect x='270' y='70' width='180' height='65' rx='10' fill='#dcfce7' stroke='#16a34a'/><text x='360' y='109' text-anchor='middle' font-size='17'>Hypophyse</text><path d='M450 102 H515' stroke='#374151' stroke-width='3'/><path d='M505 96 L515 102 L505 108' fill='none' stroke='#374151' stroke-width='3'/><text x='482' y='87' text-anchor='middle' font-size='15'>FSH, LH</text><rect x='520' y='70' width='215' height='65' rx='10' fill='#fef3c7' stroke='#d97706'/><text x='627' y='98' text-anchor='middle' font-size='17'>Gonades</text><text x='627' y='121' text-anchor='middle' font-size='13'>ovaires ou testicules</text><path d='M625 145 V190 H110 V145' fill='none' stroke='#dc2626' stroke-width='2'/><path d='M103 152 L110 142 L117 152' fill='none' stroke='#dc2626' stroke-width='2'/><text x='370' y='215' text-anchor='middle' font-size='14'>Hormones gonadiques : rétrocontrôle sur les centres de commande</text></svg>",
            legende: "La GnRH stimule l’hypophyse ; la FSH et la LH agissent sur les gonades. Les hormones gonadiques exercent en retour un rétrocontrôle sur l’hypothalamus et l’hypophyse."
          },
          {
            type: "definition",
            titre: "Rétrocontrôle",
            texte: "Un rétrocontrôle est l’action exercée en retour par un produit d’un système sur les structures qui commandent sa production. Il est négatif lorsqu’il freine la commande et positif lorsqu’il la renforce."
          },
          {
            type: "remarque",
            titre: "Attention aux termes",
            texte: "La GnRH est produite par l’hypothalamus ; la FSH et la LH sont produites par l’hypophyse. Les gonades produisent notamment des hormones sexuelles, mais ne produisent pas la FSH ni la LH."
          }
        ]
      },

      {
        id: "tle-svt-ch11-l2",
        titre: "Leçon 2 : Régulation de la fonction testiculaire",
        blocs: [
          {
            type: "texte",
            titre: "Rôles de la LH et de la FSH",
            texte: "Chez l’homme, la LH stimule les cellules de Leydig du testicule, qui produisent notamment la testostérone. La FSH agit sur les cellules de Sertoli dans les tubes séminifères. L’action de la FSH, associée notamment à celle de la testostérone, contribue au maintien de la spermatogenèse."
          },
          {
            type: "schema",
            titre: "Commande hormonale du testicule",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 310' role='img' aria-label='LH vers les cellules de Leydig, FSH vers les cellules de Sertoli et rétrocontrôles'><rect x='25' y='105' width='165' height='65' rx='10' fill='#dbeafe' stroke='#2563eb'/><text x='107' y='143' text-anchor='middle' font-size='17'>Hypophyse</text><rect x='300' y='35' width='200' height='65' rx='10' fill='#dcfce7' stroke='#16a34a'/><text x='400' y='62' text-anchor='middle' font-size='15'>Cellules de Leydig</text><text x='400' y='85' text-anchor='middle' font-size='14'>testostérone</text><rect x='300' y='175' width='200' height='65' rx='10' fill='#fef3c7' stroke='#d97706'/><text x='400' y='202' text-anchor='middle' font-size='15'>Cellules de Sertoli</text><text x='400' y='225' text-anchor='middle' font-size='14'>inhibine</text><path d='M190 120 L290 70 M190 155 L290 205' stroke='#374151' stroke-width='3'/><path d='M280 68 L290 70 L284 79 M280 206 L290 205 L284 196' fill='none' stroke='#374151' stroke-width='2'/><text x='235' y='82' font-size='15'>LH</text><text x='235' y='195' font-size='15'>FSH</text><rect x='570' y='105' width='165' height='65' rx='10' fill='#fce7f3' stroke='#db2777'/><text x='652' y='132' text-anchor='middle' font-size='14'>Soutien de la</text><text x='652' y='154' text-anchor='middle' font-size='14'>spermatogenèse</text><path d='M500 70 L565 120 M500 205 L565 155' stroke='#374151' stroke-width='2'/><text x='380' y='278' text-anchor='middle' font-size='14'>Testostérone et inhibine exercent des rétrocontrôles négatifs.</text></svg>",
            legende: "La LH stimule les cellules de Leydig ; la FSH agit sur les cellules de Sertoli. Le soutien de la spermatogenèse dépend notamment de la FSH et de la testostérone. Les rétrocontrôles ne sont pas représentés par des flèches."
          },
          {
            type: "texte",
            titre: "Rétrocontrôles négatifs",
            texte: "La testostérone exerce notamment un rétrocontrôle négatif sur l’hypothalamus et l’hypophyse, ce qui contribue à limiter la stimulation du testicule. Les cellules de Sertoli sécrètent aussi de l’inhibine, qui freine principalement la sécrétion hypophysaire de FSH."
          },
          {
            type: "remarque",
            titre: "Une régulation dynamique",
            texte: "Les concentrations hormonales ne sont pas parfaitement constantes : les sécrétions peuvent varier et certaines sont pulsatives. Le rétrocontrôle contribue à réguler le système plutôt qu’à le maintenir à une valeur strictement fixe."
          },
          {
            type: "exemple",
            titre: "Raisonner sur une augmentation",
            texte: "Dans un modèle simplifié, une augmentation durable de testostérone renforce son rétrocontrôle négatif. Elle tend alors à diminuer la stimulation de l’axe par l’hypothalamus et l’hypophyse. La réponse réelle dépend du contexte et des autres mécanismes de régulation."
          }
        ]
      },

      {
        id: "tle-svt-ch11-l3",
        titre: "Leçon 3 : Régulation du cycle ovarien",
        blocs: [
          {
            type: "texte",
            titre: "Développement folliculaire",
            texte: "Au début du cycle, la FSH contribue au développement des follicules ovariens. Les follicules produisent notamment des œstrogènes, en particulier l’estradiol. Ces hormones participent à la reconstruction et à l’épaississement de l’endomètre."
          },
          {
            type: "texte",
            titre: "Du rétrocontrôle négatif au rétrocontrôle positif",
            texte: "Pendant une grande partie du cycle, les hormones ovariennes exercent surtout un rétrocontrôle négatif sur les centres de commande. En fin de phase folliculaire, une concentration élevée et maintenue d’estradiol provoque, dans les conditions habituelles, un rétrocontrôle positif. Celui-ci participe au déclenchement d’un pic de LH, accompagné d’un pic plus modéré de FSH."
          },
          {
            type: "texte",
            titre: "Ovulation et phase lutéale",
            texte: "Le pic de LH déclenche les événements qui conduisent généralement à l’ovulation. Après celle-ci, le follicule se transforme en corps jaune. Le corps jaune sécrète notamment de la progestérone et des œstrogènes, qui participent à la transformation et au maintien de l’endomètre."
          },
          {
            type: "schema",
            titre: "Succession simplifiée des événements",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 280' role='img' aria-label='Follicule, estradiol élevé, pic de LH, ovulation et corps jaune'><rect x='15' y='30' width='135' height='65' rx='8' fill='#dbeafe' stroke='#2563eb'/><text x='82' y='57' text-anchor='middle' font-size='14'>Follicule</text><text x='82' y='78' text-anchor='middle' font-size='14'>en croissance</text><rect x='175' y='30' width='135' height='65' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='242' y='57' text-anchor='middle' font-size='14'>Estradiol élevé</text><text x='242' y='78' text-anchor='middle' font-size='14'>et maintenu</text><rect x='335' y='30' width='105' height='65' rx='8' fill='#fee2e2' stroke='#dc2626'/><text x='387' y='68' text-anchor='middle' font-size='15'>Pic de LH</text><rect x='465' y='30' width='120' height='65' rx='8' fill='#fef3c7' stroke='#d97706'/><text x='525' y='68' text-anchor='middle' font-size='15'>Ovulation</text><rect x='610' y='30' width='135' height='65' rx='8' fill='#fce7f3' stroke='#db2777'/><text x='677' y='68' text-anchor='middle' font-size='15'>Corps jaune</text><path d='M150 62 H170 M310 62 H330 M440 62 H460 M585 62 H605' stroke='#374151' stroke-width='3'/><path d='M677 100 V145 H405' fill='none' stroke='#374151' stroke-width='2'/><text x='545' y='135' text-anchor='middle' font-size='13'>progestérone et œstrogènes</text><rect x='185' y='160' width='220' height='60' rx='8' fill='#e0e7ff' stroke='#4f46e5'/><text x='295' y='185' text-anchor='middle' font-size='15'>Transformation de</text><text x='295' y='205' text-anchor='middle' font-size='15'>l’endomètre</text><text x='380' y='255' text-anchor='middle' font-size='13'>Le rétrocontrôle positif précède le pic de LH dans ce modèle.</text></svg>",
            legende: "La succession est simplifiée. Une concentration élevée et maintenue d’estradiol favorise le pic de LH ; le corps jaune apparaît après l’ovulation."
          },
          {
            type: "texte",
            titre: "En l’absence de grossesse",
            texte: "Le corps jaune régresse généralement. La diminution de la progestérone et des œstrogènes contribue au déclenchement des règles. La levée partielle du frein hormonal permet aussi la reprise d’une stimulation folliculaire pour un nouveau cycle."
          },
          {
            type: "remarque",
            titre: "En début de grossesse",
            texte: "Après l’implantation, l’hormone hCG produite par des cellules liées à l’embryon contribue au maintien du corps jaune au début de la grossesse. Celui-ci continue alors à sécréter des hormones. Le rôle du placenta et l’évolution de la grossesse seront étudiés au chapitre suivant."
          }
        ]
      },

      {
        id: "tle-svt-ch11-l4",
        titre: "Leçon 4 : Interpréter une régulation hormonale",
        blocs: [
          {
            type: "methode",
            titre: "Lire une courbe hormonale",
            texte: "1. Lire les axes : hormone mesurée, unité et temps.\n2. Repérer les augmentations, les diminutions et les pics.\n3. Comparer les dates des variations avec les événements du cycle.\n4. Formuler d’abord une observation : « le pic de LH précède l’ovulation ».\n5. Utiliser les connaissances ou une expérience pour proposer une relation causale ; deux variations simultanées ne prouvent pas à elles seules une cause."
          },
          {
            type: "exemple",
            titre: "Pic hormonal et ovulation",
            texte: "Un document indique un pic de LH au jour 15 et une ovulation au jour 16. On observe que le pic précède l’ovulation d’environ un jour dans ce document. Les connaissances sur la LH permettent d’expliquer que ce pic déclenche les événements conduisant à l’ovulation."
          },
          {
            type: "methode",
            titre: "Exploiter une expérience",
            texte: "Pour interpréter une ablation ou une injection expérimentale :\n1. Identifier le témoin et le groupe expérimental.\n2. Relever la seule différence prévue entre les groupes.\n3. Comparer les résultats.\n4. Déduire le rôle possible de l’organe ou de l’hormone étudiés.\n5. Préciser les limites : une expérience simplifiée ne décrit pas tous les mécanismes."
          },
          {
            type: "exemple",
            titre: "Expérience fictive",
            texte: "Chez des animaux étudiés, l’ablation des testicules est suivie d’une baisse de testostérone sanguine. Chez un groupe témoin non opéré, le taux reste stable pendant l’observation. Cette comparaison soutient l’idée que les testicules contribuent à la production de testostérone. Elle ne montre pas, à elle seule, quelle cellule testiculaire la produit."
          },
          {
            type: "remarque",
            titre: "Distinguer les causes",
            texte: "Une concentration hormonale anormale ne permet pas toujours d’identifier seule l’origine d’un trouble : plusieurs organes et mécanismes interviennent. Les schémas du chapitre sont des modèles pédagogiques et ne remplacent pas une évaluation médicale."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définis une hormone et une cellule cible.",
        correction: "Une hormone est une molécule messagère libérée dans le sang et agissant à distance. Une cellule cible possède les récepteurs permettant de reconnaître cette hormone et d’y répondre."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel organe produit la GnRH ? Quel organe sécrète la FSH et la LH ?",
        correction: "L’hypothalamus produit la GnRH. L’hypophyse sécrète la FSH et la LH."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’est-ce qu’un rétrocontrôle négatif ?",
        correction: "C’est une action en retour qui freine les structures commandant la production du produit considéré. Par exemple, la testostérone contribue à freiner l’axe qui stimule sa production."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Sur quelles cellules du testicule agit principalement la LH ? Quelle hormone produisent-elles notamment ?",
        correction: "La LH stimule les cellules de Leydig, qui produisent notamment la testostérone."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Sur quelles cellules du testicule agit la FSH ? Quelle fonction ces cellules soutiennent-elles ?",
        correction: "La FSH agit sur les cellules de Sertoli, qui participent au soutien de la spermatogenèse."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle hormone présente un pic important avant l’ovulation ?",
        correction: "La LH présente un pic important avant l’ovulation. Ce pic déclenche les événements qui y conduisent généralement."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quel effet une concentration élevée et maintenue d’estradiol peut-elle avoir en fin de phase folliculaire ?",
        correction: "Dans les conditions habituelles, elle provoque un rétrocontrôle positif sur les centres de commande, ce qui participe au déclenchement d’un pic de LH et d’un pic plus modéré de FSH."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quelle structure ovarienne produit notamment la progestérone après l’ovulation ? Quel est un de ses effets sur l’utérus ?",
        correction: "Le corps jaune produit notamment la progestérone. Celle-ci participe à la transformation et au maintien de l’endomètre après l’ovulation."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Quel est le rôle de l’inhibine sécrétée par les cellules de Sertoli ?",
        correction: "L’inhibine exerce un rétrocontrôle négatif principalement sur la sécrétion de FSH par l’hypophyse."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "En l’absence de grossesse, explique le lien entre la régression du corps jaune et les règles.",
        correction: "La régression du corps jaune entraîne généralement une diminution de la progestérone et des œstrogènes. Cette baisse contribue au déclenchement des règles et à l’élimination d’une partie de l’endomètre."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un document indique : pic de LH au jour 13, ovulation au jour 14. Que peux-tu observer ? Quelle connaissance permet d’expliquer cette succession ?",
        correction: "On observe que le pic de LH précède l’ovulation d’environ un jour dans ce document. On sait que le pic de LH déclenche les événements conduisant généralement à l’ovulation. La seule succession des deux événements ne suffirait pas, sans autre connaissance ou expérience, à prouver une cause."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un élève affirme : « La FSH est produite par l’ovaire. » Corrige son affirmation.",
        correction: "La FSH est sécrétée par l’hypophyse. Elle agit notamment sur les follicules ovariens et contribue à leur développement."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans une expérience fictive, un groupe d’animaux subit l’ablation des testicules ; un groupe témoin ne subit pas cette ablation. La testostérone sanguine diminue dans le premier groupe et reste stable dans le témoin. Que peut-on conclure ? Quelle précision ne peut-on pas tirer de cette seule expérience ?",
        correction: "La comparaison soutient l’idée que les testicules contribuent à la production de testostérone. Cette seule expérience ne permet pas d’identifier les cellules testiculaires productrices ni de décrire tous les mécanismes hormonaux."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : au cours d’un cycle, un follicule se développe. Une concentration élevée d’estradiol est maintenue, puis un pic de LH est observé. Une ovulation survient ensuite. Il n’y a pas de grossesse.\n1. Quelle hormone hypophysaire contribue au développement folliculaire ?\n2. Quel type de rétrocontrôle l’estradiol exerce-t-il juste avant le pic de LH dans le modèle habituel ?\n3. Quelle structure se forme après l’ovulation et quelles hormones sécrète-t-elle notamment ?\n4. Explique l’apparition générale des règles en l’absence de grossesse.",
        correction: "1. La FSH contribue au développement folliculaire.\n2. Une concentration élevée et maintenue d’estradiol exerce alors un rétrocontrôle positif, participant au pic de LH.\n3. Le follicule se transforme en corps jaune, qui sécrète notamment de la progestérone et des œstrogènes.\n4. Sans grossesse, le corps jaune régresse généralement. La diminution de ces hormones contribue à l’élimination d’une partie de l’endomètre : les règles."
      }
    ]
  }
]);
