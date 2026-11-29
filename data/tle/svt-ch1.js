enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch1",
    titre: "Chapitre 1 : Rappels : cellule, chromosomes et information génétique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch1-l1",
        titre: "Leçon 1 : La cellule, unité du vivant",
        blocs: [
          {
            type: "introduction",
            titre: "Du corps à la cellule",
            texte: "Un organisme pluricellulaire est constitué d’un grand nombre de cellules. Ces cellules peuvent avoir des formes et des fonctions différentes, mais elles partagent une organisation de base. Comprendre la cellule est indispensable pour étudier la transmission de l’information génétique."
          },
          {
            type: "definition",
            titre: "Cellule",
            texte: "La cellule est une unité structurale et fonctionnelle du vivant. Elle est délimitée par une membrane et contient du cytoplasme ainsi que du matériel génétique. Certains êtres vivants sont constitués d’une seule cellule ; d’autres sont pluricellulaires."
          },
          {
            type: "texte",
            titre: "Cellules eucaryotes",
            texte: "Dans une cellule eucaryote, l’essentiel de l’ADN se trouve dans un noyau délimité par une enveloppe. Le cytoplasme contient notamment des organites comme les mitochondries.\nLes cellules végétales possèdent en plus une paroi et, selon leur fonction, peuvent contenir des chloroplastes et une grande vacuole."
          },
          {
            type: "schema",
            titre: "Organisation simplifiée d’une cellule eucaryote",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 620 270' role='img' aria-label='Schéma simplifié d’une cellule eucaryote avec membrane, cytoplasme et noyau'><rect width='620' height='270' fill='white'/><ellipse cx='175' cy='135' rx='135' ry='100' fill='#e4f4ff' stroke='#336b87' stroke-width='3'/><ellipse cx='175' cy='135' rx='53' ry='42' fill='#e9ddf8' stroke='#76569a' stroke-width='3'/><ellipse cx='95' cy='100' rx='19' ry='10' fill='#ffd9b3' stroke='#a66'/><ellipse cx='245' cy='185' rx='19' ry='10' fill='#ffd9b3' stroke='#a66'/><line x1='280' y1='70' x2='390' y2='45' stroke='#333'/><text x='400' y='48' font-size='16'>membrane cellulaire</text><line x1='225' y1='135' x2='390' y2='115' stroke='#333'/><text x='400' y='120' font-size='16'>noyau contenant l’ADN</text><line x1='245' y1='185' x2='390' y2='185' stroke='#333'/><text x='400' y='190' font-size='16'>mitochondrie</text><text x='70' y='245' font-size='15'>Zone bleue : cytoplasme</text></svg>",
            legende: "Schéma très simplifié d’une cellule eucaryote animale. Les formes, dimensions et nombres d’organites ne sont pas à l’échelle."
          },
          {
            type: "remarque",
            titre: "Toutes les cellules n’ont pas de noyau",
            texte: "Les bactéries sont des organismes procaryotes : elles ne possèdent pas de noyau délimité par une enveloppe. Leur matériel génétique se trouve dans la cellule, principalement dans une région appelée nucléoïde."
          },
          {
            type: "exemple",
            titre: "Des cellules spécialisées",
            texte: "Une cellule musculaire et un neurone ont des fonctions différentes. Chez un même individu, leurs cellules possèdent généralement le même génome nucléaire, mais n’expriment pas tous les mêmes gènes. Certaines cellules font exception, notamment les globules rouges humains mûrs qui n’ont plus de noyau."
          }
        ]
      },

      {
        id: "tle-svt-ch1-l2",
        titre: "Leçon 2 : Chromosomes et caryotype",
        blocs: [
          {
            type: "definition",
            titre: "Chromosome",
            texte: "Un chromosome est une structure constituée d’ADN associé à des protéines. Dans le noyau, l’ADN est présent sous forme de chromatine. Lors de certaines étapes de la division cellulaire, les chromosomes deviennent fortement condensés et plus facilement observables."
          },
          {
            type: "texte",
            titre: "Chromosome simple et chromosome dupliqué",
            texte: "Avant la réplication de l’ADN, un chromosome possède une chromatide. Après la réplication, il possède deux chromatides sœurs reliées au niveau du centromère. Ces chromatides contiennent deux molécules d’ADN généralement identiques, issues de la copie de l’ADN.\nUn chromosome à deux chromatides reste un seul chromosome jusqu’à la séparation de ses chromatides."
          },
          {
            type: "schema",
            titre: "Un chromosome avant et après duplication",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 660 250' role='img' aria-label='Chromosome à une chromatide puis chromosome à deux chromatides sœurs'><rect width='660' height='250' fill='white'/><path d='M105 45 C88 80 88 105 105 125 C88 145 88 170 105 205' fill='none' stroke='#5d65ad' stroke-width='12' stroke-linecap='round'/><text x='38' y='235' font-size='16'>une chromatide</text><path d='M210 125 L300 125' stroke='#333' stroke-width='2'/><path d='M290 119 L302 125 L290 131' fill='none' stroke='#333' stroke-width='2'/><text x='215' y='105' font-size='14'>duplication</text><path d='M405 45 C390 80 390 105 420 125 C390 145 390 170 405 205' fill='none' stroke='#5d65ad' stroke-width='12' stroke-linecap='round'/><path d='M465 45 C480 80 480 105 450 125 C480 145 480 170 465 205' fill='none' stroke='#5d65ad' stroke-width='12' stroke-linecap='round'/><line x1='420' y1='125' x2='450' y2='125' stroke='#333' stroke-width='5'/><text x='355' y='235' font-size='16'>deux chromatides sœurs</text><text x='490' y='130' font-size='14'>centromère</text><line x1='485' y1='125' x2='440' y2='125' stroke='#333'/></svg>",
            legende: "Représentation schématique : avant et après réplication, il s’agit d’un chromosome. Après réplication, il comporte deux chromatides sœurs."
          },
          {
            type: "definition",
            titre: "Caryotype",
            texte: "Un caryotype est une représentation ordonnée des chromosomes d’une cellule, généralement observés lorsqu’ils sont condensés. Ils sont classés notamment selon leur taille et leur forme."
          },
          {
            type: "texte",
            titre: "Chromosomes homologues",
            texte: "Dans une cellule diploïde, les chromosomes sont généralement organisés en paires de chromosomes homologues. Les deux chromosomes d’une paire portent les mêmes gènes aux mêmes emplacements, mais peuvent porter des allèles différents. L’un provient habituellement de la mère et l’autre du père."
          },
          {
            type: "exemple",
            titre: "Caryotype humain",
            texte: "La plupart des cellules somatiques humaines sont diploïdes et possèdent 46 chromosomes : 22 paires d’autosomes et deux chromosomes sexuels, généralement XX ou XY. Les gamètes humains possèdent normalement 23 chromosomes.\nCes nombres décrivent la situation habituelle ; certaines cellules ou situations chromosomiques constituent des exceptions."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre",
            texte: "Deux chromatides sœurs sont les deux copies d’un même chromosome après réplication. Deux chromosomes homologues sont les deux chromosomes d’une même paire dans une cellule diploïde. Ce ne sont pas les mêmes structures."
          }
        ]
      },

      {
        id: "tle-svt-ch1-l3",
        titre: "Leçon 3 : ADN, gènes et allèles",
        blocs: [
          {
            type: "introduction",
            titre: "Des chromosomes aux caractères",
            texte: "L’information génétique est portée par l’ADN. Certaines régions de cet ADN sont des gènes. La manière dont les gènes s’expriment, ainsi que l’environnement et d’autres facteurs, contribue aux caractères observables."
          },
          {
            type: "definition",
            titre: "ADN",
            texte: "L’ADN, ou acide désoxyribonucléique, est une molécule constituée de deux brins associés en double hélice. Chaque brin est une succession de nucléotides. La séquence des nucléotides porte l’information génétique."
          },
          {
            type: "definition",
            titre: "Gène et allèle",
            texte: "Un gène est une portion d’ADN qui porte une information nécessaire à la production d’un ARN fonctionnel, et pour certains gènes, d’une protéine.\nUn allèle est une version d’un gène. Des allèles d’un même gène peuvent présenter des différences dans leur séquence d’ADN."
          },
          {
            type: "definition",
            titre: "Locus",
            texte: "Le locus est l’emplacement d’un gène ou d’une séquence sur un chromosome. Sur deux chromosomes homologues, un même gène occupe normalement le même locus."
          },
          {
            type: "schema",
            titre: "Deux chromosomes homologues et un gène",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 240' role='img' aria-label='Deux chromosomes homologues portant les allèles A et a au même locus'><rect width='650' height='240' fill='white'/><rect x='115' y='35' width='45' height='170' rx='20' fill='#c6d9ff' stroke='#466'/><rect x='245' y='35' width='45' height='170' rx='20' fill='#ffd9c7' stroke='#a65'/><rect x='115' y='95' width='45' height='22' fill='#526ca8'/><rect x='245' y='95' width='45' height='22' fill='#b66a46'/><text x='130' y='112' font-size='18' fill='white'>A</text><text x='260' y='112' font-size='18' fill='white'>a</text><line x1='295' y1='106' x2='375' y2='106' stroke='#333'/><text x='385' y='100' font-size='16'>même locus</text><text x='385' y='123' font-size='16'>allèles éventuellement différents</text><text x='85' y='230' font-size='15'>paire de chromosomes homologues</text></svg>",
            legende: "Les chromosomes homologues portent le même gène au même locus. Dans cet exemple, leurs allèles sont différents : A et a."
          },
          {
            type: "definition",
            titre: "Génome",
            texte: "Le génome est l’ensemble du matériel génétique d’une cellule ou d’un organisme. Chez les eucaryotes, il comprend l’ADN nucléaire et l’ADN présent dans certains organites, notamment les mitochondries."
          },
          {
            type: "exemple",
            titre: "Deux versions d’un gène",
            texte: "Pour un gène considéré, un individu diploïde peut porter l’allèle A sur un chromosome et l’allèle a sur son homologue. Son génotype pour ce gène est alors noté A/a."
          }
        ]
      },

      {
        id: "tle-svt-ch1-l4",
        titre: "Leçon 4 : Génotype, phénotype et transmission",
        blocs: [
          {
            type: "definition",
            titre: "Génotype et phénotype",
            texte: "Le génotype décrit les allèles possédés par un individu pour un ou plusieurs gènes étudiés.\nLe phénotype correspond aux caractères observables à une échelle donnée : organisme, cellule ou molécule. Il résulte de l’expression des gènes et peut être influencé par l’environnement."
          },
          {
            type: "definition",
            titre: "Diploïde et haploïde",
            texte: "Une cellule diploïde possède généralement deux exemplaires de chaque chromosome, organisés en paires : on note 2n le nombre de chromosomes.\nUne cellule haploïde possède généralement un exemplaire de chaque type de chromosome : on note n. Chez l’être humain, les gamètes sont normalement haploïdes."
          },
          {
            type: "schema",
            titre: "Transmission du nombre de chromosomes",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 220' role='img' aria-label='Deux gamètes haploïdes fusionnent pour former une cellule diploïde'><rect width='700' height='220' fill='white'/><circle cx='110' cy='95' r='45' fill='#e3f4ff' stroke='#467' stroke-width='2'/><text x='78' y='101' font-size='18'>n = 23</text><circle cx='260' cy='95' r='45' fill='#ffe7dc' stroke='#a65' stroke-width='2'/><text x='228' y='101' font-size='18'>n = 23</text><text x='178' y='103' font-size='24'>+</text><path d='M320 95 L430 95' stroke='#333' stroke-width='2'/><path d='M420 89 L432 95 L420 101' fill='none' stroke='#333' stroke-width='2'/><text x='330' y='75' font-size='15'>fécondation</text><circle cx='520' cy='95' r='58' fill='#e9f7e9' stroke='#476' stroke-width='2'/><text x='475' y='101' font-size='18'>2n = 46</text><text x='55' y='175' font-size='15'>deux gamètes</text><text x='462' y='185' font-size='15'>cellule-œuf</text></svg>",
            legende: "Dans le cas humain habituel, deux gamètes à 23 chromosomes fusionnent et forment une cellule-œuf à 46 chromosomes."
          },
          {
            type: "texte",
            titre: "Mitose et méiose",
            texte: "La mitose produit généralement deux cellules filles ayant le même nombre de chromosomes que la cellule de départ et une information génétique nucléaire très proche.\nLa méiose produit des cellules haploïdes à partir d’une cellule diploïde et participe à la diversité génétique. Chez l’être humain, elle intervient dans la formation des gamètes.\nCes mécanismes seront détaillés dans les chapitres suivants."
          },
          {
            type: "methode",
            titre: "Lire un exercice de génétique",
            texte: "1. Identifier l’espèce et le caractère étudiés.\n2. Distinguer les chromosomes, les gènes et les allèles.\n3. Noter le génotype demandé en respectant les conventions de l’énoncé.\n4. Relier le génotype au phénotype seulement si les règles d’expression sont précisées ou connues.\n5. Tenir compte d’éventuelles influences de l’environnement."
          },
          {
            type: "remarque",
            titre: "Un caractère n’est pas toujours déterminé par un seul gène",
            texte: "Certains exercices utilisent un modèle simple à un gène. Dans la réalité, de nombreux caractères dépendent de plusieurs gènes et de l’environnement. Le modèle choisi doit donc être précisé."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Définir une cellule et citer deux éléments présents dans une cellule eucaryote animale.",
        correction: "La cellule est une unité structurale et fonctionnelle du vivant. Une cellule eucaryote animale possède notamment une membrane cellulaire et un noyau ; elle contient aussi du cytoplasme."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Les bactéries possèdent-elles un noyau délimité par une enveloppe ? Où se trouve leur matériel génétique ?",
        correction: "Non. Les bactéries sont des procaryotes et ne possèdent pas de noyau délimité par une enveloppe. Leur matériel génétique se trouve dans la cellule, principalement dans une région appelée nucléoïde."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "De quoi est constitué un chromosome ?",
        correction: "Un chromosome est constitué d’ADN associé à des protéines."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Combien de chromosomes possède habituellement une cellule somatique humaine ? Combien en possède un gamète humain normal ?",
        correction: "Une cellule somatique humaine possède habituellement 46 chromosomes. Un gamète humain possède normalement 23 chromosomes."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définir un gène et un allèle.",
        correction: "Un gène est une portion d’ADN portant une information nécessaire à la production d’un ARN fonctionnel et, pour certains gènes, d’une protéine. Un allèle est une version d’un gène."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Après réplication, un chromosome possède deux chromatides. Combien de chromosomes cela représente-t-il avant la séparation des chromatides ?",
        correction: "Cela représente toujours un chromosome. Il possède deux chromatides sœurs reliées au niveau du centromère ; elles se sépareront lors de la division."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Expliquer la différence entre chromatides sœurs et chromosomes homologues.",
        correction: "Les chromatides sœurs sont les deux copies d’un même chromosome après réplication. Les chromosomes homologues sont les deux chromosomes d’une paire dans une cellule diploïde ; ils portent les mêmes gènes aux mêmes loci, mais peuvent avoir des allèles différents."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un individu possède les allèles A et a d’un gène sur deux chromosomes homologues. Où se trouvent ces deux allèles et comment peut-on noter son génotype ?",
        correction: "Ils se trouvent au même locus sur les deux chromosomes homologues. Le génotype pour le gène étudié peut être noté A/a."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Distinguer génotype et phénotype.",
        correction: "Le génotype décrit les allèles possédés pour un ou plusieurs gènes étudiés. Le phénotype correspond aux caractères observables à une échelle donnée ; il dépend de l’expression des gènes et peut être influencé par l’environnement."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule d’une espèce possède 2n = 12 chromosomes. Combien de paires de chromosomes homologues possède-t-elle ? Combien de chromosomes possède normalement un gamète de cette espèce ?",
        correction: "Si 2n = 12, la cellule diploïde possède 12 / 2 = 6 paires de chromosomes homologues. Un gamète normalement haploïde possède n = 6 chromosomes."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans le cas humain habituel, expliquer comment la fécondation rétablit le nombre diploïde de chromosomes.",
        correction: "Un gamète apporte 23 chromosomes et l’autre 23 chromosomes. Leur fusion forme une cellule-œuf à 46 chromosomes : le nombre diploïde est rétabli."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Une cellule diploïde possède 2n = 8 chromosomes. Après réplication et avant séparation des chromatides, combien possède-t-elle de chromosomes et de chromatides ?",
        correction: "La réplication ne change pas le nombre de chromosomes : il reste 8 chromosomes. Chacun possède deux chromatides sœurs. La cellule possède donc 8 × 2 = 16 chromatides."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Chez un individu, une cellule musculaire et un neurone ont généralement le même génome nucléaire. Pourquoi peuvent-ils pourtant avoir des fonctions différentes ?",
        correction: "Ces cellules spécialisées n’expriment pas nécessairement les mêmes gènes ni les mêmes quantités de produits de ces gènes. Elles fabriquent donc des molécules différentes, ce qui contribue à leurs structures et fonctions différentes."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une espèce possède 2n = 10 chromosomes dans ses cellules diploïdes. Un individu porte les allèles B et b d’un gène sur deux chromosomes homologues. 1. Combien possède-t-il de paires de chromosomes homologues ? 2. Combien de chromosomes un gamète normal possède-t-il ? 3. Combien de chromosomes et de chromatides une cellule diploïde possède-t-elle juste après réplication ? 4. Expliquer la relation entre B et b.",
        correction: "1. La cellule possède 10 / 2 = 5 paires de chromosomes homologues.\n2. Un gamète normalement haploïde possède n = 5 chromosomes.\n3. Après réplication, la cellule possède toujours 10 chromosomes. Chaque chromosome ayant deux chromatides sœurs, elle possède 20 chromatides.\n4. B et b sont deux allèles, c’est-à-dire deux versions d’un même gène. Ils occupent le même locus sur les deux chromosomes homologues. Le génotype pour ce gène peut être noté B/b."
      }
    ]
  }
]);
