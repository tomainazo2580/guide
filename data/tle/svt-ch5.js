enregistrerChapitres("tle", "svt", [
  {
    id: "tle-svt-ch5",
    titre: "Chapitre 5 : Des gènes aux protéines : transcription et traduction",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-svt-ch5-l1",
        titre: "Leçon 1 : Du gène à la protéine",
        blocs: [
          {
            type: "introduction",
            titre: "Comment l’information génétique agit-elle ?",
            texte: "Un gène est une portion d’ADN qui porte une information utilisée pour produire un ARN fonctionnel ou, dans de nombreux cas, une protéine. Les protéines participent à la structure et au fonctionnement des cellules. Certaines sont par exemple des enzymes, qui facilitent des réactions chimiques."
          },
          {
            type: "definition",
            titre: "Expression d’un gène codant une protéine",
            texte: "L’expression d’un gène codant une protéine comprend deux grandes étapes : la transcription, qui produit un ARN à partir d’un brin d’ADN, puis la traduction, qui utilise l’information portée par un ARN messager pour assembler des acides aminés."
          },
          {
            type: "schema",
            titre: "Le trajet de l’information chez une cellule eucaryote",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 250' role='img' aria-label='ADN transcrit en ARN dans le noyau puis ARN messager traduit en protéine dans le cytoplasme'><rect x='20' y='35' width='370' height='155' rx='20' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='205' y='60' text-anchor='middle' font-size='19'>Noyau</text><rect x='45' y='90' width='95' height='55' rx='8' fill='white' stroke='#2563eb'/><text x='92' y='123' text-anchor='middle' font-size='18'>ADN</text><path d='M145 117 H235' stroke='#374151' stroke-width='3'/><path d='M225 111 L235 117 L225 123' fill='none' stroke='#374151' stroke-width='3'/><text x='190' y='105' text-anchor='middle' font-size='13'>transcription</text><rect x='245' y='90' width='120' height='55' rx='8' fill='white' stroke='#16a34a'/><text x='305' y='123' text-anchor='middle' font-size='16'>ARN puis ARNm</text><path d='M370 117 H465' stroke='#374151' stroke-width='3'/><path d='M455 111 L465 117 L455 123' fill='none' stroke='#374151' stroke-width='3'/><text x='420' y='105' text-anchor='middle' font-size='13'>sortie</text><rect x='475' y='35' width='265' height='155' rx='20' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='607' y='60' text-anchor='middle' font-size='19'>Cytoplasme</text><text x='607' y='100' text-anchor='middle' font-size='16'>ARNm + ribosome</text><path d='M607 110 V140' stroke='#374151' stroke-width='3'/><path d='M601 132 L607 142 L613 132' fill='none' stroke='#374151' stroke-width='3'/><text x='607' y='165' text-anchor='middle' font-size='17'>Chaîne protéique</text><text x='380' y='225' text-anchor='middle' font-size='14'>La maturation de l’ARN est représentée de façon simplifiée.</text></svg>",
            legende: "Chez les eucaryotes, la transcription a lieu dans le noyau ; l’ARN messager mature rejoint les ribosomes dans le cytoplasme."
          },
          {
            type: "texte",
            titre: "Une protéine est une chaîne d’acides aminés",
            texte: "Une protéine est constituée d’une ou plusieurs chaînes d’acides aminés. L’ordre de ces acides aminés contribue à la forme et aux propriétés de la protéine. La séquence de l’ARN messager détermine l’ordre des acides aminés de la chaîne produite, selon les règles du code génétique."
          },
          {
            type: "remarque",
            titre: "Un modèle à préciser",
            texte: "Tous les gènes ne codent pas une protéine : certains produisent des ARN qui agissent directement. Par ailleurs, une protéine nouvellement produite peut subir des modifications et un repliement avant de devenir fonctionnelle."
          }
        ]
      },

      {
        id: "tle-svt-ch5-l2",
        titre: "Leçon 2 : La transcription",
        blocs: [
          {
            type: "definition",
            titre: "Transcription",
            texte: "La transcription est la synthèse d’un ARN à partir d’un brin d’ADN utilisé comme modèle. Une enzyme, l’ARN polymérase, lit ce brin modèle dans le sens 3′ vers 5′ et synthétise l’ARN dans le sens 5′ vers 3′."
          },
          {
            type: "tableau",
            titre: "Complémentarité entre ADN modèle et ARN",
            entetes: ["Base sur le brin modèle d’ADN", "Base ajoutée dans l’ARN"],
            lignes: [
              ["A", "U"],
              ["T", "A"],
              ["C", "G"],
              ["G", "C"]
            ]
          },
          {
            type: "texte",
            titre: "Les deux brins d’ADN",
            texte: "Pour un gène donné, un seul des deux brins d’ADN est utilisé comme modèle de transcription. L’ARN produit est complémentaire et antiparallèle à ce brin modèle. Il possède la même séquence que l’autre brin, appelé brin codant, en remplaçant T par U. Selon le gène considéré, le brin modèle peut être l’un ou l’autre des deux brins d’ADN."
          },
          {
            type: "schema",
            titre: "Exemple de transcription",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 220' role='img' aria-label='Brin codant, brin modèle et ARN complémentaire'><text x='30' y='55' font-size='17'>ADN codant</text><text x='265' y='55' font-size='20' font-family='monospace'>5′ — A T G C C A — 3′</text><text x='30' y='105' font-size='17'>ADN modèle</text><text x='265' y='105' font-size='20' font-family='monospace'>3′ — T A C G G T — 5′</text><path d='M445 115 V145' stroke='#374151' stroke-width='3'/><path d='M439 137 L445 147 L451 137' fill='none' stroke='#374151' stroke-width='3'/><text x='465' y='137' font-size='14'>transcription</text><text x='30' y='180' font-size='17'>ARN produit</text><text x='265' y='180' font-size='20' font-family='monospace' fill='#15803d'>5′ — A U G C C A — 3′</text></svg>",
            legende: "Les brins sont antiparallèles. L’ARN est complémentaire du brin modèle et ressemble au brin codant, avec U à la place de T."
          },
          {
            type: "texte",
            titre: "Étapes simplifiées",
            texte: "L’ARN polymérase se fixe dans une région permettant de démarrer la transcription. Elle ouvre localement l’ADN et assemble les nucléotides de l’ARN en utilisant le brin modèle. La transcription s’arrête ensuite selon des signaux appropriés et l’ARN est libéré."
          },
          {
            type: "texte",
            titre: "Maturation chez les eucaryotes",
            texte: "Chez les eucaryotes, le premier ARN produit à partir d’un gène codant une protéine est généralement un pré-ARN messager. Il subit une maturation : notamment, les introns sont retirés et les exons sont réunis par épissage. Une coiffe et une queue poly-A sont généralement ajoutées. L’ARN messager mature peut ensuite sortir du noyau."
          },
          {
            type: "methode",
            titre: "Déterminer une séquence d’ARN",
            texte: "1. Identifier le brin donné : modèle ou codant.\n2. Si c’est le brin modèle, écrire l’ARN complémentaire et antiparallèle : A donne U, T donne A, C donne G et G donne C.\n3. Si c’est le brin codant, écrire la même séquence dans le même sens en remplaçant T par U.\n4. Présenter l’ARN dans le sens 5′ vers 3′."
          },
          {
            type: "exemple",
            titre: "À partir du brin modèle",
            texte: "Brin modèle : 3′–TAC GGA CTT–5′.\nARN complémentaire : 5′–AUG CCU GAA–3′.\nLe brin codant correspondant est 5′–ATG CCT GAA–3′."
          }
        ]
      },

      {
        id: "tle-svt-ch5-l3",
        titre: "Leçon 3 : La traduction et le code génétique",
        blocs: [
          {
            type: "definition",
            titre: "Traduction",
            texte: "La traduction est la synthèse d’une chaîne d’acides aminés à partir de l’information portée par un ARN messager. Elle se déroule sur un ribosome, qui lit l’ARNm dans le sens 5′ vers 3′."
          },
          {
            type: "definition",
            titre: "Codon et anticodon",
            texte: "Un codon est un groupe de trois nucléotides successifs de l’ARNm. Un ARN de transfert, ou ARNt, possède un anticodon capable de reconnaître un codon et transporte l’acide aminé correspondant. Les codons stop signalent la fin de la traduction et ne codent pas un acide aminé."
          },
          {
            type: "texte",
            titre: "Initiation, élongation et terminaison",
            texte: "L’initiation commence généralement au codon AUG, qui code la méthionine. Le ribosome lit ensuite les codons successifs : des ARNt apportent les acides aminés, qui sont reliés en chaîne. Lorsqu’un codon stop est rencontré dans le cadre de lecture, la synthèse s’arrête et la chaîne est libérée."
          },
          {
            type: "schema",
            titre: "Lecture de l’ARN messager",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 260' role='img' aria-label='Le ribosome lit les codons AUG, GCU et UAA de l’ARN messager'><text x='25' y='145' font-size='18'>ARNm</text><path d='M95 138 H690' stroke='#374151' stroke-width='3'/><text x='105' y='170' font-size='16'>5′</text><text x='665' y='170' font-size='16'>3′</text><rect x='155' y='105' width='95' height='65' rx='8' fill='#dbeafe' stroke='#2563eb'/><text x='202' y='145' text-anchor='middle' font-size='22' font-family='monospace'>AUG</text><rect x='260' y='105' width='95' height='65' rx='8' fill='#dcfce7' stroke='#16a34a'/><text x='307' y='145' text-anchor='middle' font-size='22' font-family='monospace'>GCU</text><rect x='365' y='105' width='95' height='65' rx='8' fill='#fee2e2' stroke='#dc2626'/><text x='412' y='145' text-anchor='middle' font-size='22' font-family='monospace'>UAA</text><text x='202' y='90' text-anchor='middle' font-size='15'>Méthionine</text><text x='307' y='90' text-anchor='middle' font-size='15'>Alanine</text><text x='412' y='90' text-anchor='middle' font-size='15'>Stop</text><path d='M165 210 H445' stroke='#374151' stroke-width='2'/><path d='M435 204 L445 210 L435 216' fill='none' stroke='#374151' stroke-width='2'/><text x='305' y='237' text-anchor='middle' font-size='15'>Sens de lecture du ribosome</text></svg>",
            legende: "Exemple simplifié : AUG GCU UAA produit une chaîne de deux acides aminés. UAA marque l’arrêt et n’ajoute pas d’acide aminé."
          },
          {
            type: "tableau",
            titre: "Quelques codons du code génétique standard",
            entetes: ["Codon de l’ARNm, lu 5′ vers 3′", "Signification"],
            lignes: [
              ["AUG", "Méthionine ; codon d’initiation habituel"],
              ["GCU et GCC", "Alanine"],
              ["UUU et UUC", "Phénylalanine"],
              ["CCA et CCU", "Proline"],
              ["GAA et GAG", "Acide glutamique"],
              ["UGG", "Tryptophane"],
              ["UAA, UAG et UGA", "Stop"]
            ]
          },
          {
            type: "remarque",
            titre: "Propriétés du code génétique",
            texte: "Dans le code génétique standard, un codon donné correspond à un acide aminé ou à un signal stop. Plusieurs codons peuvent correspondre au même acide aminé : le code est dit redondant. Il est presque universel, mais certaines exceptions existent, notamment dans les mitochondries."
          },
          {
            type: "methode",
            titre: "Traduire une séquence",
            texte: "1. Utiliser la séquence de l’ARNm écrite de 5′ vers 3′.\n2. Repérer le codon d’initiation indiqué ou, dans un exercice simplifié, le premier AUG retenu.\n3. Découper la séquence par groupes de trois à partir de ce codon : c’est le cadre de lecture.\n4. Utiliser le code fourni pour associer chaque codon à un acide aminé.\n5. S’arrêter au premier codon stop rencontré dans ce cadre ; ne pas lui attribuer d’acide aminé."
          },
          {
            type: "exemple",
            titre: "Traduction d’un court ARNm",
            texte: "ARNm : 5′–AUG GCU UUU UAA–3′.\nAUG : méthionine ; GCU : alanine ; UUU : phénylalanine ; UAA : stop.\nChaîne produite : méthionine–alanine–phénylalanine."
          }
        ]
      },

      {
        id: "tle-svt-ch5-l4",
        titre: "Leçon 4 : Relier ADN, protéine et caractère",
        blocs: [
          {
            type: "texte",
            titre: "De la séquence au fonctionnement",
            texte: "La séquence d’un gène peut déterminer la séquence d’un ARN messager, puis celle d’une chaîne protéique. La séquence et le repliement de la protéine influencent ses propriétés. Le fonctionnement des protéines participe aux caractères observables, appelés phénotype."
          },
          {
            type: "remarque",
            titre: "Une relation qui n’est pas toujours directe",
            texte: "Un caractère dépend souvent de plusieurs gènes et de l’environnement. L’expression d’un gène varie aussi selon les cellules et les conditions. Il ne faut donc pas supposer qu’un seul gène détermine à lui seul tout caractère."
          },
          {
            type: "texte",
            titre: "Changement de séquence",
            texte: "Une modification de la séquence d’ADN peut modifier l’ARN produit. Selon le changement et le cadre de lecture, la chaîne protéique peut rester identique, changer d’acide aminé ou être raccourcie si un codon stop apparaît. Les mutations seront étudiées plus précisément au chapitre suivant."
          },
          {
            type: "exemple",
            titre: "Deux codons pour un même acide aminé",
            texte: "Dans le code standard, GCU et GCC codent tous deux l’alanine. Un changement de GCU en GCC dans un ARNm ne change donc pas l’acide aminé correspondant. Cet exemple ne signifie pas que toutes les modifications d’un codon sont sans conséquence."
          },
          {
            type: "methode",
            titre: "Exploiter un document de synthèse",
            texte: "1. Identifier les molécules et les sens de lecture indiqués.\n2. Passer du brin modèle d’ADN à l’ARN par complémentarité, en respectant l’antiparallélisme.\n3. Si une maturation est indiquée, utiliser la séquence d’ARNm mature pour la traduction.\n4. Découper l’ARNm en codons à partir du début de lecture indiqué.\n5. Utiliser le code génétique fourni et s’arrêter au codon stop.\n6. Relier le résultat au caractère seulement si les données permettent cette conclusion."
          },
          {
            type: "remarque",
            titre: "Cas des exercices",
            texte: "Dans les exercices de séquence ci-dessous, sauf indication contraire, on considère que la séquence d’ARN obtenue correspond directement à la partie d’ARNm mature à traduire : aucun intron n’est à retirer. On utilise le code génétique standard."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Nomme les deux grandes étapes qui permettent de produire une chaîne protéique à partir d’un gène codant.",
        correction: "La transcription produit un ARN à partir d’un brin d’ADN. La traduction utilise ensuite un ARN messager pour assembler une chaîne d’acides aminés."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Chez une cellule eucaryote, où se déroulent la transcription et la traduction ?",
        correction: "La transcription se déroule dans le noyau. La traduction se déroule sur les ribosomes, dans le cytoplasme."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle enzyme synthétise l’ARN pendant la transcription ? Dans quel sens synthétise-t-elle cet ARN ?",
        correction: "L’ARN polymérase synthétise l’ARN dans le sens 5′ vers 3′, en lisant le brin modèle d’ADN dans le sens 3′ vers 5′."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Définis un codon et indique le rôle d’un codon stop.",
        correction: "Un codon est un groupe de trois nucléotides successifs de l’ARN messager. Un codon stop signale la fin de la traduction ; il ne correspond pas à un acide aminé."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quel est le rôle d’un ARN de transfert pendant la traduction ?",
        correction: "Un ARNt reconnaît un codon de l’ARNm grâce à son anticodon et apporte l’acide aminé correspondant au ribosome."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Lors de la maturation d’un pré-ARN messager eucaryote, que deviennent les introns et les exons ?",
        correction: "Lors de l’épissage, les introns sont retirés et les exons sont réunis pour former une partie de l’ARN messager mature."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le brin modèle d’un fragment d’ADN est 3′–TAC GGA CTT–5′. Écris l’ARN transcrit dans le sens 5′ vers 3′.",
        correction: "Par complémentarité et antiparallélisme : 3′–TAC GGA CTT–5′ donne 5′–AUG CCU GAA–3′."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le brin codant d’un fragment d’ADN est 5′–ATG GCT TAA–3′. Écris la séquence de l’ARN correspondant, sans tenir compte d’une maturation.",
        correction: "L’ARN a la même séquence que le brin codant dans le même sens, avec U à la place de T : 5′–AUG GCU UAA–3′."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Traduis l’ARNm 5′–AUG GCU UUU UAA–3′ à partir de AUG. Données : AUG = méthionine ; GCU = alanine ; UUU = phénylalanine ; UAA = stop.",
        correction: "La lecture donne AUG, GCU, UUU, puis UAA. La chaîne est méthionine–alanine–phénylalanine. Le codon UAA arrête la traduction et n’ajoute aucun acide aminé."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un élève écrit que UAA correspond à un acide aminé. Corrige son affirmation. Les codons stop du code standard sont UAA, UAG et UGA.",
        correction: "UAA est un codon stop : il signale la fin de la traduction et ne code pas un acide aminé. UAG et UGA sont également des codons stop dans le code standard."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans le code standard, GCU et GCC codent tous les deux l’alanine. Quelle propriété du code génétique cela illustre-t-il ?",
        correction: "Cela illustre la redondance du code génétique : plusieurs codons différents peuvent désigner un même acide aminé."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un ARNm possède la séquence 5′–AUG GAA UAG GCU–3′. Traduis-le à partir de AUG. Données : AUG = méthionine ; GAA = acide glutamique ; UAG = stop ; GCU = alanine.",
        correction: "Le ribosome lit AUG puis GAA, avant de rencontrer UAG, qui arrête la traduction. La chaîne est méthionine–acide glutamique. Le codon GCU situé après le stop n’est pas traduit dans cette chaîne."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un pré-ARNm simplifié contient, dans l’ordre, l’exon 1 : 5′–AUG GCU–3′, puis un intron, puis l’exon 2 : 5′–UUU UAA–3′. Après retrait de l’intron et réunion des exons, écris la séquence obtenue et traduis-la à partir de AUG. Données : AUG = méthionine ; GCU = alanine ; UUU = phénylalanine ; UAA = stop.",
        correction: "Après épissage, la séquence obtenue est 5′–AUG GCU UUU UAA–3′. La chaîne traduite est méthionine–alanine–phénylalanine. UAA est un signal stop et ne code pas un acide aminé."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un fragment de brin modèle d’ADN est 3′–TAC CGA AAA ATT–5′. On admet que l’ARN obtenu correspond directement à la partie d’ARNm mature à traduire.\n1. Écris la séquence de l’ARNm de 5′ vers 3′.\n2. Découpe-la en codons à partir de AUG et détermine la chaîne produite.\n3. Explique pourquoi l’ADN peut influencer les propriétés d’une cellule.\nDonnées : AUG = méthionine ; GCU = alanine ; UUU = phénylalanine ; UAA = stop.",
        correction: "1. Par complémentarité avec le brin modèle : 3′–TAC CGA AAA ATT–5′ donne l’ARNm 5′–AUG GCU UUU UAA–3′.\n2. Les codons sont AUG, GCU, UUU et UAA. La chaîne produite est méthionine–alanine–phénylalanine ; UAA marque l’arrêt.\n3. La séquence d’un gène codant peut déterminer la séquence d’une chaîne protéique par transcription puis traduction. Les propriétés de la protéine produite peuvent contribuer au fonctionnement et aux caractères de la cellule. Ces caractères peuvent aussi dépendre d’autres gènes et de l’environnement."
      }
    ]
  }
]);
