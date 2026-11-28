enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch9",
    titre: "Chapitre 9 : Oscillateur mécanique",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch9-l1",
        titre: "Leçon 1 : Décrire une oscillation",
        blocs: [
          {
            type: "introduction",
            titre: "Un mouvement de va-et-vient",
            texte: "Une masse attachée à un ressort, un pendule ou une balançoire peuvent effectuer un mouvement de va-et-vient autour d’une position d’équilibre. Un oscillateur mécanique est un système capable d’effectuer de telles oscillations. Selon les frottements et les actions extérieures, celles-ci peuvent durer, diminuer ou être entretenues."
          },
          {
            type: "definition",
            titre: "Position d’équilibre et élongation",
            texte: "La position d’équilibre est une position dans laquelle le système peut rester immobile. On choisit souvent l’origine x = 0 à cette position. L’élongation x est alors la position algébrique du mobile par rapport à l’équilibre. Elle peut être positive, négative ou nulle."
          },
          {
            type: "schema",
            titre: "Oscillation autour de l’équilibre",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 190'><line x1='45' y1='95' x2='415' y2='95' stroke='#374151' stroke-width='2'/><path d='M 420 95 L 408 89 L 408 101 Z' fill='#374151'/><line x1='95' y1='80' x2='95' y2='110' stroke='#dc2626' stroke-width='3'/><line x1='230' y1='75' x2='230' y2='115' stroke='#16a34a' stroke-width='3'/><line x1='365' y1='80' x2='365' y2='110' stroke='#dc2626' stroke-width='3'/><circle cx='300' cy='95' r='10' fill='#2563eb'/><path d='M 110 52 L 350 52' stroke='#2563eb' stroke-width='2'/><path d='M 105 52 L 116 46 L 116 58 Z M 355 52 L 344 46 L 344 58 Z' fill='#2563eb'/><text x='80' y='138' font-size='17'>−A</text><text x='220' y='138' font-size='17'>0</text><text x='353' y='138' font-size='17'>+A</text><text x='421' y='100' font-size='17'>x</text><text x='164' y='175' font-size='15'>Position d’équilibre</text><text x='293' y='83' font-size='15'>M</text></svg>",
            legende: "Dans cet exemple, le mobile oscille entre −A et +A autour de x = 0. A est l’amplitude."
          },
          {
            type: "definition",
            titre: "Période, fréquence et amplitude",
            texte: "Pour un mouvement périodique, la période T est la plus petite durée au bout de laquelle le mouvement se reproduit identiquement. Elle s’exprime en secondes. La fréquence f est le nombre d’oscillations par seconde : f = 1/T, en hertz (Hz). Pour une oscillation symétrique autour de l’équilibre, l’amplitude A est la valeur maximale de |x|."
          },
          {
            type: "methode",
            titre: "Mesurer une période",
            texte: "Pour limiter l’effet des erreurs de chronométrage, mesurer la durée Δt de N oscillations complètes, puis calculer T = Δt/N. Une oscillation complète ramène le mobile au même état de mouvement : même position et même sens de déplacement."
          },
          {
            type: "exemple",
            titre: "Période et fréquence",
            texte: "Si 20 oscillations complètes durent 16 s, alors T = 16/20 = 0,80 s. La fréquence est f = 1/0,80 = 1,25 Hz."
          },
          {
            type: "remarque",
            titre: "Tous les va-et-vient ne sont pas strictement périodiques",
            texte: "Lorsque les frottements diminuent progressivement l’amplitude, le mouvement ne se reproduit pas exactement à l’identique. S’il reste oscillant, on peut mesurer une pseudo-période entre deux maxima successifs de même sens."
          }
        ]
      },

      {
        id: "tle-sp-ch9-l2",
        titre: "Leçon 2 : Le système masse-ressort",
        blocs: [
          {
            type: "introduction",
            titre: "Modèle étudié",
            texte: "On considère un solide de masse m attaché à un ressort de raideur k. Le solide glisse horizontalement sans frottement sur un support. Le ressort est supposé idéal et de masse négligeable. L’origine x = 0 est choisie à la position d’équilibre et le référentiel terrestre est supposé galiléen."
          },
          {
            type: "schema",
            titre: "Masse attachée à un ressort",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 190'><line x1='40' y1='25' x2='40' y2='135' stroke='#374151' stroke-width='5'/><line x1='40' y1='135' x2='420' y2='135' stroke='#374151' stroke-width='3'/><polyline points='40,95 65,95 75,75 90,115 105,75 120,115 135,75 150,115 165,75 180,115 190,95 230,95' fill='none' stroke='#2563eb' stroke-width='3'/><rect x='230' y='65' width='65' height='70' fill='#bfdbfe' stroke='#2563eb' stroke-width='2'/><text x='252' y='105' font-size='18'>m</text><line x1='205' y1='145' x2='205' y2='170' stroke='#16a34a' stroke-width='2'/><text x='192' y='185' font-size='15'>x = 0</text><line x1='305' y1='50' x2='390' y2='50' stroke='#374151' stroke-width='2'/><path d='M 398 50 L 386 44 L 386 56 Z' fill='#374151'/><text x='403' y='55' font-size='16'>x</text><line x1='275' y1='35' x2='220' y2='35' stroke='#dc2626' stroke-width='3'/><path d='M 212 35 L 224 29 L 224 41 Z' fill='#dc2626'/><text x='242' y='27' font-size='16'>F</text></svg>",
            legende: "Pour x positif, le ressort étiré exerce une force de rappel dirigée vers l’équilibre. Le repère x = 0 correspond à la position du centre du solide à l’équilibre."
          },
          {
            type: "definition",
            titre: "Force de rappel",
            texte: "Dans le domaine de validité de la loi de Hooke, la composante de la force du ressort sur l’axe est F = −kx. La raideur k s’exprime en N/m et x en m. Le signe moins indique que la force est dirigée vers la position d’équilibre : elle s’oppose à l’élongation."
          },
          {
            type: "texte",
            titre: "Équation différentielle du mouvement",
            texte: "Horizontalement, la deuxième loi de Newton donne m a = −kx. Comme a = d²x/dt², on obtient : d²x/dt² + (k/m)x = 0. Le poids et la réaction du support se compensent verticalement dans ce modèle."
          },
          {
            type: "definition",
            titre: "Pulsation propre et période propre",
            texte: "On pose ω₀ = √(k/m), en rad/s. La période propre du système idéal est T₀ = 2π/ω₀ = 2π√(m/k). Sa fréquence propre est f₀ = 1/T₀. Dans ce modèle, T₀ augmente si la masse augmente et diminue si la raideur augmente."
          },
          {
            type: "exemple",
            titre: "Calcul d’une période",
            texte: "Pour m = 0,25 kg et k = 25 N/m, ω₀ = √(25/0,25) = 10 rad/s. Donc T₀ = 2π/10 ≈ 0,63 s et f₀ ≈ 1,59 Hz."
          },
          {
            type: "remarque",
            titre: "Ressort vertical",
            texte: "Pour un ressort vertical idéal, le poids modifie sa longueur à l’équilibre. Si x est mesuré à partir de cette nouvelle position d’équilibre et si les frottements sont négligeables, l’équation reste x'' + (k/m)x = 0 et la période vaut T₀ = 2π√(m/k)."
          }
        ]
      },

      {
        id: "tle-sp-ch9-l3",
        titre: "Leçon 3 : Mouvement harmonique et énergie",
        blocs: [
          {
            type: "definition",
            titre: "Équation horaire",
            texte: "Une solution de l’équation x'' + ω₀²x = 0 est x(t) = A cos(ω₀t + φ). L’amplitude A est positive ou nulle, ω₀ est la pulsation propre et φ la phase initiale, en radians. Les conditions initiales fixent A et φ."
          },
          {
            type: "texte",
            titre: "Vitesse et accélération",
            texte: "En dérivant x(t), on obtient v(t) = −Aω₀ sin(ω₀t + φ), puis a(t) = −Aω₀² cos(ω₀t + φ) = −ω₀²x(t). La valeur maximale de la vitesse est vmax = Aω₀. Aux positions extrêmes x = ±A, la vitesse est nulle ; au passage par l’équilibre, sa valeur est maximale."
          },
          {
            type: "schema",
            titre: "Position au cours du temps",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='45' y1='110' x2='425' y2='110' stroke='#374151' stroke-width='2'/><path d='M 433 110 L 421 104 L 421 116 Z' fill='#374151'/><line x1='65' y1='200' x2='65' y2='20' stroke='#374151' stroke-width='2'/><path d='M 65 12 L 59 24 L 71 24 Z' fill='#374151'/><path d='M 65 45 C 112 45 112 175 160 175 C 208 175 208 45 255 45 C 303 45 303 175 350 175 C 375 175 391 140 410 110' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='65' y1='45' x2='255' y2='45' stroke='#16a34a' stroke-dasharray='5 4'/><line x1='65' y1='175' x2='350' y2='175' stroke='#dc2626' stroke-dasharray='5 4'/><text x='28' y='50' font-size='16'>+A</text><text x='28' y='180' font-size='16'>−A</text><text x='49' y='128' font-size='15'>0</text><text x='245' y='35' font-size='15'>T</text><text x='437' y='115' font-size='16'>t</text><text x='72' y='20' font-size='16'>x</text></svg>",
            legende: "Exemple avec φ = 0 : le mobile part de x = +A sans vitesse initiale et retrouve le même état après une période T."
          },
          {
            type: "definition",
            titre: "Énergie mécanique",
            texte: "Pour le système masse-ressort horizontal idéal : Ec = ½mv² et Epe = ½kx², où Epe est l’énergie potentielle élastique choisie nulle à l’équilibre. L’énergie mécanique est Em = Ec + Epe. En l’absence de frottement et d’autre travail extérieur, Em reste constante."
          },
          {
            type: "texte",
            titre: "Échange entre les formes d’énergie",
            texte: "Aux extrémités x = ±A, v = 0 : l’énergie est entièrement élastique et Em = ½kA². À l’équilibre x = 0, l’énergie élastique est nulle dans ce choix et l’énergie cinétique est maximale : Em = ½m vmax². Entre ces positions, les deux formes d’énergie coexistent."
          },
          {
            type: "methode",
            titre: "Trouver une vitesse avec l’énergie",
            texte: "1. Vérifier que les frottements sont négligeables et choisir l’origine à l’équilibre.\n2. Écrire Em = ½mv² + ½kx².\n3. Utiliser Em = ½kA² si l’amplitude A est connue.\n4. Résoudre pour v², puis prendre la racine positive pour obtenir la valeur de la vitesse. Le signe de v dépend ensuite du sens du mouvement."
          },
          {
            type: "exemple",
            titre: "Vitesse maximale",
            texte: "Pour m = 0,25 kg, k = 25 N/m et A = 0,10 m, on a ω₀ = 10 rad/s. Donc vmax = Aω₀ = 1,0 m/s. On retrouve ce résultat par l’énergie : ½kA² = 0,125 J = ½m vmax²."
          }
        ]
      },

      {
        id: "tle-sp-ch9-l4",
        titre: "Leçon 4 : Pendule, amortissement et résonance",
        blocs: [
          {
            type: "definition",
            titre: "Pendule simple",
            texte: "Le pendule simple est un modèle constitué d’une masse ponctuelle suspendue à un fil inextensible et de masse négligeable, de longueur L, dans un champ de pesanteur uniforme. Pour de petites oscillations, sans frottement, sa période propre est approximativement T₀ = 2π√(L/g), où g est l’intensité de la pesanteur."
          },
          {
            type: "schema",
            titre: "Pendule simple",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 220'><line x1='110' y1='25' x2='290' y2='25' stroke='#374151' stroke-width='4'/><circle cx='200' cy='25' r='4' fill='#111827'/><line x1='200' y1='25' x2='200' y2='185' stroke='#9ca3af' stroke-width='2' stroke-dasharray='5 4'/><line x1='200' y1='25' x2='280' y2='164' stroke='#2563eb' stroke-width='3'/><circle cx='280' cy='164' r='12' fill='#2563eb'/><path d='M 200 65 A 40 40 0 0 0 220 60' fill='none' stroke='#16a34a' stroke-width='2'/><text x='215' y='78' font-size='16'>θ</text><text x='250' y='88' font-size='16'>L</text><text x='290' y='170' font-size='16'>m</text><text x='105' y='210' font-size='15'>La verticale indique l’équilibre.</text></svg>",
            legende: "L’angle θ mesure l’écart à la verticale. La formule de période donnée est une approximation valable pour de petites oscillations."
          },
          {
            type: "remarque",
            titre: "Limites du modèle",
            texte: "Dans l’approximation des petits angles, la période du pendule simple ne dépend pas de la masse et dépend très peu de l’amplitude. Pour des angles plus grands, la formule T₀ = 2π√(L/g) devient moins précise. Un pendule réel peut aussi subir des frottements."
          },
          {
            type: "texte",
            titre: "Oscillations amorties",
            texte: "Les frottements dissipent une partie de l’énergie mécanique, notamment sous forme d’énergie interne. Si l’amortissement est suffisamment faible, le système continue à osciller mais son amplitude diminue : on parle d’oscillations amorties. Avec un amortissement plus fort, le retour vers l’équilibre peut se faire sans oscillation."
          },
          {
            type: "texte",
            titre: "Oscillations forcées et résonance",
            texte: "Une action extérieure périodique peut entretenir ou imposer un mouvement : ce sont des oscillations forcées. L’amplitude dépend de la fréquence de l’excitation et de l’amortissement. Pour certains oscillateurs, elle devient particulièrement grande près d’une fréquence de résonance. Les frottements limitent généralement cette amplitude. La fréquence de résonance n’est pas toujours exactement égale à la fréquence propre : cela dépend du système et de l’amortissement."
          },
          {
            type: "exemple",
            titre: "Période d’un pendule",
            texte: "Pour L = 1,0 m et g = 9,8 m/s², la période des petites oscillations est T₀ = 2π√(1,0/9,8) ≈ 2,0 s. Cette valeur est une approximation fondée sur le modèle du pendule simple."
          },
          {
            type: "methode",
            titre: "Choisir la bonne formule",
            texte: "Pour une masse sur ressort idéal, utiliser T₀ = 2π√(m/k). Pour un pendule simple à petites oscillations, utiliser T₀ = 2π√(L/g). Vérifier les unités : m en kg, k en N/m, L en m et g en m/s²."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Un mobile effectue 15 oscillations complètes en 30 s. Calculer sa période et sa fréquence.",
        correction: "T = Δt/N = 30/15 = 2,0 s. La fréquence vaut f = 1/T = 1/2,0 = 0,50 Hz."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un oscillateur symétrique se déplace entre x = −4,0 cm et x = +4,0 cm. Donner son amplitude en centimètres puis en mètres.",
        correction: "L’amplitude est la valeur maximale de |x| : A = 4,0 cm = 0,040 m."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "La fréquence d’un oscillateur est 5,0 Hz. Calculer sa période.",
        correction: "T = 1/f = 1/5,0 = 0,20 s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un ressort de raideur 40 N/m est étiré de 5,0 cm par rapport à sa position d’équilibre sur un support horizontal. Calculer la composante de sa force si l’étirement correspond au sens positif.",
        correction: "On convertit : x = +0,050 m. La loi de Hooke donne F = −kx = −40 × 0,050 = −2,0 N. La force est dirigée vers l’équilibre."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Pour un oscillateur harmonique, l’amplitude vaut 0,08 m et la pulsation 5,0 rad/s. Calculer la valeur maximale de la vitesse.",
        correction: "vmax = Aω₀ = 0,08 × 5,0 = 0,40 m/s."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un oscillateur harmonique est à une extrémité de sa trajectoire. Que vaut sa vitesse ? Dans quel sens son accélération est-elle dirigée ?",
        correction: "À une extrémité, la vitesse est momentanément nulle. L’accélération est dirigée vers l’équilibre, car a = −ω₀²x."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une masse de 0,40 kg est attachée à un ressort idéal de raideur 10 N/m. Calculer la pulsation propre et la période propre.",
        correction: "ω₀ = √(k/m) = √(10/0,40) = √25 = 5,0 rad/s. Puis T₀ = 2π/ω₀ = 2π/5,0 ≈ 1,26 s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un oscillateur idéal est décrit par x(t) = 0,06 cos(4t), avec x en m et t en s. Donner son amplitude, sa pulsation, sa période et sa position initiale.",
        correction: "Par identification : A = 0,06 m, ω₀ = 4 rad/s et φ = 0. La période est T₀ = 2π/4 = π/2 s ≈ 1,57 s. À t = 0, x(0) = 0,06 cos(0) = +0,06 m."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Pour x(t) = 0,10 cos(2t), en unités SI, déterminer la vitesse initiale et l’accélération initiale.",
        correction: "v(t) = −0,20 sin(2t), donc v(0) = 0 m/s. De plus, a(t) = −0,40 cos(2t), donc a(0) = −0,40 m/s². Le mobile part de l’extrémité positive et accélère vers l’équilibre."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un ressort idéal de raideur 50 N/m est étiré de 0,10 m. Calculer son énergie potentielle élastique en prenant zéro à l’équilibre.",
        correction: "Epe = ½kx² = ½ × 50 × 0,10² = 0,25 J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un pendule simple de longueur 0,25 m effectue de petites oscillations. Prendre g = 9,8 m/s². Estimer sa période.",
        correction: "T₀ = 2π√(L/g) = 2π√(0,25/9,8) ≈ 1,00 s. Le résultat est approximatif car la formule suppose notamment de petits angles et des frottements négligeables."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un système masse-ressort idéal possède une période de 1,0 s. On multiplie sa masse par 4 sans changer le ressort. Quelle est la nouvelle période ?",
        correction: "T₀ = 2π√(m/k). Si la masse est multipliée par 4, la période est multipliée par √4 = 2. La nouvelle période vaut donc 2,0 s."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un solide de masse 0,50 kg oscille horizontalement sans frottement avec un ressort de raideur 50 N/m. Son amplitude vaut 0,10 m. Calculer son énergie mécanique et la valeur de sa vitesse lorsqu’il passe à x = +0,06 m.",
        correction: "Aux extrémités, Em = ½kA² = ½ × 50 × 0,10² = 0,25 J.\nÀ x = 0,06 m, Epe = ½ × 50 × 0,06² = 0,09 J. Donc Ec = 0,25 − 0,09 = 0,16 J.\nAvec ½mv² = 0,16, on obtient v² = 2 × 0,16/0,50 = 0,64. La valeur de la vitesse est donc 0,80 m/s. Son signe dépend du sens du passage."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un solide de masse 0,20 kg est attaché à un ressort horizontal idéal de raideur 20 N/m. Les frottements sont négligés. On l’écarte jusqu’à x = +0,05 m, puis on le lâche sans vitesse initiale à t = 0. Déterminer la pulsation, la période et l’équation horaire. Calculer l’énergie mécanique et la valeur maximale de la vitesse. Au bout d’un quart de période, préciser sa position et sa vitesse algébrique.",
        correction: "La pulsation est ω₀ = √(k/m) = √(20/0,20) = 10 rad/s. La période vaut T₀ = 2π/10 ≈ 0,63 s.\nLe solide part de l’extrémité positive sans vitesse initiale : A = 0,05 m et on peut choisir φ = 0. Ainsi x(t) = 0,05 cos(10t), en unités SI.\nL’énergie mécanique vaut Em = ½kA² = ½ × 20 × 0,05² = 0,025 J. La vitesse maximale en valeur est vmax = Aω₀ = 0,05 × 10 = 0,50 m/s.\nÀ t = T₀/4, la phase vaut π/2 : x = 0,05 cos(π/2) = 0. Comme v(t) = −0,50 sin(10t), la vitesse est alors v = −0,50 m/s. Le solide traverse l’équilibre dans le sens négatif."
      }
    ]
  }
]);
