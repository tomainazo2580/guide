enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch18",
    titre: "Chapitre 18 : Gènes liés et brassage génétique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch18-l1",
        titre: "Leçon 1 : Gènes liés et associations d’allèles",
        blocs: [
          {
            type: "introduction",
            titre: "Deux gènes sur un même chromosome",
            texte: "Au chapitre 16, nous avons étudié deux gènes situés sur des paires de chromosomes différentes. Ici, deux gènes sont situés sur la même paire de chromosomes homologues : on dit qu’ils sont liés. Leurs allèles peuvent être transmis ensemble, mais des échanges entre homologues peuvent modifier leurs associations."
          },
          {
            type: "definition",
            titre: "Gènes liés",
            texte: "Deux gènes sont physiquement liés lorsqu’ils sont situés sur un même chromosome. Leur transmission n’est pas nécessairement indépendante : les proportions des associations d’allèles dans les gamètes dépendent notamment des recombinaisons entre leurs loci."
          },
          {
            type: "texte",
            titre: "La disposition des allèles",
            texte: "Pour un individu double hétérozygote AaBb, il faut préciser quels allèles se trouvent sur le même chromosome. La notation AB/ab signifie qu’un homologue porte A et B et que l’autre porte a et b. La notation Ab/aB correspond à une autre disposition : A est associé à b sur un homologue, et a à B sur l’autre."
          },
          {
            type: "schema",
            titre: "Deux dispositions possibles",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='Deux dispositions des allèles sur des chromosomes homologues : AB sur ab et Ab sur aB'><text x='190' y='30' text-anchor='middle' font-size='17'>Disposition AB/ab</text><rect x='100' y='55' width='30' height='130' rx='15' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><rect x='250' y='55' width='30' height='130' rx='15' fill='#fce7f3' stroke='#db2777' stroke-width='2'/><text x='115' y='95' text-anchor='middle' font-size='18'>A</text><text x='115' y='155' text-anchor='middle' font-size='18'>B</text><text x='265' y='95' text-anchor='middle' font-size='18'>a</text><text x='265' y='155' text-anchor='middle' font-size='18'>b</text><text x='570' y='30' text-anchor='middle' font-size='17'>Disposition Ab/aB</text><rect x='480' y='55' width='30' height='130' rx='15' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><rect x='630' y='55' width='30' height='130' rx='15' fill='#fce7f3' stroke='#db2777' stroke-width='2'/><text x='495' y='95' text-anchor='middle' font-size='18'>A</text><text x='495' y='155' text-anchor='middle' font-size='18'>b</text><text x='645' y='95' text-anchor='middle' font-size='18'>a</text><text x='645' y='155' text-anchor='middle' font-size='18'>B</text><text x='380' y='225' text-anchor='middle' font-size='14'>Même génotype AaBb, mais associations d’allèles différentes.</text></svg>",
            legende: "Chaque barre représente un chromosome à une chromatide. La barre oblique sépare les deux homologues et indique leur disposition des allèles."
          },
          {
            type: "definition",
            titre: "Associations parentales et recombinées",
            texte: "Les associations parentales sont celles présentes sur les homologues de l’individu étudié avant sa méiose. Les associations recombinées sont les nouvelles combinaisons pour les deux loci considérés. Pour AB/ab, AB et ab sont parentales ; Ab et aB sont recombinées. Pour Ab/aB, c’est l’inverse."
          },
          {
            type: "remarque",
            titre: "Ne pas deviner la disposition",
            texte: "La seule écriture AaBb ne précise pas si l’individu est AB/ab ou Ab/aB. Il faut utiliser la disposition donnée, les croisements antérieurs ou des données permettant de la déduire."
          }
        ]
      },

      {
        id: "tle-svt-ch18-l2",
        titre: "Leçon 2 : Crossing-over et gamètes recombinés",
        blocs: [
          {
            type: "texte",
            titre: "Un échange en prophase I",
            texte: "Pendant la prophase I de méiose, des chromatides non sœurs de chromosomes homologues peuvent échanger des segments correspondants. Cet échange est appelé crossing-over. S’il se produit entre les deux loci étudiés, il peut produire des chromatides portant de nouvelles associations d’allèles."
          },
          {
            type: "schema",
            titre: "Un crossing-over entre deux loci",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 290' role='img' aria-label='Un crossing-over entre les loci A et B produit deux chromatides recombinées'><text x='175' y='30' text-anchor='middle' font-size='17'>Avant échange : AB/ab</text><path d='M75 55 V205 M110 55 V205' stroke='#2563eb' stroke-width='7'/><path d='M225 55 V205 M260 55 V205' stroke='#dc2626' stroke-width='7'/><text x='92' y='82' text-anchor='middle' font-size='17'>A</text><text x='92' y='190' text-anchor='middle' font-size='17'>B</text><text x='242' y='82' text-anchor='middle' font-size='17'>a</text><text x='242' y='190' text-anchor='middle' font-size='17'>b</text><path d='M325 130 H405' stroke='#374151' stroke-width='3'/><path d='M395 124 L405 130 L395 136' fill='none' stroke='#374151' stroke-width='3'/><text x='580' y='30' text-anchor='middle' font-size='17'>Après un échange simple</text><path d='M465 55 V205 M510 55 V130' stroke='#2563eb' stroke-width='7'/><path d='M510 130 V205' stroke='#dc2626' stroke-width='7'/><path d='M600 55 V130' stroke='#dc2626' stroke-width='7'/><path d='M600 130 V205' stroke='#2563eb' stroke-width='7'/><path d='M645 55 V205' stroke='#dc2626' stroke-width='7'/><text x='465' y='240' text-anchor='middle' font-size='15'>AB</text><text x='510' y='240' text-anchor='middle' font-size='15'>Ab</text><text x='600' y='240' text-anchor='middle' font-size='15'>aB</text><text x='645' y='240' text-anchor='middle' font-size='15'>ab</text><text x='380' y='275' text-anchor='middle' font-size='13'>Chaque trait représente une chromatide ; les loci encadrent le point d’échange.</text></svg>",
            legende: "Dans ce modèle d’un échange simple entre deux chromatides non sœurs, deux chromatides restent parentales et deux deviennent recombinées. Le dessin représente un événement, pas toutes les méioses."
          },
          {
            type: "texte",
            titre: "Sans échange entre les loci",
            texte: "Dans le modèle simplifié AB/ab, si aucune recombinaison ne modifie l’association entre les deux loci, les gamètes portent les associations parentales AB ou ab. Si un crossing-over approprié survient entre les loci, des gamètes Ab et aB peuvent aussi apparaître."
          },
          {
            type: "remarque",
            titre: "Fréquence d’un événement et fréquence des gamètes",
            texte: "Un crossing-over simple implique deux des quatre chromatides représentées : il ne rend pas automatiquement tous les gamètes recombinés. Plusieurs échanges peuvent aussi avoir lieu. La fréquence de recombinaison se mesure à partir des gamètes ou des descendants informatifs, et non en comptant simplement les méioses où un échange a été observé."
          },
          {
            type: "remarque",
            titre: "Deux brassages",
            texte: "Le brassage intrachromosomique crée des associations d’allèles sur un même chromosome par recombinaison. Le brassage interchromosomique résulte de la répartition des chromosomes homologues de paires différentes. Ces deux mécanismes peuvent agir au cours d’une même méiose."
          }
        ]
      },

      {
        id: "tle-svt-ch18-l3",
        titre: "Leçon 3 : Exploiter un croisement-test",
        blocs: [
          {
            type: "texte",
            titre: "Pourquoi utiliser un double récessif ?",
            texte: "Dans le croisement-test AB/ab × ab/ab, le parent double récessif produit uniquement des gamètes ab dans le modèle usuel. Le génotype du descendant révèle alors le gamète apporté par le parent étudié. Si la dominance complète et la distinction des phénotypes sont données, les phénotypes permettent aussi d’identifier ces gamètes."
          },
          {
            type: "tableau",
            titre: "Correspondance entre gamètes et descendants",
            entetes: ["Gamète du parent AB/ab", "Génotype avec ab", "Catégorie"],
            lignes: [
              ["AB", "AaBb", "Parentale"],
              ["ab", "aabb", "Parentale"],
              ["Ab", "Aabb", "Recombinée"],
              ["aB", "aaBb", "Recombinée"]
            ]
          },
          {
            type: "definition",
            titre: "Fréquence de recombinaison",
            texte: "Dans un croisement-test informatif, la fréquence observée de recombinaison est le nombre de descendants issus de gamètes recombinés divisé par le nombre total de descendants étudiés. Multipliée par 100, elle s’exprime en pourcentage."
          },
          {
            type: "exemple",
            titre: "Calcul détaillé",
            texte: "On observe 410 descendants de type AB, 390 de type ab, 105 de type Ab et 95 de type aB, les lettres désignant les gamètes du parent étudié. Total : 410 + 390 + 105 + 95 = 1 000. Les recombinés sont Ab et aB : 105 + 95 = 200. La fréquence observée est 200 / 1 000 = 0,20, soit 20 %."
          },
          {
            type: "methode",
            titre: "Calculer une fréquence",
            texte: "1. Identifier la disposition parentale donnée ou justifiée.\n2. Classer les quatre types en parentaux et recombinés.\n3. Additionner les effectifs recombinés et calculer l’effectif total.\n4. Diviser l’effectif recombiné par l’effectif total.\n5. Multiplier par 100 pour obtenir un pourcentage.\n6. Conclure en rappelant que la valeur est une estimation fondée sur l’échantillon et les hypothèses du croisement."
          },
          {
            type: "remarque",
            titre: "Pourquoi préciser les hypothèses ?",
            texte: "Le calcul suppose notamment que les classes observées identifient correctement les gamètes du parent étudié et qu’aucune sélection importante ne modifie les proportions de descendants observés. Si ces conditions ne sont pas vérifiées, les effectifs peuvent ne pas refléter directement les fréquences des gamètes."
          }
        ]
      },

      {
        id: "tle-svt-ch18-l4",
        titre: "Leçon 4 : Liaison et distance génétique",
        blocs: [
          {
            type: "texte",
            titre: "Du pourcentage à une carte",
            texte: "Pour deux loci proches, on utilise souvent la fréquence de recombinaison comme estimation de leur distance génétique : 1 % de recombinaison correspond approximativement à 1 centimorgan, noté 1 cM. Ainsi, une fréquence de 20 % conduit à une estimation simple d’environ 20 cM dans ce modèle."
          },
          {
            type: "remarque",
            titre: "Une estimation limitée",
            texte: "La distance génétique n’est pas une distance physique mesurée en nombre de nucléotides. Des crossing-over multiples peuvent ne pas être détectés par l’étude de deux loci seulement. Pour des loci éloignés, la fréquence observée peut donc sous-estimer la distance génétique réelle."
          },
          {
            type: "texte",
            titre: "Une fréquence proche de 50 %",
            texte: "Dans le modèle classique, la fréquence de recombinaison entre deux loci ne dépasse pas 50 %. Une fréquence observée proche de 50 % est compatible avec une transmission indépendante : les gènes peuvent être sur des chromosomes différents ou très éloignés sur un même chromosome. L’observation d’environ 50 % ne suffit donc pas à prouver qu’ils sont sur des chromosomes différents."
          },
          {
            type: "remarque",
            titre: "Valeur observée et valeur théorique",
            texte: "Dans un échantillon fini, une fréquence observée peut dépasser légèrement 50 % par fluctuation. Le plafond de 50 % concerne la fréquence théorique de recombinaison du modèle classique, pas chaque résultat expérimental."
          },
          {
            type: "methode",
            titre: "Conclure avec prudence",
            texte: "Pour interpréter un croisement-test :\n1. Vérifier quels types sont parentaux et recombinés.\n2. Calculer la fréquence observée et comparer les classes.\n3. Une fréquence nettement inférieure à 50 % peut soutenir une liaison génétique, si les hypothèses sont adaptées.\n4. Une valeur proche de 50 % est compatible avec l’indépendance, sans prouver que les gènes sont sur des chromosomes différents.\n5. Pour une estimation de distance, signaler les limites liées notamment aux échanges multiples."
          },
          {
            type: "exemple",
            titre: "Deux interprétations différentes",
            texte: "Une fréquence observée de 10 % dans un croisement-test informatif soutient une liaison et donne une estimation simple d’environ 10 cM. Une fréquence proche de 50 % est compatible avec une transmission indépendante, mais ne permet pas à elle seule de choisir entre chromosomes différents et loci très éloignés sur un même chromosome."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Que signifie l’expression « deux gènes liés » ?",
        correction: "Deux gènes sont physiquement liés lorsqu’ils sont situés sur un même chromosome."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que précise la notation AB/ab ?",
        correction: "Elle indique qu’un chromosome homologue porte les allèles A et B, tandis que l’autre porte a et b."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pour un individu AB/ab, quelles sont les associations parentales et recombinées ?",
        correction: "Les associations parentales sont AB et ab. Les associations recombinées sont Ab et aB."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À quelle étape de la méiose un crossing-over peut-il se produire ? Entre quelles chromatides ?",
        correction: "Il peut se produire en prophase I, entre chromatides non sœurs de chromosomes homologues."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pourquoi la notation AaBb seule ne suffit-elle pas à identifier les associations parentales ?",
        correction: "Elle indique les allèles présents, mais pas leur disposition sur les homologues. L’individu pourrait notamment être AB/ab ou Ab/aB."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans un croisement-test à deux gènes, quel type de gamète produit le parent aabb dans le modèle usuel ?",
        correction: "Il produit uniquement des gamètes ab."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour un individu Ab/aB, classe AB, Ab, aB et ab en associations parentales et recombinées.",
        correction: "Les associations parentales sont Ab et aB. Les associations recombinées sont AB et ab."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans le croisement-test AB/ab × ab/ab, quel génotype descendant résulte du gamète Ab du parent étudié ?",
        correction: "Le parent testeur apporte ab. L’association Ab avec ab donne le génotype Aabb."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un croisement-test informatif, on compte 80 descendants recombinés sur 400 descendants. Calcule la fréquence observée de recombinaison.",
        correction: "La fréquence est 80 / 400 = 0,20, soit 20 %."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour AB/ab, on observe les effectifs suivants : AB = 180, ab = 170, Ab = 25 et aB = 25. Calcule la fréquence observée de recombinaison.",
        correction: "Le total est 180 + 170 + 25 + 25 = 400. Les recombinés Ab et aB sont au nombre de 25 + 25 = 50. La fréquence observée est 50 / 400 = 0,125, soit 12,5 %."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans l’approximation simple utilisée pour deux loci proches, quelle distance génétique correspond à une fréquence de recombinaison de 8 % ?",
        correction: "Dans cette approximation, 1 % correspond à environ 1 cM. Une fréquence de 8 % donne donc une estimation d’environ 8 cM."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une fréquence de recombinaison proche de 50 % prouve-t-elle que les deux gènes sont sur des chromosomes différents ?",
        correction: "Non. Elle est compatible avec une transmission indépendante, mais les gènes peuvent aussi être très éloignés sur un même chromosome."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Dans un modèle d’un crossing-over simple entre les deux loci d’un individu AB/ab, combien des quatre chromatides représentées sont recombinées ? Pourquoi cela ne signifie-t-il pas que tous les gamètes de l’organisme seront recombinés ?",
        correction: "Deux des quatre chromatides représentées sont recombinées : Ab et aB. Ce résultat concerne un échange simple dans une méiose donnée. Toutes les méioses ne présentent pas nécessairement cet échange et les quatre chromatides de l’exemple ne sont pas toutes recombinées."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : on réalise le croisement-test AB/ab × ab/ab. Les phénotypes permettent d’identifier les gamètes du premier parent. On observe : AB = 360, ab = 340, Ab = 160 et aB = 140. On suppose que la survie des descendants ne modifie pas les proportions.\n1. Quels types sont parentaux et quels types sont recombinés ?\n2. Calcule l’effectif total et l’effectif recombiné.\n3. Calcule la fréquence observée de recombinaison.\n4. Donne une estimation simple de la distance génétique et précise une limite.\n5. Pourquoi cette fréquence ne correspond-elle pas nécessairement à la proportion de méioses ayant connu un crossing-over ?",
        correction: "1. Pour AB/ab, les types parentaux sont AB et ab ; les recombinés sont Ab et aB.\n2. Total : 360 + 340 + 160 + 140 = 1 000. Recombinés : 160 + 140 = 300.\n3. La fréquence observée est 300 / 1 000 = 0,30, soit 30 %.\n4. L’estimation simple est d’environ 30 cM. Elle peut sous-estimer la distance, car certains échanges multiples ne sont pas détectés par l’étude de deux loci.\n5. Un crossing-over simple ne concerne que deux des quatre chromatides du modèle. De plus, plusieurs échanges peuvent se produire : la fréquence des gamètes recombinés n’est donc pas simplement la fréquence des méioses avec crossing-over."
      }
    ]
  }
]);
