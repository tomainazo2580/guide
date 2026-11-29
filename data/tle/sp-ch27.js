enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch27",
    titre: "Chapitre 27 : Solutions aqueuses et concentrations",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch27-l1",
        titre: "Leçon 1 : Soluté, solvant et dissolution",
        blocs: [
          {
            type: "introduction",
            titre: "Pourquoi étudier les solutions ?",
            texte: "Une eau salée, une boisson sucrée ou certains médicaments contiennent des substances dissoutes. Pour décrire une solution et prévoir ses transformations, il faut savoir ce qui est dissous, dans quel volume et en quelle quantité."
          },
          {
            type: "definition",
            titre: "Vocabulaire",
            texte: "Une solution est un mélange homogène : à l’échelle de l’observation, on ne distingue pas ses constituants.\nLe solvant est le liquide qui dissout. Le soluté est l’espèce introduite et dissoute.\nUne solution aqueuse a pour solvant l’eau. Une même solution peut contenir plusieurs solutés."
          },
          {
            type: "texte",
            titre: "La dissolution",
            texte: "Lors d’une dissolution, un soluté se répartit dans le solvant. Il peut s’agir d’un solide, d’un liquide ou d’un gaz.\nUn solide moléculaire comme le sucre donne des molécules dissoutes. Un solide ionique comme le chlorure de sodium donne des ions hydratés, c’est-à-dire entourés de molécules d’eau.\nLe fait qu’une solution soit transparente ne signifie pas nécessairement qu’elle soit incolore."
          },
          {
            type: "schema",
            titre: "Dissolution d’un solide dans l’eau",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 220' role='img' aria-label='Solide ajouté à l’eau puis solution homogène'><rect x='20' y='20' width='560' height='180' fill='white'/><path d='M70 55 L80 175 L190 175 L200 55' fill='none' stroke='#333' stroke-width='3'/><path d='M78 110 L82 172 L188 172 L192 110 Z' fill='#cceeff'/><rect x='115' y='85' width='12' height='12' fill='#555'/><rect x='145' y='90' width='12' height='12' fill='#555'/><path d='M225 115 L340 115' stroke='#333' stroke-width='3'/><path d='M330 108 L342 115 L330 122' fill='none' stroke='#333' stroke-width='3'/><path d='M380 55 L390 175 L500 175 L510 55' fill='none' stroke='#333' stroke-width='3'/><path d='M388 110 L392 172 L498 172 L502 110 Z' fill='#cceeff'/><circle cx='415' cy='125' r='4' fill='#555'/><circle cx='450' cy='145' r='4' fill='#555'/><circle cx='480' cy='125' r='4' fill='#555'/><circle cx='425' cy='160' r='4' fill='#555'/><circle cx='475' cy='160' r='4' fill='#555'/><text x='80' y='205' font-size='16'>eau + soluté</text><text x='380' y='205' font-size='16'>solution homogène</text></svg>",
            legende: "Représentation simplifiée : après dissolution complète, les entités du soluté sont réparties dans la solution."
          },
          {
            type: "definition",
            titre: "Solubilité et saturation",
            texte: "À une température donnée, la solubilité d’un soluté indique la quantité maximale qui peut se dissoudre dans un volume donné de solution, dans les conditions précisées. Elle peut être exprimée en g·L⁻¹.\nUne solution saturée ne peut plus dissoudre davantage de ce soluté dans les mêmes conditions. Si l’on en ajoute encore et que l’équilibre est atteint, un excès peut rester non dissous."
          },
          {
            type: "remarque",
            titre: "Attention aux volumes",
            texte: "Le volume de solution est le volume final du mélange. Il n’est pas toujours égal à la somme des volumes des constituants. Pour préparer une solution dans une fiole jaugée, on ajuste le volume final au trait : on ne mesure pas simplement ce volume d’eau avant d’ajouter le soluté."
          },
          {
            type: "exemple",
            titre: "Identifier les constituants",
            texte: "On dissout du sucre dans l’eau et on obtient un mélange homogène.\nLe sucre est le soluté, l’eau est le solvant et le mélange obtenu est une solution aqueuse sucrée."
          }
        ]
      },

      {
        id: "tle-sp-ch27-l2",
        titre: "Leçon 2 : Concentrations et préparation par dissolution",
        blocs: [
          {
            type: "definition",
            titre: "Concentration massique",
            texte: "La concentration massique d’un soluté est la masse de soluté dissous par volume de solution :\nCm = m / V.\nSi m est en grammes et V en litres, Cm s’exprime en g·L⁻¹. On peut aussi écrire m = Cm × V."
          },
          {
            type: "definition",
            titre: "Concentration molaire",
            texte: "La concentration molaire d’un soluté est la quantité de matière de soluté par volume de solution :\nc = n / V.\nAvec n en mol et V en L, c s’exprime en mol·L⁻¹. Donc n = c × V.\nPour un soluté de masse molaire M, puisque n = m / M : Cm = c × M."
          },
          {
            type: "tableau",
            titre: "Grandeurs et unités usuelles",
            entetes: ["Grandeur", "Symbole et unité"],
            lignes: [
              ["Masse de soluté", "m en g"],
              ["Quantité de matière", "n en mol"],
              ["Volume final de solution", "V en L"],
              ["Concentration massique", "Cm en g·L⁻¹"],
              ["Concentration molaire", "c en mol·L⁻¹"],
              ["Masse molaire", "M en g·mol⁻¹"]
            ]
          },
          {
            type: "methode",
            titre: "Calculer une concentration",
            texte: "1. Identifier le soluté et le volume final de solution.\n2. Convertir le volume en litres : 1 L = 1 000 mL.\n3. Pour Cm, calculer m / V. Pour c, calculer n / V ; si nécessaire, calculer d’abord n = m / M.\n4. Donner le résultat avec son unité et un nombre de chiffres cohérent avec les données."
          },
          {
            type: "exemple",
            titre: "Du solide à la concentration molaire",
            texte: "On dissout 5,85 g de chlorure de sodium NaCl et on ajuste à 500 mL de solution. Donnée : M(NaCl) = 58,5 g·mol⁻¹.\nV = 0,500 L et n = 5,85 / 58,5 = 0,100 mol.\nLa concentration en soluté apporté est c = 0,100 / 0,500 = 0,200 mol·L⁻¹.\nLa concentration massique est Cm = 5,85 / 0,500 = 11,7 g·L⁻¹. On retrouve Cm = cM = 0,200 × 58,5."
          },
          {
            type: "methode",
            titre: "Préparer une solution par dissolution",
            texte: "Pour obtenir un volume V de concentration c, calculer la masse m = cVM, puis :\n1. Peser la masse de solide avec une balance et une coupelle adaptées.\n2. Introduire le solide dans une fiole jaugée de volume V, à l’aide d’un entonnoir si nécessaire. Rincer la coupelle et l’entonnoir avec un peu d’eau distillée en recueillant les rinçages dans la fiole : cela permet un transfert quantitatif.\n3. Ajouter de l’eau distillée sans atteindre le trait, boucher et agiter jusqu’à dissolution complète.\n4. Si nécessaire, laisser revenir à la température ambiante, puis compléter à l’eau distillée jusqu’au trait de jauge.\n5. Boucher et homogénéiser par retournements. Étiqueter la solution."
          },
          {
            type: "schema",
            titre: "Ajustement du volume dans une fiole jaugée",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 260' role='img' aria-label='Fiole jaugée : bas du ménisque au niveau du trait de jauge'><rect width='500' height='260' fill='white'/><path d='M180 25 L180 105 C180 125 145 140 145 190 C145 225 165 240 200 240 C235 240 255 225 255 190 C255 140 220 125 220 105 L220 25' fill='none' stroke='#333' stroke-width='3'/><path d='M182 85 Q200 95 218 85 L218 105 C218 130 253 145 253 190 C253 222 234 238 200 238 C166 238 147 222 147 190 C147 145 182 130 182 105 Z' fill='#cceeff'/><path d='M182 85 Q200 95 218 85' fill='none' stroke='#1673a5' stroke-width='2'/><line x1='165' y1='90' x2='235' y2='90' stroke='#b22' stroke-width='2'/><line x1='245' y1='90' x2='350' y2='90' stroke='#333' stroke-width='2'/><text x='355' y='84' font-size='15'>trait de jauge</text><text x='355' y='105' font-size='15'>bas du ménisque</text><text x='40' y='20' font-size='15'>Regard à hauteur du trait</text></svg>",
            legende: "Pour une solution aqueuse présentant un ménisque concave, le bas du ménisque coïncide avec le trait de jauge. Le dessin n’est pas à l’échelle."
          },
          {
            type: "remarque",
            titre: "Sécurité et précision",
            texte: "Utiliser une fiole jaugée propre, adaptée au volume demandé, et suivre les consignes du laboratoire. Porter les protections prescrites et ne jamais goûter une solution. Une préparation précise suppose notamment une dissolution complète et une lecture du ménisque à hauteur des yeux."
          }
        ]
      },

      {
        id: "tle-sp-ch27-l3",
        titre: "Leçon 3 : Dilution d’une solution",
        blocs: [
          {
            type: "introduction",
            titre: "De la solution mère à la solution fille",
            texte: "Diluer consiste à ajouter du solvant à un prélèvement de solution. On obtient une solution fille moins concentrée que la solution mère. La quantité de soluté présente dans le prélèvement est conservée lors de la dilution, si aucun soluté n’est perdu et s’il ne réagit pas."
          },
          {
            type: "definition",
            titre: "Relation de dilution",
            texte: "Pour un prélèvement de volume Vm et de concentration cm, dilué jusqu’au volume final Vf et à la concentration cf :\ncm × Vm = cf × Vf.\nLes deux volumes doivent être exprimés dans la même unité. Attention : Vf est le volume final de solution fille, et non le volume d’eau ajouté."
          },
          {
            type: "definition",
            titre: "Facteur de dilution",
            texte: "Le facteur de dilution F est défini par :\nF = cm / cf = Vf / Vm.\nPour une dilution, F est supérieur à 1. Ainsi, une dilution par 5 donne une concentration finale cinq fois plus faible."
          },
          {
            type: "methode",
            titre: "Calculer et réaliser une dilution",
            texte: "1. Repérer cm, cf et le volume final Vf voulu.\n2. Calculer le volume à prélever : Vm = cfVf / cm.\n3. Prélever Vm avec une pipette jaugée et une propipette ; ne jamais pipeter à la bouche.\n4. Verser dans une fiole jaugée de volume Vf. Ajouter de l’eau distillée aux deux tiers environ et agiter.\n5. Compléter jusqu’au trait, boucher et homogénéiser par retournements. Étiqueter.\nLe matériel jaugé choisi doit correspondre aux volumes calculés."
          },
          {
            type: "schema",
            titre: "Principe de la dilution",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 650 180' role='img' aria-label='Prélèvement de solution mère transféré dans une fiole puis complété avec de l’eau'><rect width='650' height='180' fill='white'/><rect x='30' y='55' width='100' height='75' fill='#cceeff' stroke='#333' stroke-width='2'/><circle cx='55' cy='80' r='4' fill='#245'/><circle cx='80' cy='105' r='4' fill='#245'/><circle cx='105' cy='80' r='4' fill='#245'/><text x='15' y='155' font-size='15'>solution mère</text><path d='M150 92 L250 92' stroke='#333' stroke-width='2'/><path d='M240 85 L252 92 L240 99' fill='none' stroke='#333' stroke-width='2'/><text x='155' y='70' font-size='14'>prélever Vm</text><path d='M295 35 L295 80 C295 98 270 108 270 130 C270 145 285 150 310 150 C335 150 350 145 350 130 C350 108 325 98 325 80 L325 35' fill='none' stroke='#333' stroke-width='2'/><path d='M410 92 L490 92' stroke='#333' stroke-width='2'/><path d='M480 85 L492 92 L480 99' fill='none' stroke='#333' stroke-width='2'/><text x='395' y='65' font-size='14'>ajouter de l’eau</text><path d='M545 35 L545 80 C545 98 520 108 520 130 C520 145 535 150 560 150 C585 150 600 145 600 130 C600 108 575 98 575 80 L575 35' fill='none' stroke='#333' stroke-width='2'/><path d='M546 72 Q560 78 574 72 L574 80 C574 100 598 110 598 130 C598 143 583 148 560 148 C537 148 522 143 522 130 C522 110 546 100 546 80 Z' fill='#e4f6ff'/><line x1='535' y1='75' x2='585' y2='75' stroke='#b22' stroke-width='2'/><text x='505' y='170' font-size='15'>solution fille : Vf</text></svg>",
            legende: "Le prélèvement est transféré dans une fiole, puis le volume est ajusté au trait. La quantité de soluté prélevée est conservée."
          },
          {
            type: "exemple",
            titre: "Préparer une solution dix fois moins concentrée",
            texte: "On souhaite préparer 100 mL d’une solution à 0,020 mol·L⁻¹ à partir d’une solution mère à 0,20 mol·L⁻¹.\nVm = cfVf / cm = 0,020 × 100 / 0,20 = 10 mL.\nOn prélève 10 mL de solution mère, puis on complète dans une fiole jaugée de 100 mL. Le facteur de dilution est F = 100 / 10 = 10."
          },
          {
            type: "remarque",
            titre: "Si la solution mère est trop peu concentrée",
            texte: "Une dilution ne peut pas augmenter la concentration. Si le calcul donne Vm supérieur à Vf, il faut vérifier les données : la solution mère choisie ne permet pas de préparer la solution demandée par simple dilution."
          }
        ]
      },

      {
        id: "tle-sp-ch27-l4",
        titre: "Leçon 4 : Espèces ioniques et concentrations",
        blocs: [
          {
            type: "introduction",
            titre: "Que devient un solide ionique dans l’eau ?",
            texte: "Un solide ionique est constitué de cations et d’anions. Lorsqu’il se dissout, ces ions se séparent et sont hydratés par l’eau. Pour les calculs de cette leçon, on suppose que la dissolution est complète et que les ions considérés ne sont pas consommés par une autre réaction."
          },
          {
            type: "texte",
            titre: "Écrire une équation de dissolution",
            texte: "On indique le solide par (s) et les ions dissous par (aq).\nExemple : NaCl(s) → Na⁺(aq) + Cl⁻(aq).\nUne unité de NaCl libère un ion Na⁺ et un ion Cl⁻. Les nombres d’atomes et la charge électrique totale sont conservés.\nAutre exemple : CaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq). Une unité de CaCl₂ libère un ion Ca²⁺ et deux ions Cl⁻."
          },
          {
            type: "definition",
            titre: "Concentration apportée et concentration des ions",
            texte: "La concentration en soluté apporté c est le quotient de la quantité de solide introduit par le volume final de solution.\nOn note par exemple [Na⁺] la concentration molaire des ions sodium. Si NaCl est la seule source de ces ions et si sa dissolution est complète : [Na⁺] = c et [Cl⁻] = c.\nPour CaCl₂ seul, dans les mêmes hypothèses : [Ca²⁺] = c et [Cl⁻] = 2c. Les coefficients de l’équation donnent les proportions."
          },
          {
            type: "methode",
            titre: "Déterminer une concentration ionique",
            texte: "1. Écrire l’équation de dissolution équilibrée.\n2. Calculer la concentration c du soluté apporté : c = n / V.\n3. Multiplier c par le coefficient de chaque ion dans l’équation, si le coefficient du solide est 1.\n4. Si plusieurs solutés apportent un même ion, additionner leurs contributions, en supposant qu’aucune réaction ne modifie les quantités."
          },
          {
            type: "exemple",
            titre: "Solution de chlorure de calcium",
            texte: "On dissout 0,050 mol de CaCl₂ et on ajuste le volume à 0,500 L.\nc = 0,050 / 0,500 = 0,10 mol·L⁻¹.\nD’après CaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq), on obtient [Ca²⁺] = 0,10 mol·L⁻¹ et [Cl⁻] = 0,20 mol·L⁻¹, si la dissolution est complète."
          },
          {
            type: "remarque",
            titre: "Électroneutralité",
            texte: "Une solution est globalement électriquement neutre : les charges positives et négatives se compensent. Pour la solution de CaCl₂ seule, 2[Ca²⁺] = [Cl⁻]. Cette relation vérifie la neutralité électrique ; elle ne signifie pas que les concentrations de tous les ions sont égales."
          },
          {
            type: "texte",
            titre: "Conduction électrique",
            texte: "Une solution qui contient des ions mobiles peut conduire le courant électrique. Les ions transportent des charges dans la solution. Une solution de sucre dans l’eau ne fournit pas, par dissolution du sucre seul, les ions nécessaires à une conduction comparable à celle d’une solution saline de concentration adaptée."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "On dissout du sel dans de l’eau. Le mélange obtenu est homogène. Identifier le soluté, le solvant et la solution.",
        correction: "Le soluté est le sel ; le solvant est l’eau ; le mélange homogène obtenu est une solution aqueuse de sel."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Convertir en litres : a) 250 mL ; b) 25,0 mL ; c) 1 500 mL.",
        correction: "On divise les valeurs en mL par 1 000.\na) 250 mL = 0,250 L.\nb) 25,0 mL = 0,0250 L.\nc) 1 500 mL = 1,5 L."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une solution contient 8,0 g de sucre dans un volume final de 200 mL. Calculer sa concentration massique.",
        correction: "V = 200 mL = 0,200 L.\nCm = m / V = 8,0 / 0,200 = 40 g·L⁻¹."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Quelle masse de soluté faut-il dissoudre pour préparer 500 mL de solution de concentration massique 12 g·L⁻¹ ?",
        correction: "V = 0,500 L. Comme Cm = m / V, on a m = CmV = 12 × 0,500 = 6,0 g de soluté."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une solution contient 0,030 mol de soluté dans 150 mL de solution. Calculer sa concentration molaire.",
        correction: "V = 150 mL = 0,150 L.\nc = n / V = 0,030 / 0,150 = 0,20 mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On dissout 4,0 g d’un solide de masse molaire 80 g·mol⁻¹ et on ajuste le volume à 250 mL. Calculer n, c et Cm.",
        correction: "n = m / M = 4,0 / 80 = 0,050 mol.\nV = 0,250 L ; donc c = 0,050 / 0,250 = 0,20 mol·L⁻¹.\nCm = 4,0 / 0,250 = 16 g·L⁻¹. Vérification : cM = 0,20 × 80 = 16 g·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On veut préparer 200 mL d’une solution à 0,15 mol·L⁻¹ à partir d’un solide de masse molaire 100 g·mol⁻¹. Calculer la masse à peser et citer les étapes essentielles de préparation.",
        correction: "V = 0,200 L. La quantité nécessaire est n = cV = 0,15 × 0,200 = 0,030 mol ; donc m = nM = 0,030 × 100 = 3,0 g.\nPeser 3,0 g, transférer quantitativement dans une fiole jaugée de 200 mL, ajouter de l’eau distillée et dissoudre. Compléter au trait, boucher et homogénéiser."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "À une température donnée, la solubilité d’un solide est 40 g·L⁻¹. On agite 15 g de ce solide avec de l’eau et, après équilibre, le volume de solution est 250 mL. Quelle masse maximale peut être dissoute ? Quelle masse reste non dissoute ?",
        correction: "Le volume final vaut 0,250 L. La masse maximale dissoute dans ces conditions est 40 × 0,250 = 10 g.\nComme 15 g ont été introduits, 15 − 10 = 5 g restent non dissous. La solution est saturée."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On prélève 20,0 mL d’une solution mère à 0,50 mol·L⁻¹. On complète à 100,0 mL. Calculer la concentration de la solution fille et le facteur de dilution.",
        correction: "Par conservation de la quantité de soluté : cmVm = cfVf.\ncf = 0,50 × 20,0 / 100,0 = 0,10 mol·L⁻¹.\nF = Vf / Vm = 100,0 / 20,0 = 5,0. La solution fille est cinq fois moins concentrée."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On dispose d’une solution mère à 0,80 mol·L⁻¹. Quel volume faut-il prélever pour préparer 250 mL de solution fille à 0,080 mol·L⁻¹ ? Décrire le matériel jaugé adapté.",
        correction: "Vm = cfVf / cm = 0,080 × 250 / 0,80 = 25 mL.\nOn utilise une pipette jaugée de 25 mL avec une propipette et une fiole jaugée de 250 mL. On transfère le prélèvement, on complète avec de l’eau distillée jusqu’au trait, puis on homogénéise."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une solution de chlorure de potassium est préparée par dissolution complète de KCl. Sa concentration en soluté apporté est 0,12 mol·L⁻¹. Écrire l’équation de dissolution et déterminer [K⁺] et [Cl⁻], en supposant qu’il n’y a pas d’autre source de ces ions.",
        correction: "KCl(s) → K⁺(aq) + Cl⁻(aq).\nUne unité de KCl fournit un ion de chaque sorte. Donc [K⁺] = 0,12 mol·L⁻¹ et [Cl⁻] = 0,12 mol·L⁻¹."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "On dissout complètement du sulfate de sodium Na₂SO₄ dans l’eau. La concentration en soluté apporté vaut 0,050 mol·L⁻¹. Déterminer les concentrations des ions obtenus, sans autre source d’ions.",
        correction: "Na₂SO₄(s) → 2 Na⁺(aq) + SO₄²⁻(aq).\nLes coefficients donnent [Na⁺] = 2 × 0,050 = 0,100 mol·L⁻¹ et [SO₄²⁻] = 0,050 mol·L⁻¹.\nLa neutralité est vérifiée : [Na⁺] = 2[SO₄²⁻]."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On dissout complètement 1,11 g de CaCl₂ et on ajuste le volume à 100,0 mL. Donnée : M(CaCl₂) = 111 g·mol⁻¹. Calculer la concentration en soluté apporté, puis les concentrations des ions. On suppose qu’il n’y a pas d’autre source de ces ions.",
        correction: "n(CaCl₂) = 1,11 / 111 = 0,0100 mol ; V = 0,1000 L.\nc = 0,0100 / 0,1000 = 0,100 mol·L⁻¹.\nCaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq).\nDonc [Ca²⁺] = 0,100 mol·L⁻¹ et [Cl⁻] = 0,200 mol·L⁻¹."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : on prépare une solution mère en dissolvant 5,85 g de NaCl, puis en ajustant le volume à 500 mL. On prélève ensuite 25,0 mL de cette solution et on complète à 250 mL. Donnée : M(NaCl) = 58,5 g·mol⁻¹. Calculer la concentration molaire de la solution mère, celle de la solution fille et les concentrations [Na⁺] et [Cl⁻] dans la solution fille. Préciser le facteur de dilution et le matériel jaugé à utiliser. On suppose la dissolution complète et l’absence d’autres sources de ces ions.",
        correction: "1. Quantité de NaCl dissous : n = 5,85 / 58,5 = 0,100 mol.\n2. Volume de la solution mère : 500 mL = 0,500 L. Sa concentration est cm = 0,100 / 0,500 = 0,200 mol·L⁻¹.\n3. Pour la dilution : cf = cmVm / Vf = 0,200 × 25,0 / 250 = 0,0200 mol·L⁻¹. Le facteur est F = 250 / 25,0 = 10,0.\n4. NaCl(s) → Na⁺(aq) + Cl⁻(aq). Dans la solution fille, [Na⁺] = [Cl⁻] = 0,0200 mol·L⁻¹.\n5. Pour la dilution, utiliser une pipette jaugée de 25,0 mL avec une propipette et une fiole jaugée de 250 mL. Transférer le prélèvement, compléter à l’eau distillée jusqu’au trait et homogénéiser."
      }
    ]
  }
]);
