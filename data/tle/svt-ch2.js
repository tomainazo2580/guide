enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch2",
    titre: "Chapitre 2 : Structure et rôle de l’ADN",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch2-l1",
        titre: "Leçon 1 : Localisation et organisation de l’ADN",
        blocs: [
          {
            type: "introduction",
            titre: "Une molécule porteuse d’information",
            texte: "L’ADN, ou acide désoxyribonucléique, porte une grande partie de l’information génétique des êtres vivants. Son organisation permet de comprendre comment une cellule conserve, utilise et transmet cette information."
          },
          {
            type: "texte",
            titre: "Où se trouve l’ADN ?",
            texte: "Dans une cellule eucaryote, l’essentiel de l’ADN se trouve dans le noyau. Les mitochondries possèdent également de l’ADN ; chez les végétaux et les algues, les chloroplastes en contiennent aussi.\nChez les bactéries, qui n’ont pas de noyau délimité par une enveloppe, le chromosome se trouve principalement dans une région appelée nucléoïde. Certaines bactéries possèdent aussi de petites molécules d’ADN appelées plasmides."
          },
          {
            type: "definition",
            titre: "De l’ADN au chromosome",
            texte: "Dans le noyau des cellules eucaryotes, l’ADN est associé à des protéines : cet ensemble forme la chromatine. Un chromosome correspond à une longue molécule d’ADN associée à des protéines, pour un chromosome à une chromatide.\nAprès réplication, un chromosome dupliqué possède deux chromatides sœurs : chacune contient une molécule d’ADN."
          },
          {
            type: "schema",
            titre: "Des échelles différentes",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 210' role='img' aria-label='Cellule, noyau, chromosome et ADN représentés à des échelles différentes'><rect width='720' height='210' fill='white'/><ellipse cx='80' cy='95' rx='55' ry='48' fill='#e4f4ff' stroke='#367' stroke-width='2'/><circle cx='80' cy='95' r='20' fill='#e9ddf8' stroke='#758' stroke-width='2'/><text x='53' y='165' font-size='15'>cellule</text><path d='M145 95 L200 95' stroke='#333' stroke-width='2'/><path d='M190 89 L202 95 L190 101' fill='none' stroke='#333' stroke-width='2'/><circle cx='255' cy='95' r='42' fill='#e9ddf8' stroke='#758' stroke-width='2'/><text x='230' y='165' font-size='15'>noyau</text><path d='M305 95 L360 95' stroke='#333' stroke-width='2'/><path d='M350 89 L362 95 L350 101' fill='none' stroke='#333' stroke-width='2'/><path d='M405 48 C390 72 390 82 410 95 C390 108 390 120 405 145 M445 48 C460 72 460 82 440 95 C460 108 460 120 445 145' fill='none' stroke='#5d65ad' stroke-width='8' stroke-linecap='round'/><line x1='410' y1='95' x2='440' y2='95' stroke='#333' stroke-width='3'/><text x='375' y='180' font-size='15'>chromosome</text><path d='M475 95 L525 95' stroke='#333' stroke-width='2'/><path d='M515 89 L527 95 L515 101' fill='none' stroke='#333' stroke-width='2'/><path d='M555 45 C610 65 545 85 600 105 C655 125 590 145 640 160 M600 45 C545 65 610 85 555 105 C500 125 565 145 515 160' fill='none' stroke='#397' stroke-width='3'/><text x='570' y='185' font-size='15'>ADN</text></svg>",
            legende: "Représentation schématique à des échelles différentes. Le chromosome dessiné possède deux chromatides ; chacune contient une molécule d’ADN."
          },
          {
            type: "remarque",
            titre: "ADN et chromatides",
            texte: "Après réplication, les deux chromatides sœurs restent associées : elles constituent encore un seul chromosome avant leur séparation. Il ne faut pas confondre le nombre de chromosomes avec le nombre de molécules d’ADN."
          },
          {
            type: "exemple",
            titre: "Compter les molécules d’ADN",
            texte: "Une cellule possède 6 chromosomes à une chromatide : elle possède alors 6 molécules d’ADN dans ces chromosomes.\nAprès réplication, avant séparation des chromatides, elle possède toujours 6 chromosomes, mais 12 chromatides et donc 12 molécules d’ADN dans ces chromosomes."
          }
        ]
      },

      {
        id: "tle-svt-ch2-l2",
        titre: "Leçon 2 : La double hélice et les nucléotides",
        blocs: [
          {
            type: "definition",
            titre: "Deux brins complémentaires",
            texte: "Une molécule d’ADN est généralement constituée de deux brins associés en double hélice. Chaque brin est une succession de nucléotides.\nLes deux brins sont antiparallèles : ils sont orientés en sens opposés, notés 5′ vers 3′ pour l’un et 3′ vers 5′ pour l’autre."
          },
          {
            type: "definition",
            titre: "Constitution d’un nucléotide",
            texte: "Un nucléotide de l’ADN comprend trois éléments : un sucre appelé désoxyribose, un groupe phosphate et une base azotée.\nIl existe quatre bases dans l’ADN : adénine A, thymine T, cytosine C et guanine G."
          },
          {
            type: "texte",
            titre: "Squelette et bases",
            texte: "Dans chaque brin, les sucres et les phosphates forment un squelette continu. Les bases sont orientées vers l’intérieur de la double hélice et s’apparient avec celles de l’autre brin."
          },
          {
            type: "definition",
            titre: "Complémentarité des bases",
            texte: "Dans l’ADN double brin étudié ici, A s’apparie avec T et C s’apparie avec G. Les bases complémentaires sont associées par des liaisons hydrogène.\nConnaître la séquence d’un brin permet donc de déterminer la séquence complémentaire de l’autre brin."
          },
          {
            type: "schema",
            titre: "Deux brins complémentaires et antiparallèles",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 280' role='img' aria-label='Deux brins d’ADN antiparallèles avec appariements A T et C G'><rect width='650' height='280' fill='white'/><line x1='150' y1='50' x2='150' y2='220' stroke='#397' stroke-width='5'/><line x1='350' y1='50' x2='350' y2='220' stroke='#467' stroke-width='5'/><text x='105' y='48' font-size='17'>5′</text><text x='105' y='240' font-size='17'>3′</text><text x='365' y='48' font-size='17'>3′</text><text x='365' y='240' font-size='17'>5′</text><text x='190' y='85' font-size='20'>A</text><text x='295' y='85' font-size='20'>T</text><text x='190' y='125' font-size='20'>C</text><text x='295' y='125' font-size='20'>G</text><text x='190' y='165' font-size='20'>G</text><text x='295' y='165' font-size='20'>C</text><text x='190' y='205' font-size='20'>T</text><text x='295' y='205' font-size='20'>A</text><line x1='150' y1='78' x2='185' y2='78' stroke='#333'/><line x1='315' y1='78' x2='350' y2='78' stroke='#333'/><line x1='215' y1='78' x2='290' y2='78' stroke='#777' stroke-dasharray='4 4'/><line x1='150' y1='118' x2='185' y2='118' stroke='#333'/><line x1='315' y1='118' x2='350' y2='118' stroke='#333'/><line x1='215' y1='118' x2='290' y2='118' stroke='#777' stroke-dasharray='4 4'/><line x1='150' y1='158' x2='185' y2='158' stroke='#333'/><line x1='315' y1='158' x2='350' y2='158' stroke='#333'/><line x1='215' y1='158' x2='290' y2='158' stroke='#777' stroke-dasharray='4 4'/><line x1='150' y1='198' x2='185' y2='198' stroke='#333'/><line x1='315' y1='198' x2='350' y2='198' stroke='#333'/><line x1='215' y1='198' x2='290' y2='198' stroke='#777' stroke-dasharray='4 4'/><text x='410' y='100' font-size='16'>A avec T</text><text x='410' y='130' font-size='16'>C avec G</text><text x='410' y='175' font-size='15'>Brins représentés</text><text x='410' y='197' font-size='15'>déroulés</text></svg>",
            legende: "Les deux brins sont représentés déroulés pour faciliter la lecture. Les pointillés représentent les interactions entre bases complémentaires."
          },
          {
            type: "exemple",
            titre: "Écrire le brin complémentaire",
            texte: "Pour le brin 5′–A C G T–3′, on place en face les bases complémentaires :\n5′–A C G T–3′\n3′–T G C A–5′.\nLes deux brins sont écrits ici l’un en face de l’autre : leurs orientations sont opposées."
          }
        ]
      },

      {
        id: "tle-svt-ch2-l3",
        titre: "Leçon 3 : La séquence porte l’information",
        blocs: [
          {
            type: "definition",
            titre: "Séquence d’un brin d’ADN",
            texte: "La séquence est l’ordre des nucléotides le long d’un brin. On la représente par la succession des lettres A, T, C et G, généralement écrite dans le sens 5′ vers 3′.\nDeux séquences composées des mêmes bases peuvent porter des informations différentes si l’ordre de ces bases change."
          },
          {
            type: "texte",
            titre: "Gènes et produits",
            texte: "Un gène est une région d’ADN dont l’information permet la production d’un ARN fonctionnel. Pour certains gènes, cet ARN sert ensuite à produire une protéine.\nL’utilisation de l’information génétique passe notamment par la transcription de l’ADN en ARN. Pour les gènes codant une protéine, la traduction de l’ARN conduit à une chaîne d’acides aminés. Ces étapes seront détaillées plus loin."
          },
          {
            type: "schema",
            titre: "De l’information à un produit",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 180' role='img' aria-label='Un gène est transcrit en ARN et certains ARN permettent la production d’une protéine'><rect width='700' height='180' fill='white'/><rect x='20' y='55' width='120' height='55' rx='8' fill='#e9ddf8' stroke='#758'/><text x='36' y='88' font-size='17'>Gène ADN</text><path d='M145 82 L245 82' stroke='#333' stroke-width='2'/><path d='M235 76 L247 82 L235 88' fill='none' stroke='#333' stroke-width='2'/><text x='155' y='65' font-size='13'>transcription</text><rect x='250' y='55' width='100' height='55' rx='8' fill='#e6f3ff' stroke='#467'/><text x='278' y='88' font-size='17'>ARN</text><path d='M355 82 L455 82' stroke='#333' stroke-width='2'/><path d='M445 76 L457 82 L445 88' fill='none' stroke='#333' stroke-width='2'/><text x='365' y='65' font-size='13'>traduction</text><rect x='460' y='55' width='165' height='55' rx='8' fill='#e9f7e9' stroke='#476'/><text x='480' y='88' font-size='17'>protéine</text><text x='220' y='145' font-size='15'>La traduction concerne les ARN qui codent une protéine.</text></svg>",
            legende: "Schéma simplifié. Certains ARN sont fonctionnels sans être traduits en protéines."
          },
          {
            type: "definition",
            titre: "Allèles et variations",
            texte: "Deux allèles d’un même gène sont des versions qui diffèrent par leur séquence d’ADN. Une modification de la séquence est appelée mutation.\nUne mutation peut être sans effet visible, modifier le fonctionnement d’une cellule ou avoir d’autres conséquences selon sa nature et son emplacement."
          },
          {
            type: "exemple",
            titre: "Comparer deux séquences",
            texte: "Séquence 1 : 5′–A T G C C A–3′.\nSéquence 2 : 5′–A T G T C A–3′.\nAu quatrième emplacement, C est remplacé par T. Les deux séquences diffèrent par une substitution. Avec ces seules informations, on ne peut pas conclure à un effet sur un caractère."
          },
          {
            type: "remarque",
            titre: "L’ADN ne suffit pas à décrire tout un caractère",
            texte: "La relation entre séquence d’ADN et caractère observable peut faire intervenir de nombreuses étapes, plusieurs gènes et l’environnement. Une différence de séquence n’entraîne donc pas automatiquement une différence visible."
          }
        ]
      },

      {
        id: "tle-svt-ch2-l4",
        titre: "Leçon 4 : Complémentarité et transmission de l’information",
        blocs: [
          {
            type: "introduction",
            titre: "Pourquoi la complémentarité est-elle importante ?",
            texte: "Avant certaines divisions cellulaires, l’ADN est copié. La complémentarité des bases permet à chaque brin de servir de modèle pour la formation d’un nouveau brin. Ce processus, appelé réplication, sera étudié en détail au chapitre suivant."
          },
          {
            type: "texte",
            titre: "Principe simplifié de la réplication",
            texte: "Les deux brins d’une molécule d’ADN se séparent localement. Chacun sert de modèle à la formation d’un brin complémentaire.\nChaque molécule obtenue contient un brin provenant de la molécule initiale et un brin nouvellement synthétisé : la réplication est dite semi-conservative."
          },
          {
            type: "schema",
            titre: "Principe semi-conservatif",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 240' role='img' aria-label='Une molécule initiale donne deux molécules comportant chacune un ancien et un nouveau brin'><rect width='700' height='240' fill='white'/><line x1='75' y1='55' x2='75' y2='155' stroke='#3268a8' stroke-width='5'/><line x1='105' y1='55' x2='105' y2='155' stroke='#3268a8' stroke-width='5'/><text x='25' y='190' font-size='15'>ADN initial</text><path d='M145 105 L245 105' stroke='#333' stroke-width='2'/><path d='M235 99 L247 105 L235 111' fill='none' stroke='#333' stroke-width='2'/><text x='155' y='85' font-size='14'>réplication</text><line x1='320' y1='55' x2='320' y2='155' stroke='#3268a8' stroke-width='5'/><line x1='350' y1='55' x2='350' y2='155' stroke='#dd7a35' stroke-width='5'/><line x1='465' y1='55' x2='465' y2='155' stroke='#3268a8' stroke-width='5'/><line x1='495' y1='55' x2='495' y2='155' stroke='#dd7a35' stroke-width='5'/><text x='280' y='190' font-size='15'>molécule 1</text><text x='430' y='190' font-size='15'>molécule 2</text><line x1='540' y1='70' x2='575' y2='70' stroke='#3268a8' stroke-width='5'/><text x='585' y='75' font-size='14'>ancien brin</text><line x1='540' y1='115' x2='575' y2='115' stroke='#dd7a35' stroke-width='5'/><text x='585' y='120' font-size='14'>nouveau brin</text></svg>",
            legende: "Chaque molécule fille contient un ancien brin et un nouveau brin. Les brins sont dessinés droits pour simplifier."
          },
          {
            type: "methode",
            titre: "Écrire une séquence complémentaire",
            texte: "1. Repérer le sens du brin donné : 5′ vers 3′ ou 3′ vers 5′.\n2. Écrire en face de chaque base sa complémentaire : A avec T, C avec G.\n3. Indiquer le sens opposé sur le nouveau brin.\n4. Si l’énoncé demande la séquence complémentaire dans le sens 5′ vers 3′, lire ce nouveau brin depuis son extrémité 5′."
          },
          {
            type: "exemple",
            titre: "Attention au sens de lecture",
            texte: "Brin donné : 5′–A A C G–3′.\nBrin complémentaire placé en face : 3′–T T G C–5′.\nSi l’on demande ce brin complémentaire dans le sens 5′ vers 3′, on le lit de droite à gauche : 5′–C G T T–3′."
          },
          {
            type: "remarque",
            titre: "Fidélité et mutations",
            texte: "La réplication est généralement très fidèle, mais des erreurs peuvent survenir. Des systèmes de correction et de réparation existent ; une modification non corrigée peut devenir une mutation. Les conséquences éventuelles dépendent de la séquence et des cellules concernées."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Que signifie le sigle ADN ?",
        correction: "ADN signifie acide désoxyribonucléique."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Citer les quatre bases azotées présentes dans l’ADN.",
        correction: "Les quatre bases sont l’adénine A, la thymine T, la cytosine C et la guanine G."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quels sont les trois éléments d’un nucléotide de l’ADN ?",
        correction: "Un nucléotide comprend un désoxyribose, un groupe phosphate et une base azotée."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelles bases s’apparient dans l’ADN double brin ?",
        correction: "L’adénine A s’apparie avec la thymine T. La cytosine C s’apparie avec la guanine G."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans une cellule eucaryote, citer deux lieux où l’on peut trouver de l’ADN.",
        correction: "On trouve de l’ADN notamment dans le noyau et dans les mitochondries. Les chloroplastes en contiennent également dans les cellules qui en possèdent."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Écrire en face le brin complémentaire de 5′–A T C G–3′ en indiquant son orientation.",
        correction: "On applique A–T et C–G, et les orientations sont opposées :\n5′–A T C G–3′\n3′–T A G C–5′."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le brin complémentaire placé en face de 5′–A A C G–3′ est 3′–T T G C–5′. Écrire ce brin complémentaire dans le sens 5′ vers 3′.",
        correction: "Le brin complémentaire se lit depuis son extrémité 5′, située ici à droite. Il s’écrit donc 5′–C G T T–3′."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Que signifie l’expression « les deux brins de l’ADN sont antiparallèles » ?",
        correction: "Les deux brins ont des orientations opposées : si l’un est orienté de 5′ vers 3′, l’autre est orienté de 3′ vers 5′ lorsqu’on les regarde dans la même direction."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une cellule possède 10 chromosomes à une chromatide. Après réplication et avant séparation des chromatides, combien possède-t-elle de chromosomes, de chromatides et de molécules d’ADN dans ces chromosomes ?",
        correction: "Le nombre de chromosomes reste égal à 10. Chaque chromosome possède deux chromatides : il y a donc 20 chromatides. Chaque chromatide contenant une molécule d’ADN, il y a 20 molécules d’ADN dans ces chromosomes."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Deux séquences sont 5′–A C G T–3′ et 5′–A G C T–3′. Contiennent-elles les mêmes types de bases ? Sont-elles identiques ?",
        correction: "Elles contiennent toutes deux les bases A, C, G et T, mais leur ordre diffère aux deuxième et troisième positions. Les séquences ne sont donc pas identiques."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pourquoi la réplication de l’ADN est-elle dite semi-conservative ?",
        correction: "Chaque molécule d’ADN formée contient un brin provenant de la molécule initiale et un brin nouvellement synthétisé."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un fragment d’ADN double brin contient 100 paires de bases. Sur l’ensemble des deux brins, il possède 30 bases A. Combien possède-t-il de bases T, C et G ?",
        correction: "Dans l’ADN double brin, chaque A est apparié à un T : il y a donc 30 T. Ces bases forment 30 paires A–T.\nIl reste 100 − 30 = 70 paires C–G. Il y a donc 70 C et 70 G.\nVérification : 30 + 30 + 70 + 70 = 200 bases, soit deux bases pour chacune des 100 paires."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Comparer les séquences 5′–A T G C C A–3′ et 5′–A T G T C A–3′. Identifier la différence. Peut-on conclure, avec ces seules données, qu’un caractère visible est modifié ?",
        correction: "La quatrième base est C dans la première séquence et T dans la seconde : il s’agit d’une substitution entre ces deux séquences.\nNon, les seules séquences données ne permettent pas de conclure à une modification visible. L’effet dépend notamment de l’emplacement de la variation et de ses conséquences sur l’expression du gène."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : une cellule possède 2n = 6 chromosomes à une chromatide. Un fragment de l’un de ses brins d’ADN est 5′–A G T C C A–3′. 1. Écrire le brin complémentaire en face avec son orientation. 2. Écrire ce brin complémentaire dans le sens 5′ vers 3′. 3. Après réplication et avant séparation des chromatides, déterminer le nombre de chromosomes, de chromatides et de molécules d’ADN dans ces chromosomes. 4. Expliquer ce que signifie « semi-conservative ».",
        correction: "1. En appliquant la complémentarité A–T et C–G :\n5′–A G T C C A–3′\n3′–T C A G G T–5′.\n2. Le brin complémentaire lu depuis son extrémité 5′ s’écrit 5′–T G G A C T–3′.\n3. La cellule possède toujours 6 chromosomes. Chacun ayant deux chromatides, elle possède 12 chromatides et donc 12 molécules d’ADN dans ces chromosomes.\n4. Chaque molécule d’ADN obtenue contient un brin de la molécule initiale et un brin nouvellement synthétisé."
      }
    ]
  }
]);
