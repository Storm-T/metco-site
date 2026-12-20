/**
 * Texte de chaque article du blog, par slug. Brouillons à relire par METCO avant publication :
 * ils restent volontairement généraux et n'avancent aucun chiffre ni chantier précis.
 */
export type ArticleBody = {
  summary: string
  intro: string
  sections: { heading: string; paragraphs: string[] }[]
  quote: string
}

export const articleBodies: Record<string, ArticleBody> = {
  'chaudronnerie-industrielle': {
    summary: 'Les grandes étapes d’un ouvrage de chaudronnerie : étude, traçage, mise en forme, assemblage et contrôle.',
    intro: 'Cuves, trémies, gaines, réservoirs ou pièces de forme : la chaudronnerie transforme des tôles et des profilés en ouvrages sur mesure. Sa réussite repose sur un enchaînement d’étapes où chaque erreur se paie plus loin.',
    sections: [
      {
        heading: 'Partir du besoin et des contraintes',
        paragraphs: [
          'Tout commence par la fonction de l’ouvrage : ce qu’il contient, la pression ou la charge qu’il subit, l’environnement dans lequel il sera installé. Ces éléments orientent le choix du matériau, acier, inox ou aluminium, et des épaisseurs.',
          'Les plans, les relevés sur site et les normes applicables sont rassemblés avant toute fabrication. C’est à ce stade que se décident les assemblages, les ouvertures et les accès pour l’entretien.',
        ],
      },
      {
        heading: 'Du traçage à l’assemblage',
        paragraphs: [
          'Les pièces sont tracées puis découpées avant d’être mises en forme par pliage, roulage ou cintrage. La précision de cette étape conditionne la qualité des soudures qui suivent.',
          'L’assemblage se fait par pointage puis soudage, selon un ordre qui limite les déformations. Les soudures sont ensuite contrôlées visuellement et, lorsque l’ouvrage l’exige, par des essais adaptés.',
        ],
      },
      {
        heading: 'Finitions et mise en place',
        paragraphs: [
          'Meulage, décapage, traitement de surface ou peinture protègent l’ouvrage contre la corrosion. La livraison et la pose sont préparées en amont pour tenir compte des accès et des moyens de levage.',
        ],
      },
    ],
    quote: 'En chaudronnerie, la qualité d’un ouvrage se joue dès le traçage : une pièce juste au départ évite les reprises à l’assemblage.',
  },
  'tuyauterie-industrielle': {
    summary: 'Matériaux, tracé, assemblage et essais : les points à maîtriser pour une installation de tuyauterie fiable.',
    intro: 'Une installation de tuyauterie transporte des fluides parfois chauds, sous pression ou agressifs. Sa fiabilité dépend autant de la conception que de la qualité d’exécution sur le chantier.',
    sections: [
      {
        heading: 'Choisir les bons matériaux',
        paragraphs: [
          'La nature du fluide, sa température et sa pression déterminent le matériau des tubes, des raccords et des joints. Un mauvais choix peut entraîner corrosion, fuites ou usure prématurée.',
        ],
      },
      {
        heading: 'Un tracé pensé pour l’exploitation',
        paragraphs: [
          'Le tracé doit limiter les pertes de charge, prévoir la dilatation et laisser l’accès aux vannes et aux points de maintenance. Les supports et les fixations sont dimensionnés pour reprendre le poids et les vibrations.',
          'Sur une installation existante, les relevés précis évitent les mauvaises surprises au montage et réduisent le temps d’arrêt.',
        ],
      },
      {
        heading: 'Assembler et contrôler',
        paragraphs: [
          'Les soudures et les raccordements sont réalisés selon des modes opératoires adaptés au matériau. Avant la mise en service, l’installation est éprouvée pour vérifier son étanchéité et sa tenue.',
          'Un repérage clair des lignes et des fluides facilite ensuite l’exploitation et les interventions futures.',
        ],
      },
    ],
    quote: 'Une tuyauterie fiable se conçoit pour l’exploitation : accessible, repérée et éprouvée avant sa mise en service.',
  },
  'construction-metallique-au-cameroun': {
    summary: 'Rapidité de montage, portées, modularité et durabilité : ce que la construction métallique apporte aux projets au Cameroun.',
    intro: 'Hangars, entrepôts, bâtiments industriels, auvents ou mezzanines : la construction métallique s’impose dans de nombreux projets. Elle répond bien aux besoins de rapidité et de souplesse des chantiers actuels.',
    sections: [
      {
        heading: 'Des délais de chantier maîtrisés',
        paragraphs: [
          'Les éléments sont préparés en atelier puis assemblés sur site. Le montage est plus rapide qu’une construction traditionnelle et dépend moins des conditions météo.',
        ],
      },
      {
        heading: 'De grandes portées et des espaces libres',
        paragraphs: [
          'L’acier permet de couvrir de grandes surfaces avec peu de poteaux. C’est un atout pour les zones de stockage, les ateliers ou les espaces commerciaux qui ont besoin de volumes dégagés.',
          'Une structure métallique peut aussi être agrandie ou modifiée plus facilement si l’activité évolue.',
        ],
      },
      {
        heading: 'Penser au climat dès la conception',
        paragraphs: [
          'Chaleur, humidité et fortes pluies demandent une attention particulière : protection anticorrosion, ventilation, gestion des eaux de pluie et choix de la couverture. Bien traitées dès l’étude, ces questions garantissent la durabilité de l’ouvrage.',
        ],
      },
    ],
    quote: 'La construction métallique allie rapidité de montage et souplesse d’usage, à condition d’intégrer le climat dès la conception.',
  },
  'soudure-inox': {
    summary: 'Préparation, choix du procédé, protection et finition : comment obtenir une soudure inox propre et durable.',
    intro: 'L’inox est apprécié pour sa résistance à la corrosion et son aspect. Mais il demande une méthode de soudage rigoureuse pour conserver ces qualités après assemblage.',
    sections: [
      {
        heading: 'Préparer les pièces',
        paragraphs: [
          'Les bords sont préparés et nettoyés pour éliminer graisses et impuretés. Les outils utilisés sur l’acier ordinaire ne doivent pas toucher l’inox, sous peine de le contaminer et de favoriser la rouille.',
        ],
      },
      {
        heading: 'Choisir le procédé et maîtriser la chaleur',
        paragraphs: [
          'Le soudage TIG est souvent privilégié pour sa précision et la qualité de son cordon. L’apport de chaleur doit rester mesuré : trop de chaleur colore et fragilise le métal, et déforme les pièces fines.',
          'Une protection gazeuse adaptée protège le bain de fusion, et parfois l’envers de la soudure, de l’oxydation.',
        ],
      },
      {
        heading: 'Finir pour protéger',
        paragraphs: [
          'Après soudage, le décapage et la passivation éliminent les colorations et restaurent la couche protectrice de l’inox. Un polissage peut compléter la finition pour les pièces visibles.',
        ],
      },
    ],
    quote: 'Souder l’inox, c’est préserver sa résistance à la corrosion : propreté, chaleur maîtrisée et finition soignée.',
  },
  'pergola-metallique': {
    summary: 'Usage, dimensions, couverture et entretien : les critères pour choisir une pergola métallique adaptée à votre espace.',
    intro: 'Une pergola prolonge la maison vers l’extérieur et crée un espace ombragé pour se détendre, recevoir ou garer un véhicule. Pour en profiter longtemps, quelques questions méritent d’être posées avant de se lancer.',
    sections: [
      {
        heading: 'Définir l’usage et les dimensions',
        paragraphs: [
          'Terrasse, coin repas, abri de voiture ou espace de travail : l’usage fixe la surface, la hauteur et l’emplacement des poteaux. Une pergola adossée à un mur ou autoportante ne demande pas la même structure.',
        ],
      },
      {
        heading: 'Choisir la couverture',
        paragraphs: [
          'Lames orientables, toile, panneaux ou tôles : chaque couverture apporte un niveau différent d’ombre, de protection contre la pluie et de ventilation. Sous un climat chaud et pluvieux, l’écoulement de l’eau et la circulation de l’air sont essentiels.',
        ],
      },
      {
        heading: 'Miser sur une structure durable',
        paragraphs: [
          'Une structure en acier bien dimensionnée et protégée contre la corrosion résiste aux intempéries. La fixation au sol ou au bâtiment est étudiée selon le support existant.',
          'Une finition soignée et un entretien simple, un nettoyage régulier et une vérification des fixations, prolongent la durée de vie de la pergola.',
        ],
      },
    ],
    quote: 'Une bonne pergola se pense d’abord autour de son usage : la structure et la couverture en découlent.',
  },
  'portails-motorises': {
    summary: 'Battant ou coulissant, motorisation, sécurité et entretien : bien choisir un portail motorisé.',
    intro: 'Un portail motorisé apporte du confort au quotidien et renforce la sécurité d’une propriété ou d’un site. Le choix du modèle dépend de la configuration de l’entrée et de l’usage attendu.',
    sections: [
      {
        heading: 'Battant ou coulissant ?',
        paragraphs: [
          'Un portail battant demande un espace libre pour l’ouverture des vantaux. Un portail coulissant convient aux entrées en pente ou aux allées courtes, à condition de disposer d’un dégagement latéral.',
        ],
      },
      {
        heading: 'Adapter la motorisation',
        paragraphs: [
          'Le moteur est choisi selon le poids et les dimensions du portail, ainsi que la fréquence d’utilisation. Une alimentation de secours ou un déverrouillage manuel permettent d’ouvrir en cas de coupure de courant.',
        ],
      },
      {
        heading: 'Sécurité et entretien',
        paragraphs: [
          'Photocellules, feu clignotant et détection d’obstacle protègent les personnes et les véhicules. La structure métallique doit rester rigide pour ne pas forcer sur le moteur.',
          'Un contrôle régulier des gonds, des rails et des réglages garantit un fonctionnement fiable dans la durée.',
        ],
      },
    ],
    quote: 'Un portail motorisé fiable associe une structure rigide, une motorisation bien dimensionnée et des sécurités adaptées.',
  },
}
