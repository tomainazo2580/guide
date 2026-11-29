enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch33",
    titre: "Chapitre 33 : Rappels de chimie organique et stéréochimie",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch33-l1",
        titre: "Leçon 1 : Représenter une molécule organique",
        blocs: [
          {
            type: "introduction",
            titre: "Le carbone dans les molécules organiques",
            texte: "La chimie organique étudie principalement les composés du carbone. Les atomes de carbone peuvent s’enchaîner et se lier à d’autres éléments, notamment H, O et N. Cette diversité explique le grand nombre de molécules organiques."
          },
          {
            type: "texte",
            titre: "Valences usuelles",
            texte: "Dans les représentations habituelles des molécules neutres étudiées ici, le carbone forme quatre liaisons, l’hydrogène une liaison, l’oxygène deux liaisons et l’azote trois liaisons. Une liaison double compte pour deux liaisons et une liaison triple pour trois.\nCes repères concernent les cas usuels : des ions ou d’autres structures peuvent demander une analyse particulière."
          },
          {
            type: "tableau",
            titre: "Plusieurs écritures d’une même molécule",
            entetes: ["Écriture", "Exemple pour l’éthanol", "Information"],
            lignes: [
              ["Formule brute", "C₂H₆O", "Nombre d’atomes de chaque élément"],
              ["Formule semi-développée", "CH₃–CH₂–OH", "Enchaînement des groupes d’atomes"],
              ["Formule développée", "Toutes les liaisons sont représentées", "Détail des liaisons entre atomes"]
            ]
          },
          {
            type: "definition",
            titre: "Formule topologique",
            texte: "Dans une formule topologique, les segments représentent les liaisons du squelette carboné. Chaque extrémité ou sommet non marqué représente généralement un atome de carbone. Les hydrogènes liés à ces carbones ne sont pas écrits : on les complète mentalement pour respecter les quatre liaisons usuelles du carbone.\nLes autres atomes, comme O ou N, sont indiqués ainsi que les hydrogènes qui leur sont liés lorsqu’ils sont nécessaires à la lecture."
          },
          {
            type: "schema",
            titre: "Lire un squelette carboné",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 170' role='img' aria-label='Chaîne topologique à quatre carbones correspondant au butane'><rect width='600' height='170' fill='white'/><path d='M65 115 L145 55 L225 115 L305 55' fill='none' stroke='#333' stroke-width='4'/><text x='52' y='142' font-size='15'>C1</text><text x='132' y='40' font-size='15'>C2</text><text x='212' y='142' font-size='15'>C3</text><text x='292' y='40' font-size='15'>C4</text><text x='355' y='82' font-size='19'>CH₃–CH₂–CH₂–CH₃</text><text x='355' y='112' font-size='16'>butane : C₄H₁₀</text></svg>",
            legende: "Les repères C1 à C4 sont ajoutés pour apprendre à lire le dessin ; ils ne sont pas normalement écrits sur la formule topologique."
          },
          {
            type: "methode",
            titre: "Passer d’une formule semi-développée à la formule brute",
            texte: "1. Compter les atomes de carbone.\n2. Additionner tous les atomes d’hydrogène indiqués dans les groupes.\n3. Compter les autres éléments.\n4. Écrire la formule brute et vérifier les valences usuelles."
          },
          {
            type: "exemple",
            titre: "Compter les atomes",
            texte: "Pour CH₃–CH₂–OH : il y a 2 carbones, 3 + 2 + 1 = 6 hydrogènes et 1 oxygène. La formule brute est C₂H₆O."
          }
        ]
      },

      {
        id: "tle-sp-ch33-l2",
        titre: "Leçon 2 : Chaînes, familles et nomenclature",
        blocs: [
          {
            type: "definition",
            titre: "Chaîne carbonée",
            texte: "Une chaîne carbonée peut être linéaire, ramifiée ou cyclique. Elle est dite saturée si elle ne possède que des liaisons simples entre carbones. Elle est insaturée si elle possède au moins une liaison multiple entre carbones."
          },
          {
            type: "tableau",
            titre: "Quelques familles organiques",
            entetes: ["Famille", "Groupe ou liaison caractéristique", "Exemple"],
            lignes: [
              ["Alcane", "Liaisons simples entre carbones", "CH₃–CH₃ : éthane"],
              ["Alcène", "Liaison double C=C", "CH₂=CH₂ : éthène"],
              ["Alcool", "Groupe –OH lié à un carbone saturé", "CH₃–CH₂–OH : éthanol"],
              ["Aldéhyde", "Groupe –CHO", "CH₃–CHO : éthanal"],
              ["Cétone", "Groupe carbonyle >C=O entre deux carbones", "CH₃–CO–CH₃ : propanone"],
              ["Acide carboxylique", "Groupe –COOH", "CH₃–COOH : acide éthanoïque"],
              ["Ester", "Groupe –COO– entre deux groupes carbonés", "CH₃–COO–CH₃ : éthanoate de méthyle"]
            ]
          },
          {
            type: "texte",
            titre: "Préfixes usuels",
            texte: "Pour une chaîne principale de 1, 2, 3, 4 ou 5 carbones, les préfixes usuels sont respectivement méth-, éth-, prop-, but- et pent-. La terminaison indique notamment la famille : -ane pour un alcane, -ène pour un alcène et -ol pour un alcool."
          },
          {
            type: "methode",
            titre: "Nommer des molécules simples",
            texte: "1. Choisir une chaîne principale adaptée contenant la fonction principale et, s’il y en a une, la liaison multiple à nommer.\n2. Numéroter la chaîne pour donner les plus petits indices possibles à la fonction principale, puis aux autres éléments selon les règles de nomenclature.\n3. Identifier les ramifications et leurs positions.\n4. Construire le nom avec les indices nécessaires.\nPour les exemples de ce chapitre, une seule fonction principale est présente."
          },
          {
            type: "exemple",
            titre: "Alcool et ramification",
            texte: "CH₃–CH(OH)–CH₃ possède une chaîne de trois carbones et un groupe –OH sur le carbone 2 : c’est le propan-2-ol.\nCH₃–CH(CH₃)–CH₃ possède une chaîne principale de trois carbones et un groupe méthyle sur le carbone 2 : c’est le 2-méthylpropane."
          },
          {
            type: "remarque",
            titre: "Nom et formule",
            texte: "Le nom doit permettre de retrouver la structure. Lorsque la position d’une liaison multiple ou d’un groupe peut varier, l’indice est nécessaire : but-1-ène et but-2-ène ne désignent pas la même structure."
          }
        ]
      },

      {
        id: "tle-sp-ch33-l3",
        titre: "Leçon 3 : Isomérie de constitution et isomérie Z/E",
        blocs: [
          {
            type: "definition",
            titre: "Isomères de constitution",
            texte: "Deux isomères de constitution ont la même formule brute, mais un enchaînement d’atomes différent. Ils peuvent différer par le squelette carboné, la position d’une liaison ou d’un groupe, ou encore par leur famille chimique."
          },
          {
            type: "tableau",
            titre: "Exemples d’isomérie de constitution",
            entetes: ["Type", "Deux exemples de même formule brute"],
            lignes: [
              ["Chaîne", "Butane et 2-méthylpropane : C₄H₁₀"],
              ["Position", "Propan-1-ol et propan-2-ol : C₃H₈O"],
              ["Fonction", "Éthanol et méthoxyméthane : C₂H₆O"]
            ]
          },
          {
            type: "definition",
            titre: "Stéréoisomères",
            texte: "Des stéréoisomères ont la même formule brute et le même enchaînement d’atomes, mais diffèrent par leur disposition dans l’espace. L’isomérie Z/E et l’énantiomérie sont deux cas de stéréoisomérie."
          },
          {
            type: "texte",
            titre: "Origine de l’isomérie Z/E",
            texte: "La rotation autour d’une liaison double C=C est fortement empêchée. Une isomérie Z/E est possible si chacun des deux carbones de la double liaison porte deux groupes différents.\nSi l’un des deux carbones porte deux groupes identiques, on ne définit pas d’isomères Z et E pour cette double liaison."
          },
          {
            type: "methode",
            titre: "Distinguer Z et E dans un cas simple",
            texte: "1. Sur chacun des carbones de la double liaison, identifier le groupe prioritaire parmi les deux groupes liés.\n2. Lorsque les atomes directement liés sont différents, celui qui possède le plus grand numéro atomique est prioritaire : par exemple C est prioritaire sur H.\n3. Si les deux groupes prioritaires sont du même côté de la double liaison, l’isomère est Z ; s’ils sont de côtés opposés, il est E.\nLorsque les atomes directement liés sont identiques, il faut poursuivre la comparaison selon les règles de priorité ; les exemples de ce chapitre se limitent au cas simple."
          },
          {
            type: "schema",
            titre: "Les deux stéréoisomères du but-2-ène",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 680 230' role='img' aria-label='But-2-ène Z avec les groupes CH3 du même côté et but-2-ène E avec les groupes CH3 opposés'><rect width='680' height='230' fill='white'/><text x='80' y='30' font-size='19'>But-2-ène Z</text><text x='405' y='30' font-size='19'>But-2-ène E</text><text x='130' y='118' font-size='22'>C</text><text x='230' y='118' font-size='22'>C</text><line x1='150' y1='105' x2='225' y2='105' stroke='#333' stroke-width='2'/><line x1='150' y1='112' x2='225' y2='112' stroke='#333' stroke-width='2'/><line x1='132' y1='100' x2='88' y2='65' stroke='#333' stroke-width='2'/><line x1='132' y1='120' x2='88' y2='155' stroke='#333' stroke-width='2'/><line x1='250' y1='100' x2='294' y2='65' stroke='#333' stroke-width='2'/><line x1='250' y1='120' x2='294' y2='155' stroke='#333' stroke-width='2'/><text x='40' y='65' font-size='18'>CH₃</text><text x='65' y='175' font-size='18'>H</text><text x='300' y='65' font-size='18'>CH₃</text><text x='300' y='175' font-size='18'>H</text><text x='450' y='118' font-size='22'>C</text><text x='550' y='118' font-size='22'>C</text><line x1='470' y1='105' x2='545' y2='105' stroke='#333' stroke-width='2'/><line x1='470' y1='112' x2='545' y2='112' stroke='#333' stroke-width='2'/><line x1='452' y1='100' x2='408' y2='65' stroke='#333' stroke-width='2'/><line x1='452' y1='120' x2='408' y2='155' stroke='#333' stroke-width='2'/><line x1='570' y1='100' x2='614' y2='65' stroke='#333' stroke-width='2'/><line x1='570' y1='120' x2='614' y2='155' stroke='#333' stroke-width='2'/><text x='360' y='65' font-size='18'>CH₃</text><text x='385' y='175' font-size='18'>H</text><text x='620' y='65' font-size='18'>H</text><text x='620' y='175' font-size='18'>CH₃</text><text x='90' y='215' font-size='15'>CH₃ prioritaires : même côté</text><text x='400' y='215' font-size='15'>CH₃ prioritaires : côtés opposés</text></svg>",
            legende: "Sur chaque carbone de C=C, le groupe CH₃ est prioritaire sur H, car C a un numéro atomique supérieur à H."
          },
          {
            type: "exemple",
            titre: "Une double liaison sans isomérie Z/E",
            texte: "Dans CH₂=CH–CH₃, le premier carbone de la double liaison porte deux atomes H identiques. Le propène ne possède donc pas d’isomérie Z/E pour cette double liaison."
          }
        ]
      },

      {
        id: "tle-sp-ch33-l4",
        titre: "Leçon 4 : Chiralité et énantiomères",
        blocs: [
          {
            type: "definition",
            titre: "Carbone asymétrique",
            texte: "Un carbone asymétrique, souvent noté C*, est un carbone tétraédrique lié à quatre groupes différents. Sa présence est un indice important de chiralité ; pour les molécules simples possédant un seul carbone asymétrique, elle conduit à deux énantiomères."
          },
          {
            type: "definition",
            titre: "Chiralité et énantiomérie",
            texte: "Une molécule chirale n’est pas superposable à son image dans un miroir. Deux molécules images l’une de l’autre dans un miroir et non superposables sont des énantiomères.\nComme pour les mains droite et gauche, on peut tourner les deux images, mais on ne peut pas les faire coïncider point par point."
          },
          {
            type: "exemple",
            titre: "Repérer un carbone asymétrique",
            texte: "Dans CH₃–CH(OH)–COOH, le carbone central est lié à quatre groupes différents : H, OH, CH₃ et COOH. C’est un carbone asymétrique. Cette molécule, l’acide 2-hydroxypropanoïque, possède deux énantiomères."
          },
          {
            type: "schema",
            titre: "Deux images dans un miroir",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 660 250' role='img' aria-label='Deux projections de Fischer images dans un miroir pour une molécule à carbone asymétrique'><rect width='660' height='250' fill='white'/><line x1='330' y1='20' x2='330' y2='220' stroke='#888' stroke-width='2' stroke-dasharray='6 5'/><text x='305' y='242' font-size='15'>miroir</text><line x1='165' y1='50' x2='165' y2='185' stroke='#333' stroke-width='3'/><line x1='100' y1='120' x2='230' y2='120' stroke='#333' stroke-width='3'/><text x='138' y='40' font-size='18'>COOH</text><text x='145' y='210' font-size='18'>CH₃</text><text x='65' y='126' font-size='18'>HO</text><text x='238' y='126' font-size='18'>H</text><line x1='495' y1='50' x2='495' y2='185' stroke='#333' stroke-width='3'/><line x1='430' y1='120' x2='560' y2='120' stroke='#333' stroke-width='3'/><text x='468' y='40' font-size='18'>COOH</text><text x='475' y='210' font-size='18'>CH₃</text><text x='405' y='126' font-size='18'>H</text><text x='568' y='126' font-size='18'>OH</text><text x='95' y='235' font-size='15'>projection 1</text><text x='475' y='235' font-size='15'>projection 2</text></svg>",
            legende: "Projections de Fischer des deux énantiomères de l’acide 2-hydroxypropanoïque. Par convention, les liaisons horizontales viennent vers l’observateur et les liaisons verticales s’éloignent."
          },
          {
            type: "methode",
            titre: "Chercher un carbone asymétrique",
            texte: "1. Repérer les carbones liés par quatre liaisons simples à quatre groupes.\n2. Comparer les quatre groupes attachés à chacun de ces carbones, en examinant toute leur structure si nécessaire.\n3. Si les quatre groupes sont différents, marquer le carbone C*.\n4. Pour une molécule simple ayant un seul C*, conclure qu’elle possède deux énantiomères.\nAttention : une liaison double implique un carbone qui n’est pas tétraédrique et ne constitue pas un C* de ce type."
          },
          {
            type: "remarque",
            titre: "Plusieurs centres et propriétés",
            texte: "Avec plusieurs carbones asymétriques, l’étude complète peut être plus délicate : une symétrie peut notamment rendre certaines structures achirales. On ne conclut donc pas uniquement en comptant les C*.\nDans un milieu non chiral, deux énantiomères ont beaucoup de propriétés physiques identiques, mais ils peuvent se comporter différemment en présence d’autres espèces chirales."
          },
          {
            type: "texte",
            titre: "Activité optique et mélange racémique",
            texte: "Deux énantiomères purs font tourner le plan de polarisation d’une lumière polarisée en sens opposés, dans les mêmes conditions. Un mélange racémique contient les deux énantiomères en quantités égales ; leurs effets optiques se compensent.\nLe sens de rotation ne se déduit pas automatiquement d’une représentation ou de la seule présence d’un carbone asymétrique."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Déterminer la formule brute de CH₃–CH₂–CH₃.",
        correction: "La molécule contient 3 carbones et 3 + 2 + 3 = 8 hydrogènes. Sa formule brute est C₃H₈."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Nommer CH₃–CH₂–CH₂–OH et identifier sa famille.",
        correction: "La chaîne contient 3 carbones et le groupe –OH est sur le carbone 1. La molécule est le propan-1-ol ; elle appartient à la famille des alcools."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Identifier la famille de chacune des molécules suivantes : a) CH₃–COOH ; b) CH₃–CHO ; c) CH₂=CH₂.",
        correction: "a) CH₃–COOH possède le groupe –COOH : c’est un acide carboxylique.\nb) CH₃–CHO possède le groupe –CHO : c’est un aldéhyde.\nc) CH₂=CH₂ possède une liaison C=C : c’est un alcène."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Qu’appelle-t-on deux isomères de constitution ?",
        correction: "Ce sont deux molécules de même formule brute dont les atomes ne sont pas enchaînés de la même façon."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Le propan-1-ol et le propan-2-ol ont-ils la même formule brute ? Quel type d’isomérie les relie ?",
        correction: "Leurs formules semi-développées sont CH₃–CH₂–CH₂–OH et CH₃–CH(OH)–CH₃. Elles ont toutes deux pour formule brute C₃H₈O. La position du groupe –OH diffère : ce sont des isomères de constitution de position."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Écrire les formules semi-développées du butane et du 2-méthylpropane, puis vérifier qu’ils ont la même formule brute.",
        correction: "Butane : CH₃–CH₂–CH₂–CH₃.\n2-méthylpropane : CH₃–CH(CH₃)–CH₃.\nChaque molécule possède 4 carbones et 10 hydrogènes : leur formule brute est C₄H₁₀. Ce sont des isomères de chaîne."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "L’éthanol CH₃–CH₂–OH et le méthoxyméthane CH₃–O–CH₃ sont-ils des isomères ? Justifier.",
        correction: "Les deux molécules ont pour formule brute C₂H₆O. Leur enchaînement d’atomes diffère : l’éthanol est un alcool, tandis que le méthoxyméthane est un éther. Ce sont des isomères de constitution de fonction."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le but-1-ène CH₂=CH–CH₂–CH₃ possède-t-il une isomérie Z/E ? Justifier.",
        correction: "Non. Le premier carbone de la double liaison porte deux hydrogènes identiques. Pour avoir une isomérie Z/E, chacun des deux carbones de la double liaison doit porter deux groupes différents."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le but-2-ène CH₃–CH=CH–CH₃ peut-il posséder des isomères Z/E ? Expliquer.",
        correction: "Oui. Chacun des carbones de la double liaison porte un groupe CH₃ et un atome H, qui sont différents. Les groupes prioritaires CH₃ peuvent être du même côté : isomère Z, ou de côtés opposés : isomère E."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans CH₃–CH(OH)–CH₂–CH₃, repérer un éventuel carbone asymétrique.",
        correction: "Le carbone 2 est lié à H, OH, CH₃ et CH₂–CH₃. Ces quatre groupes sont différents : le carbone 2 est asymétrique. La molécule est le butan-2-ol."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Le carbone central du propan-2-ol CH₃–CH(OH)–CH₃ est-il asymétrique ?",
        correction: "Non. Il est lié à H, OH et à deux groupes CH₃ identiques. Il ne porte donc pas quatre groupes différents."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Sur chaque carbone d’une double liaison, les groupes attachés sont H et Cl. Dans une représentation, les deux atomes Cl sont du même côté de la double liaison. Déterminer la configuration Z ou E et justifier.",
        correction: "Sur chaque carbone, Cl est prioritaire sur H car son numéro atomique est supérieur. Les deux groupes prioritaires sont du même côté : la configuration est Z."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "On considère deux molécules images l’une de l’autre dans un miroir et non superposables. Comment les appelle-t-on ? Si on les mélange en quantités égales, comment nomme-t-on le mélange et quel est son effet optique global ?",
        correction: "Ce sont des énantiomères. Un mélange en quantités égales est un mélange racémique. Dans les mêmes conditions, les rotations optiques des deux énantiomères se compensent : le mélange ne présente pas de rotation optique nette."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : on étudie les molécules A : CH₃–CH₂–CH₂–OH ; B : CH₃–CH(OH)–CH₃ ; C : CH₃–CH(OH)–CH₂–CH₃ ; D : CH₃–CH=CH–CH₃. 1. Nommer A et B et comparer leurs formules brutes. 2. Indiquer si C possède un carbone asymétrique. 3. Expliquer pourquoi D possède une isomérie Z/E et préciser le groupe prioritaire sur chaque carbone de la double liaison.",
        correction: "1. A est le propan-1-ol et B le propan-2-ol. Leurs formules brutes sont toutes deux C₃H₈O. Ce sont des isomères de constitution de position.\n2. Dans C, le carbone portant OH est lié à H, OH, CH₃ et CH₂–CH₃ : les quatre groupes sont différents. C possède donc un carbone asymétrique et, dans ce cas simple, deux énantiomères.\n3. Dans D, chacun des carbones de C=C porte H et CH₃ : les deux groupes sont différents sur chaque carbone. Une isomérie Z/E est possible. Sur chaque carbone, CH₃ est prioritaire sur H, car l’atome directement lié C a un numéro atomique supérieur à celui de H. Les groupes CH₃ sont du même côté pour Z et opposés pour E."
      }
    ]
  }
]);
