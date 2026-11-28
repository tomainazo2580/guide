enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch18",
    titre: "Chapitre 18 : Circuit RLC et résonance",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch18-l1",
        titre: "Leçon 1 : Le circuit RLC série libre",
        blocs: [
          {
            type: "introduction",
            titre: "Trois dipôles dans une boucle",
            texte: "Un circuit RLC série associe une résistance R, une bobine d’inductance L et un condensateur de capacité C. Après avoir établi des conditions initiales, on peut laisser le circuit évoluer sans générateur : on parle alors de régime libre. La résistance représente ici l’ensemble des résistances du circuit."
          },
          {
            type: "schema",
            titre: "Circuit RLC série fermé",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='70' y1='50' x2='140' y2='50' stroke='#374151' stroke-width='3'/><rect x='140' y='36' width='65' height='28' fill='white' stroke='#374151' stroke-width='2'/><line x1='205' y1='50' x2='240' y2='50' stroke='#374151' stroke-width='3'/><path d='M 240 50 C 240 30 260 30 260 50 C 260 30 280 30 280 50 C 280 30 300 30 300 50' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='300' y1='50' x2='380' y2='50' stroke='#374151' stroke-width='3'/><line x1='380' y1='50' x2='380' y2='170' stroke='#374151' stroke-width='3'/><line x1='380' y1='170' x2='70' y2='170' stroke='#374151' stroke-width='3'/><line x1='70' y1='50' x2='70' y2='90' stroke='#374151' stroke-width='3'/><line x1='45' y1='90' x2='95' y2='90' stroke='#dc2626' stroke-width='3'/><line x1='45' y1='120' x2='95' y2='120' stroke='#dc2626' stroke-width='3'/><line x1='70' y1='120' x2='70' y2='170' stroke='#374151' stroke-width='3'/><text x='165' y='55' font-size='16'>R</text><text x='265' y='25' font-size='16'>L</text><text x='20' y='110' font-size='16'>C</text><text x='135' y='205' font-size='15'>Aucun générateur dans la boucle</text></svg>",
            legende: "La résistance R représente la résistance totale du circuit. Les conditions initiales ont été établies avant l’étude du régime libre."
          },
          {
            type: "texte",
            titre: "Équation différentielle",
            texte: "On note q la charge d’une armature du condensateur et i = dq/dt le courant entrant par cette armature. Avec des tensions en convention récepteur pour les trois dipôles et le même courant de boucle, la loi des mailles donne uR + uL + uC = 0. Comme uR = Ri, uL = L di/dt et uC = q/C, on obtient : Lq'' + Rq' + q/C = 0."
          },
          {
            type: "texte",
            titre: "Dissipation de l’énergie",
            texte: "L’énergie stockée dans le condensateur et la bobine est E = q²/(2C) + ½Li². En régime libre, sa variation vérifie dE/dt = −Ri². La résistance dissipe donc de l’énergie par effet Joule : contrairement au circuit LC idéal, l’énergie stockée diminue."
          },
          {
            type: "remarque",
            titre: "Ne pas confondre les régimes",
            texte: "Dans le circuit libre, aucune source n’entretient le mouvement après l’instant initial. Dans le circuit forcé étudié plus loin, un générateur fournit de l’énergie au circuit."
          }
        ]
      },

      {
        id: "tle-sp-ch18-l2",
        titre: "Leçon 2 : Amortissement des oscillations",
        blocs: [
          {
            type: "texte",
            titre: "Régime pseudo-périodique",
            texte: "Si la résistance est suffisamment faible, la charge et le courant oscillent avec une amplitude décroissante. On parle de régime pseudo-périodique. La durée entre deux maxima successifs de même signe est appelée pseudo-période."
          },
          {
            type: "schema",
            titre: "Oscillations amorties",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='45' y1='110' x2='425' y2='110' stroke='#374151' stroke-width='2'/><path d='M 433 110 L 421 104 L 421 116 Z' fill='#374151'/><line x1='65' y1='195' x2='65' y2='20' stroke='#374151' stroke-width='2'/><path d='M 65 12 L 59 24 L 71 24 Z' fill='#374151'/><path d='M 65 35 C 95 35 100 160 130 160 C 160 160 165 75 195 75 C 225 75 230 135 260 135 C 290 135 295 93 325 93 C 355 93 360 122 390 122 C 405 122 412 110 420 110' fill='none' stroke='#2563eb' stroke-width='3'/><text x='72' y='20' font-size='16'>q</text><text x='435' y='115' font-size='16'>t</text><text x='120' y='205' font-size='15'>Amplitude décroissante</text></svg>",
            legende: "La courbe est schématique : les maxima successifs diminuent à cause des pertes d’énergie."
          },
          {
            type: "definition",
            titre: "Pulsation et pseudo-période",
            texte: "Pour le modèle RLC série libre, on pose ω₀ = 1/√(LC) et α = R/(2L). Si α < ω₀, le régime est pseudo-périodique, avec une pseudo-pulsation ωd = √(ω₀² − α²) et une pseudo-période Td = 2π/ωd. Lorsque l’amortissement est faible, Td est proche de la période propre LC : T₀ = 2π√(LC)."
          },
          {
            type: "texte",
            titre: "Régimes non oscillants",
            texte: "Si α = ω₀, le régime est critique. Si α > ω₀, il est apériodique. Dans ces deux cas, le retour vers l’équilibre ne présente pas d’oscillations répétées. Pour R, L et C positifs, la résistance critique vaut Rc = 2√(L/C)."
          },
          {
            type: "exemple",
            titre: "Identifier le régime",
            texte: "Pour L = 0,10 H et C = 10 µF, Rc = 2√(0,10/10⁻⁵) = 200 Ω. Si la résistance totale est R = 20 Ω, alors R < Rc : le régime libre est pseudo-périodique."
          },
          {
            type: "remarque",
            titre: "Une approximation à justifier",
            texte: "La formule T₀ = 2π√(LC) est exacte pour le circuit LC idéal. Dans un RLC libre amorti, elle n’est une approximation de la pseudo-période que si l’amortissement est suffisamment faible."
          }
        ]
      },

      {
        id: "tle-sp-ch18-l3",
        titre: "Leçon 3 : Régime sinusoïdal forcé",
        blocs: [
          {
            type: "introduction",
            titre: "Un générateur entretient le circuit",
            texte: "On branche maintenant un générateur sinusoïdal sur un circuit RLC série. Après disparition du régime transitoire, le circuit est en régime sinusoïdal permanent : les tensions et le courant oscillent à la fréquence imposée par le générateur. Ils peuvent toutefois être déphasés."
          },
          {
            type: "schema",
            titre: "Circuit RLC série alimenté",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 230'><line x1='75' y1='45' x2='130' y2='45' stroke='#374151' stroke-width='3'/><rect x='130' y='31' width='60' height='28' fill='white' stroke='#374151' stroke-width='2'/><line x1='190' y1='45' x2='220' y2='45' stroke='#374151' stroke-width='3'/><path d='M 220 45 C 220 25 240 25 240 45 C 240 25 260 25 260 45 C 260 25 280 25 280 45' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='280' y1='45' x2='375' y2='45' stroke='#374151' stroke-width='3'/><line x1='375' y1='45' x2='375' y2='85' stroke='#374151' stroke-width='3'/><line x1='350' y1='85' x2='400' y2='85' stroke='#dc2626' stroke-width='3'/><line x1='350' y1='115' x2='400' y2='115' stroke='#dc2626' stroke-width='3'/><line x1='375' y1='115' x2='375' y2='175' stroke='#374151' stroke-width='3'/><line x1='375' y1='175' x2='75' y2='175' stroke='#374151' stroke-width='3'/><line x1='75' y1='45' x2='75' y2='85' stroke='#374151' stroke-width='3'/><circle cx='75' cy='110' r='25' fill='white' stroke='#374151' stroke-width='2'/><text x='66' y='116' font-size='22'>~</text><line x1='75' y1='135' x2='75' y2='175' stroke='#374151' stroke-width='3'/><text x='151' y='51' font-size='16'>R</text><text x='245' y='20' font-size='16'>L</text><text x='405' y='105' font-size='16'>C</text><text x='50' y='210' font-size='15'>Générateur sinusoïdal</text></svg>",
            legende: "Le générateur impose une tension sinusoïdale. Les trois dipôles sont traversés par le même courant."
          },
          {
            type: "definition",
            titre: "Impédance du circuit série",
            texte: "En régime sinusoïdal permanent, pour une pulsation ω > 0, l’impédance du RLC série a pour valeur Z = √[R² + (ωL − 1/(ωC))²]. Elle s’exprime en ohms. Si Ueff est la tension efficace aux bornes de l’ensemble, le courant efficace vaut Ieff = Ueff/Z."
          },
          {
            type: "texte",
            titre: "Déphasage",
            texte: "On note φ le déphasage de la tension totale par rapport au courant. Pour R > 0, tan φ = (ωL − 1/(ωC))/R. Si ωL > 1/(ωC), le circuit est globalement inductif et la tension est en avance sur le courant. Si ωL < 1/(ωC), il est globalement capacitif et la tension est en retard."
          },
          {
            type: "remarque",
            titre: "Tensions efficaces",
            texte: "En série, le courant est le même dans les trois dipôles. En revanche, les tensions sinusoïdales peuvent être déphasées : on ne peut pas additionner leurs valeurs efficaces comme de simples nombres. Il faut tenir compte de leurs phases."
          },
          {
            type: "exemple",
            titre: "Calcul d’une impédance",
            texte: "Si R = 30 Ω et si ωL − 1/(ωC) = 40 Ω, alors Z = √(30² + 40²) = 50 Ω. Pour Ueff = 10 V, Ieff = 10/50 = 0,20 A."
          }
        ]
      },

      {
        id: "tle-sp-ch18-l4",
        titre: "Leçon 4 : Résonance et puissance",
        blocs: [
          {
            type: "definition",
            titre: "Résonance d’intensité",
            texte: "Dans un RLC série avec R > 0, alimenté en régime sinusoïdal permanent sous une tension efficace Ueff maintenue constante, le courant efficace est maximal lorsque ωL = 1/(ωC). La pulsation de résonance est alors ω₀ = 1/√(LC) et la fréquence correspondante f₀ = 1/(2π√(LC))."
          },
          {
            type: "texte",
            titre: "À la résonance",
            texte: "À ω = ω₀, les effets inductif et capacitif se compensent dans l’impédance : Z = R et Ieff = Ueff/R. La tension totale et le courant sont en phase. Les tensions aux bornes de la bobine et du condensateur sont opposées en phase ; chacune peut avoir une valeur efficace supérieure à celle du générateur."
          },
          {
            type: "schema",
            titre: "Résonance d’intensité",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 220'><line x1='50' y1='180' x2='425' y2='180' stroke='#374151' stroke-width='2'/><path d='M 433 180 L 421 174 L 421 186 Z' fill='#374151'/><line x1='65' y1='195' x2='65' y2='20' stroke='#374151' stroke-width='2'/><path d='M 65 12 L 59 24 L 71 24 Z' fill='#374151'/><path d='M 65 176 C 130 173 165 160 190 120 C 205 95 210 45 230 40 C 250 45 255 95 270 120 C 295 160 330 173 410 176' fill='none' stroke='#2563eb' stroke-width='3'/><line x1='230' y1='40' x2='230' y2='180' stroke='#9ca3af' stroke-dasharray='5 4'/><text x='215' y='200' font-size='15'>f₀</text><text x='435' y='185' font-size='16'>f</text><text x='72' y='20' font-size='16'>Ieff</text></svg>",
            legende: "À tension efficace du générateur constante, le courant efficace est maximal à la fréquence de résonance f₀."
          },
          {
            type: "definition",
            titre: "Puissance moyenne",
            texte: "En régime sinusoïdal permanent, la puissance moyenne reçue par le circuit est Pmoy = Ueff Ieff cos φ. Dans le modèle RLC série idéal avec résistance totale R, elle vaut aussi Pmoy = RIeff² : seule la résistance dissipe de l’énergie en moyenne. À la résonance, φ = 0 et Pmoy = Ueff Ieff."
          },
          {
            type: "methode",
            titre: "Résoudre un exercice de résonance",
            texte: "1. Vérifier que le montage est un RLC série en régime permanent et que la tension efficace du générateur est maintenue constante.\n2. Convertir L et C en unités SI.\n3. Calculer ω₀ = 1/√(LC), puis f₀ = ω₀/(2π).\n4. À la résonance, utiliser Z = R et Ieff = Ueff/R.\n5. Pour la puissance moyenne, utiliser Pmoy = RIeff² et vérifier les unités."
          },
          {
            type: "remarque",
            titre: "Précautions et limites",
            texte: "La résonance peut produire des courants ou des tensions élevés dans certaines parties du circuit. Les données des exercices ne sont pas des consignes de montage. Toute manipulation doit utiliser un matériel adapté, sous supervision ; un condensateur peut rester chargé après la coupure."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Quels sont les trois dipôles d’un circuit RLC série ?",
        correction: "Il comprend une résistance R, une bobine d’inductance L et un condensateur de capacité C, traversés par le même courant."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Dans un circuit RLC libre, quel dipôle dissipe de l’énergie par effet Joule dans le modèle étudié ?",
        correction: "La résistance dissipe de l’énergie par effet Joule. L’énergie stockée dans la bobine et le condensateur diminue."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Que signifie l’expression « oscillations amorties » ?",
        correction: "Le système continue à osciller, mais l’amplitude de ses oscillations diminue au cours du temps à cause des pertes d’énergie."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Donner la condition de résonance d’intensité d’un RLC série en fonction de ω, L et C.",
        correction: "La condition est ωL = 1/(ωC), soit ω = 1/√(LC) pour ω > 0."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À la résonance d’un RLC série, que vaut l’impédance Z si la résistance totale est R ?",
        correction: "Les termes inductif et capacitif se compensent dans l’impédance. Donc Z = R."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "À la résonance d’un RLC série, comment sont déphasés la tension totale et le courant ?",
        correction: "Ils sont en phase : le déphasage φ de la tension totale par rapport au courant est nul."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un circuit possède L = 0,10 H et C = 10 µF. Calculer sa pulsation propre ω₀ et la fréquence f₀ correspondante.",
        correction: "C = 10⁻⁵ F et LC = 10⁻⁶ s². Donc ω₀ = 1/√(LC) = 1,0 × 10³ rad/s. Puis f₀ = ω₀/(2π) ≈ 159 Hz."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un circuit RLC série est à la résonance. Sa résistance totale vaut 20 Ω et la tension efficace du générateur vaut 10 V. Calculer le courant efficace.",
        correction: "À la résonance, Z = R. Donc Ieff = Ueff/R = 10/20 = 0,50 A."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un RLC série possède R = 30 Ω et une différence de réactances ωL − 1/(ωC) égale à 40 Ω. Calculer son impédance.",
        correction: "Z = √[R² + (ωL − 1/(ωC))²] = √(30² + 40²) = 50 Ω."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "La résistance totale d’un RLC série vaut 200 Ω. On donne L = 0,10 H et C = 10 µF. Identifier le régime libre.",
        correction: "La résistance critique vaut Rc = 2√(L/C) = 2√(0,10/10⁻⁵) = 200 Ω. Comme R = Rc, le régime libre est critique."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un circuit RLC série a une résistance totale de 25 Ω et un courant efficace de 0,20 A. Calculer la puissance moyenne dissipée.",
        correction: "Pmoy = RIeff² = 25 × 0,20² = 1,0 W."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Dans un RLC série forcé, on a ωL < 1/(ωC). Le circuit est-il globalement capacitif ou inductif ? La tension totale est-elle en avance ou en retard sur le courant ?",
        correction: "La différence ωL − 1/(ωC) est négative : le circuit est globalement capacitif. Avec φ défini comme la phase de la tension par rapport au courant, φ est négatif : la tension totale est en retard sur le courant."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un RLC série libre possède L = 0,10 H, C = 10 µF et R = 20 Ω. Calculer α, ω₀ et la pseudo-période Td. Comparer à la période T₀ du circuit LC idéal.",
        correction: "α = R/(2L) = 20/(2 × 0,10) = 100 s⁻¹. Avec C = 10⁻⁵ F, ω₀ = 1/√(LC) = 1 000 rad/s. Comme α < ω₀, le régime est pseudo-périodique.\nωd = √(ω₀² − α²) = √(1 000 000 − 10 000) ≈ 995 rad/s. Donc Td = 2π/ωd ≈ 6,31 ms.\nLa période LC idéale est T₀ = 2π/1 000 ≈ 6,28 ms. Ici, l’amortissement est faible et Td est proche de T₀."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse, situation inventée : un RLC série possède L = 0,10 H, C = 10 µF et une résistance totale R = 20 Ω. En régime sinusoïdal permanent, il est alimenté par une tension de valeur efficace constante Ueff = 10 V. Calculer la pulsation et la fréquence de résonance, puis le courant efficace et la puissance moyenne à cette fréquence. Calculer les tensions efficaces aux bornes de la bobine idéale et du condensateur. Expliquer pourquoi leur somme algébrique efficace ne donne pas la tension du générateur.",
        correction: "C = 1,0 × 10⁻⁵ F. La pulsation de résonance est ω₀ = 1/√(LC) = 1 000 rad/s et la fréquence est f₀ = ω₀/(2π) ≈ 159 Hz.\nÀ la résonance, Z = R = 20 Ω. Donc Ieff = Ueff/R = 10/20 = 0,50 A. La puissance moyenne reçue vaut Pmoy = RIeff² = 20 × 0,50² = 5,0 W.\nLa réactance de la bobine vaut ω₀L = 1 000 × 0,10 = 100 Ω. Celle du condensateur vaut 1/(ω₀C) = 100 Ω. Les tensions efficaces sont donc UL = 100 × 0,50 = 50 V et UC = 100 × 0,50 = 50 V.\nCes tensions ne s’additionnent pas comme des nombres positifs : elles sont opposées en phase et se compensent dans la tension totale. La tension efficace du générateur est alors celle de la résistance, UR = RIeff = 10 V. Ces tensions élevées illustrent aussi la nécessité de choisir un matériel adapté."
      }
    ]
  }
]);
