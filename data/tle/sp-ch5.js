enregistrerChapitres("tle", "sp", [
  {
    id: "tle-sp-ch5",
    titre: "Chapitre 5 : Travail, énergie et puissance",
    premium: false,
    guide: false,

    lecons: [
      {
        id: "tle-sp-ch5-l1",
        titre: "Leçon 1 : Travail d’une force",
        blocs: [
          {
            type: "introduction",
            titre: "Une force pendant un déplacement",
            texte: "Une force peut transférer de l’énergie à un système lorsque son point d’application se déplace. Le travail permet de quantifier ce transfert.\n\nLe travail s’exprime en joules, notés J. Son signe dépend de l’orientation de la force par rapport au déplacement."
          },
          {
            type: "definition",
            titre: "Travail d’une force constante",
            texte: "Pour une force constante F dont le point d’application se déplace de A à B :\n\nW(A → B) = F · AB = F × AB × cos θ.\n\nF est la norme de la force, AB la distance entre A et B, et θ l’angle entre la force et le déplacement. La force est en newtons, la distance en mètres et le travail en joules."
          },
          {
            type: "schema",
            titre: "Force inclinée et déplacement",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 410 200'><defs><marker id='sp5-fleche' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0 0 L6 3 L0 6 Z' fill='#334155'/></marker></defs><circle cx='65' cy='145' r='4' fill='#2563eb'/><circle cx='340' cy='145' r='4' fill='#2563eb'/><line x1='65' y1='145' x2='335' y2='145' stroke='#334155' stroke-width='3' marker-end='url(#sp5-fleche)'/><line x1='65' y1='145' x2='220' y2='55' stroke='#dc2626' stroke-width='3' marker-end='url(#sp5-fleche)'/><path d='M110 145 A45 45 0 0 0 104 122' fill='none' stroke='#64748b'/><text x='48' y='168' font-size='14'>A</text><text x='343' y='168' font-size='14'>B</text><text x='220' y='50' font-size='14'>F</text><text x='115' y='131' font-size='14'>θ</text><text x='190' y='170' font-size='13'>déplacement</text></svg>",
            legende: "Seule la composante de la force selon le déplacement intervient dans le travail."
          },
          {
            type: "texte",
            titre: "Signe du travail",
            texte: "• Si θ < 90°, le travail est positif : la force favorise le déplacement.\n• Si θ = 90°, le travail est nul.\n• Si θ > 90°, le travail est négatif : la force s’oppose au déplacement.\n\nLe travail total des forces est la somme des travaux de chaque force."
          },
          {
            type: "exemple",
            titre: "Traction constante",
            texte: "Une force de 10 N agit dans le sens d’un déplacement rectiligne de 5 m.\n\nW = 10 × 5 × cos 0° = 50 J.\n\nSi une force de frottement constante de 2 N s’oppose à ce déplacement, son travail est Wf = 2 × 5 × cos 180° = −10 J."
          }
        ]
      },

      {
        id: "tle-sp-ch5-l2",
        titre: "Leçon 2 : Énergie cinétique et travail du poids",
        blocs: [
          {
            type: "definition",
            titre: "Énergie cinétique",
            texte: "Pour un point matériel de masse m et de vitesse de norme v dans le référentiel choisi :\n\nEc = ½mv².\n\nLa masse est en kilogrammes et la vitesse en m/s : l’énergie cinétique est alors en joules. Elle dépend du référentiel puisque la vitesse en dépend."
          },
          {
            type: "definition",
            titre: "Théorème de l’énergie cinétique",
            texte: "Dans un référentiel galiléen, pour un point matériel de masse constante entre A et B :\n\nEc(B) − Ec(A) = somme des travaux des forces exercées entre A et B.\n\nUn travail total positif augmente l’énergie cinétique ; un travail total négatif la diminue."
          },
          {
            type: "exemple",
            titre: "Calculer une vitesse",
            texte: "Un objet de 2 kg part du repos. La somme des travaux des forces exercées sur lui vaut 36 J.\n\nEc(A) = 0 et Ec(B) = 36 J. Donc ½ × 2 × vB² = 36, soit vB = 6 m/s."
          },
          {
            type: "definition",
            titre: "Travail du poids",
            texte: "Près de la Terre, si l’on considère g constant et un axe vertical z orienté vers le haut :\n\nWpoids(A → B) = mg(zA − zB).\n\nLe travail du poids dépend des altitudes de départ et d’arrivée, pas du chemin suivi dans ce modèle. Il est positif lors d’une descente et négatif lors d’une montée."
          },
          {
            type: "exemple",
            titre: "Monter un objet",
            texte: "Un objet de masse 3 kg monte de 2 m. Avec g = 10 m/s² :\n\nWpoids = mg(zA − zB) = 3 × 10 × (−2) = −60 J.\n\nLe poids s’oppose ici au déplacement vertical vers le haut."
          }
        ]
      },

      {
        id: "tle-sp-ch5-l3",
        titre: "Leçon 3 : Énergie potentielle et énergie mécanique",
        blocs: [
          {
            type: "definition",
            titre: "Énergie potentielle de pesanteur",
            texte: "Près de la surface terrestre, avec g constant et z orienté vers le haut, on peut écrire :\n\nEpp = mgz + constante.\n\nLa constante dépend du niveau choisi comme référence. Entre A et B :\n\nEpp(B) − Epp(A) = mg(zB − zA) = −Wpoids(A → B)."
          },
          {
            type: "definition",
            titre: "Énergie mécanique",
            texte: "L’énergie mécanique est la somme de l’énergie cinétique et des énergies potentielles retenues dans le modèle. Si seule l’énergie potentielle de pesanteur intervient :\n\nEm = Ec + Epp.\n\nLorsqu’un point matériel ne subit que son poids, son énergie mécanique se conserve : Em(A) = Em(B)."
          },
          {
            type: "schema",
            titre: "Échange entre énergies potentielle et cinétique",
            svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 220'><line x1='30' y1='185' x2='365' y2='185' stroke='#334155' stroke-width='3'/><line x1='95' y1='45' x2='95' y2='185' stroke='#94a3b8' stroke-dasharray='5 4'/><circle cx='95' cy='50' r='12' fill='#2563eb'/><circle cx='95' cy='165' r='12' fill='#16a34a'/><text x='120' y='55' font-size='14'>A : hauteur h</text><text x='120' y='170' font-size='14'>B : près du sol</text><path d='M260 70 L260 145' stroke='#dc2626' stroke-width='3'/><path d='M254 136 L260 148 L266 136' fill='none' stroke='#dc2626' stroke-width='3'/><text x='275' y='112' font-size='13'>chute</text><text x='220' y='205' font-size='12'>référence : sol</text></svg>",
            legende: "Lors d’une chute sans résistance de l’air, l’énergie potentielle diminue tandis que l’énergie cinétique augmente."
          },
          {
            type: "exemple",
            titre: "Chute d’un objet",
            texte: "Un objet est lâché sans vitesse initiale d’une hauteur h = 5 m. On néglige la résistance de l’air et on prend g = 10 m/s². L’énergie potentielle est choisie nulle au sol.\n\nAu départ : Em = mgh. Juste avant d’atteindre le sol : Em = ½mv².\n\nDonc mgh = ½mv², soit v = √(2gh) = √100 = 10 m/s."
          },
          {
            type: "texte",
            titre: "Effet des frottements",
            texte: "Dans un modèle où le poids est la seule force dont l’énergie potentielle est prise en compte :\n\nEm(B) − Em(A) = somme des travaux des autres forces.\n\nSi le seul autre travail est celui d’un frottement résistant, il est négatif : l’énergie mécanique diminue. L’énergie totale n’est pas détruite ; une partie est notamment transférée sous forme d’énergie interne."
          },
          {
            type: "remarque",
            titre: "Une force ne travaille pas toujours",
            texte: "Sur un support fixe, si le déplacement est tangent au support, la réaction normale est perpendiculaire au déplacement et son travail est nul. Cette conclusion dépend de la situation et ne doit pas être appliquée sans vérifier les directions."
          }
        ]
      },

      {
        id: "tle-sp-ch5-l4",
        titre: "Leçon 4 : Puissance et méthode de résolution",
        blocs: [
          {
            type: "definition",
            titre: "Puissance moyenne",
            texte: "La puissance moyenne mesure un transfert d’énergie par unité de temps :\n\nPmoy = W/Δt.\n\nElle s’exprime en watts : 1 W = 1 J/s. Il faut utiliser un travail et une durée correspondant au même intervalle."
          },
          {
            type: "definition",
            titre: "Puissance instantanée d’une force",
            texte: "La puissance instantanée d’une force F appliquée à un point de vitesse v est :\n\nP = F · v = Fv cos θ.\n\nLa puissance est positive si la force fournit instantanément de l’énergie au système et négative si elle lui en retire."
          },
          {
            type: "exemple",
            titre: "Travail et puissance",
            texte: "Une force constante de 40 N tire un objet dans le sens de son mouvement sur 10 m en 5 s.\n\nSon travail est W = 40 × 10 = 400 J. Sa puissance moyenne sur le trajet est Pmoy = 400/5 = 80 W."
          },
          {
            type: "methode",
            titre: "Choisir la bonne relation",
            texte: "1. Définir le système, les positions initiale et finale et le référentiel.\n2. Faire le bilan des forces et préciser les frottements éventuels.\n3. Pour relier des vitesses aux travaux, utiliser le théorème de l’énergie cinétique.\n4. Si l’énergie mécanique se conserve, écrire Em(A) = Em(B). Sinon, tenir compte des travaux des autres forces.\n5. Vérifier les unités et le signe de chaque travail."
          },
          {
            type: "remarque",
            titre: "Énergie et puissance",
            texte: "Une énergie s’exprime en joules et une puissance en watts. Une machine peut effectuer le même travail qu’une autre mais avec une puissance moyenne plus grande si elle le réalise en moins de temps."
          }
        ]
      }
    ],

    exercices: [
      {
        niveau: 1,
        points: 2,
        enonce: "Une force constante de 5 N agit dans le sens d’un déplacement de 4 m. Calculer son travail.",
        correction: "W = F × AB × cos 0° = 5 × 4 = 20 J."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une force constante de 3 N s’oppose à un déplacement de 6 m. Calculer son travail.",
        correction: "L’angle est 180°. Donc W = 3 × 6 × cos 180° = −18 J."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Calculer l’énergie cinétique d’un objet de 2 kg se déplaçant à 3 m/s.",
        correction: "Ec = ½mv² = ½ × 2 × 3² = 9 J."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Un moteur fournit un travail de 600 J en 3 s. Calculer sa puissance moyenne.",
        correction: "Pmoy = W/Δt = 600/3 = 200 W."
      },
      {
        niveau: 1,
        points: 2,
        enonce: "Une force constante est perpendiculaire au déplacement de son point d’application. Quel est son travail ?",
        correction: "L’angle vaut 90° et cos 90° = 0. Le travail est donc nul."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une force constante de 20 N fait un angle de 60° avec un déplacement de 5 m. Calculer son travail.",
        correction: "W = 20 × 5 × cos 60° = 100 × 0,5 = 50 J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un objet de 4 kg descend de 3 m. Calculer le travail de son poids avec g = 10 m/s².",
        correction: "zA − zB = 3 m. Donc Wpoids = mg(zA − zB) = 4 × 10 × 3 = 120 J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un point matériel de 1 kg part du repos. La somme des travaux des forces est de 8 J. Calculer sa vitesse finale.",
        correction: "Le théorème de l’énergie cinétique donne ½mv² − 0 = 8. Ainsi ½v² = 8, donc v² = 16 et v = 4 m/s."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un objet de masse 2 kg se trouve à 4 m au-dessus du sol. Calculer son énergie potentielle de pesanteur en prenant zéro au sol et g = 10 m/s².",
        correction: "Epp = mgh = 2 × 10 × 4 = 80 J."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Une force de 50 N agit dans le sens de la vitesse d’un objet qui se déplace à 4 m/s. Calculer sa puissance instantanée.",
        correction: "P = Fv cos 0° = 50 × 4 = 200 W."
      },
      {
        niveau: 2,
        points: 3,
        enonce: "Un objet de 2 kg monte de 5 m. Calculer la variation de son énergie potentielle et le travail de son poids. Prendre g = 10 m/s².",
        correction: "ΔEpp = mg(zB − zA) = 2 × 10 × 5 = 100 J. Le travail du poids vaut −ΔEpp = −100 J."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un objet de 1 kg est lâché sans vitesse initiale d’une hauteur de 20 m. On néglige la résistance de l’air et on prend g = 10 m/s². Calculer sa vitesse juste avant le sol.",
        correction: "L’énergie mécanique se conserve. En prenant Epp = 0 au sol : mgh = ½mv². Ainsi v = √(2gh) = √(2 × 10 × 20) = 20 m/s."
      },
      {
        niveau: 3,
        points: 4,
        enonce: "Un objet de 2 kg glisse horizontalement à 6 m/s. Une force de frottement constante de 3 N s’oppose au mouvement sur 4 m. Les autres forces ne travaillent pas. Calculer sa vitesse à la fin du trajet.",
        correction: "L’énergie cinétique initiale vaut Ec(A) = ½ × 2 × 6² = 36 J. Le travail du frottement est Wf = −3 × 4 = −12 J.\nD’après le théorème de l’énergie cinétique, Ec(B) = 36 − 12 = 24 J. Donc ½ × 2 × vB² = 24, soit vB = √24 = 2√6 ≈ 4,90 m/s."
      },
      {
        niveau: 3,
        points: 5,
        enonce: "Entraînement de synthèse. Dans un référentiel galiléen, un chariot assimilé à un point matériel de masse 2 kg part du repos sur une piste horizontale. Une force constante de 14 N le tire dans le sens du mouvement sur 5 m ; un frottement constant de 4 N s’y oppose. Le poids et la réaction normale se compensent et ne travaillent pas. 1. Calculer le travail de chaque force horizontale. 2. Déterminer la vitesse finale. 3. Calculer la durée du trajet, puis la puissance moyenne de la traction.",
        correction: "1. Travail de la traction : Wt = 14 × 5 = 70 J. Travail du frottement : Wf = −4 × 5 = −20 J. Le travail total est 50 J.\n\n2. Le chariot part du repos. D’après le théorème de l’énergie cinétique : ½mv² = 50. Avec m = 2 kg, v² = 50 et v = √50 = 5√2 ≈ 7,07 m/s.\n\n3. La résultante horizontale constante vaut 14 − 4 = 10 N. D’après la deuxième loi de Newton, a = 10/2 = 5 m/s². Le départ se fait du repos, donc 5 = ½ × 5 × t². Ainsi t² = 2 et t = √2 s ≈ 1,41 s.\n\nLa puissance moyenne de la traction est Pmoy = Wt/t = 70/√2 = 35√2 W ≈ 49,5 W."
      }
    ]
  }
]);
