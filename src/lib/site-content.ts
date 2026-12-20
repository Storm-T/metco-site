/**
 * The service pages are built from this list alone: header menu, home grid, /services,
 * the sitemap and each /services/[slug] page all read it, so the order and the content
 * stay the same everywhere.
 */
export type ServiceIcon = 'pergola' | 'portail' | 'charpente' | 'couverture' | 'tuyauterie' | 'chaudronnerie' | 'main-doeuvre' | 'metallerie'

export type Service = {
  slug: string
  title: string
  icon: ServiceIcon
  image: string
  imageAlt: string
  short: string
  /** Meta description and first sentence of the page. */
  description: string
  eyebrow: string
  headline: string
  intro: string[]
  offerTitle: string
  offer: string[]
  highlights: [string, string][]
  gallery: [string, string][]
  approach: { image: string; imageAlt: string; label: string; title: string; paragraphs: string[]; points: string[] }
  faq: [string, string][]
  projectSlugs: string[]
  articleSlug?: string
  cta: { title: string; text: string }
}

export const services: Service[] = [
  {
    slug: 'chaudronnerie',
    title: 'Chaudronnerie',
    icon: 'chaudronnerie',
    image: '/assets/rectangle98.jpg',
    imageAlt: 'Meulage d’une virole en acier en atelier de chaudronnerie',
    short: 'Des pièces et équipements en tôle façonnés selon vos plans.',
    description: 'METCO réalise des travaux de chaudronnerie à Douala : cuves, réservoirs, trémies, gaines et pièces en tôle d’acier ou d’inox sur plan.',
    eyebrow: 'Travail de la tôle',
    headline: 'Des équipements en tôle façonnés sur mesure',
    intro: [
      'La chaudronnerie transforme la tôle en équipements : cuves, réservoirs, trémies, conduits ou carters. Chaque pièce est tracée, découpée, mise en forme puis assemblée par soudure.',
      'Nous travaillons sur plan ou d’après une pièce existante à remplacer, pour l’industrie, l’agroalimentaire et les ouvrages techniques.',
    ],
    offerTitle: 'Ce que nous réalisons',
    offer: [
      'Cuves et réservoirs',
      'Trémies et silos',
      'Gaines et conduits',
      'Carters et capotages',
      'Pièces en acier ou en inox',
      'Réparation d’équipements existants',
    ],
    highlights: [
      ['Fabrication sur plan', 'Des pièces réalisées selon vos cotes et vos exigences.'],
      ['Soudure maîtrisée', 'Assemblages réalisés par des soudeurs qualifiés.'],
      ['Acier ou inox', 'Le matériau choisi selon l’usage et le produit en contact.'],
    ],
    gallery: [
      ['/assets/rectangle112.jpg', 'Soudure d’une pièce en atelier de chaudronnerie'],
      ['/assets/about-intro-main.jpg', 'Soudeur assemblant une structure en acier'],
    ],
    approach: {
      image: '/assets/rectangle110.jpg',
      imageAlt: 'Découpe d’une pièce métallique à la meuleuse',
      label: 'Du plan à la pièce',
      title: 'Une pièce conforme à votre besoin',
      paragraphs: [
        'Nous étudions vos plans ou la pièce à remplacer, puis définissons le matériau, les épaisseurs et les assemblages.',
        'La pièce est fabriquée en atelier, contrôlée, puis livrée ou installée sur votre site.',
      ],
      points: ['Étude du plan ou de la pièce existante', 'Choix du matériau et des épaisseurs', 'Fabrication, contrôle et installation'],
    },
    faq: [
      ['Quels équipements pouvez-vous fabriquer ?', 'Cuves, réservoirs, trémies, gaines, carters et pièces de tôlerie sur plan. Présentez-nous votre besoin pour vérifier la faisabilité.'],
      ['Pouvez-vous reproduire une pièce sans plan ?', 'Oui, à partir de la pièce existante ou de relevés, pour fabriquer une pièce de remplacement.'],
      ['Acier ou inox : comment choisir ?', 'L’inox résiste mieux à la corrosion et convient au contact alimentaire ou aux milieux humides. L’acier est plus économique pour les autres usages.'],
      ['Comment demander un devis ?', 'Envoyez-nous le plan ou des photos de la pièce, les dimensions, le matériau souhaité et la quantité.'],
    ],
    projectSlugs: ['installation-industrielle'],
    articleSlug: 'chaudronnerie-industrielle',
    cta: {
      title: 'Une pièce ou un équipement à fabriquer ?',
      text: 'Envoyez-nous votre plan ou des photos de la pièce. Nous étudions la fabrication et revenons vers vous.',
    },
  },
  {
    slug: 'charpentes-structures-metalliques',
    title: 'Charpentes & structures métalliques',
    icon: 'charpente',
    image: '/assets/rectangle61.jpg',
    imageAlt: 'Ossature de charpente métallique en cours de montage',
    short: 'Des ouvrages robustes, étudiés pour répondre aux contraintes du projet.',
    description: 'METCO réalise charpentes et structures métalliques à Douala : hangars, entrepôts, mezzanines, auvents et ossatures de bâtiments.',
    eyebrow: 'Construction métallique',
    headline: 'Des structures métalliques pour bâtir vite et durablement',
    intro: [
      'Le métal permet de couvrir de grandes portées, de construire rapidement et de faire évoluer un bâtiment dans le temps. Nous fabriquons et montons l’ossature de votre ouvrage, du hangar agricole à l’entrepôt industriel.',
      'Chaque structure est préparée d’après les plans du projet et les charges à reprendre : toiture, équipements, vent et usage du bâtiment.',
    ],
    offerTitle: 'Ce que nous réalisons',
    offer: [
      'Hangars et entrepôts',
      'Charpentes de bâtiments',
      'Mezzanines et plateformes',
      'Auvents et préaux',
      'Escaliers, passerelles et garde-corps',
      'Renforcement de structures existantes',
    ],
    highlights: [
      ['Grandes portées', 'Des espaces dégagés, sans poteaux superflus, pour stocker ou produire.'],
      ['Montage rapide', 'Pièces préparées en atelier, assemblage efficace sur le chantier.'],
      ['Ouvrage évolutif', 'Une structure métallique s’agrandit ou se modifie plus facilement.'],
    ],
    gallery: [
      ['/assets/rectangle83.jpg', 'Soudage d’un cadre de structure métallique en atelier'],
      ['/assets/rectangle84.jpg', 'Étude des plans d’une structure métallique'],
    ],
    approach: {
      image: '/assets/about-intro-bottom.jpg',
      imageAlt: 'Préparation de profilés métalliques sur un chantier',
      label: 'Plans, atelier, chantier',
      title: 'Une ossature préparée avant d’arriver sur le chantier',
      paragraphs: [
        'Nous partons de vos plans ou de votre besoin pour définir les profilés, les assemblages et l’ordre de montage. Les pièces sont découpées, percées et soudées en atelier.',
        'Sur le chantier, nos équipes assemblent la structure, vérifient les aplombs et préparent la pose de la couverture.',
      ],
      points: ['Lecture des plans et des contraintes', 'Préparation des pièces en atelier', 'Montage et contrôle sur site'],
    },
    faq: [
      ['Quels types de bâtiments pouvez-vous réaliser ?', 'Hangars, entrepôts, ateliers, auvents, mezzanines et ossatures de bâtiments commerciaux ou industriels, selon les plans du projet.'],
      ['Faut-il déjà avoir des plans ?', 'Ce n’est pas obligatoire. Si vous n’en avez pas, présentez-nous votre besoin : surface, hauteur, usage. Nous vous orientons sur la suite.'],
      ['Pouvez-vous intervenir sur une structure existante ?', 'Oui, pour un renforcement, une extension ou une modification, après examen de l’ouvrage en place.'],
      ['Comment obtenir un devis ?', 'Transmettez-nous vos plans ou les dimensions du bâtiment, sa localisation et son usage. Nous étudions le projet avant de chiffrer.'],
    ],
    projectSlugs: ['structure-metallique', 'chantier-metallique'],
    articleSlug: 'construction-metallique-au-cameroun',
    cta: {
      title: 'Un bâtiment ou un hangar à construire ?',
      text: 'Partagez vos plans ou les dimensions souhaitées. Nous étudions la structure et vous accompagnons jusqu’au montage.',
    },
  },
  {
    slug: 'tuyauterie-industrielle',
    title: 'Tuyauterie industrielle',
    icon: 'tuyauterie',
    image: '/assets/rectangle59.jpg',
    imageAlt: 'Réseau de tuyauterie industrielle sur un site',
    short: 'Des installations pensées pour les exigences techniques et de sécurité.',
    description: 'METCO réalise la tuyauterie industrielle à Douala : préfabrication, soudure, pose et supportage de réseaux pour l’eau, l’air et les fluides industriels.',
    eyebrow: 'Industrie',
    headline: 'Des réseaux de tuyauterie fiables pour vos installations',
    intro: [
      'Dans une usine ou un site technique, la tuyauterie transporte l’eau, l’air comprimé, la vapeur ou les fluides de production. Elle doit être étanche, bien supportée et accessible pour l’entretien.',
      'Nous préfabriquons les tronçons en atelier lorsque c’est possible, puis les posons et les raccordons sur site en limitant l’arrêt de vos installations.',
    ],
    offerTitle: 'Ce que nous réalisons',
    offer: [
      'Réseaux d’eau et d’air comprimé',
      'Lignes de fluides industriels',
      'Préfabrication en atelier',
      'Soudure acier et inox',
      'Supports, racks et passerelles',
      'Modification et extension de réseaux',
    ],
    highlights: [
      ['Étanchéité contrôlée', 'Soudures et raccords vérifiés avant la mise en service.'],
      ['Arrêts limités', 'Préparation en atelier pour réduire le temps d’intervention sur site.'],
      ['Sécurité du site', 'Travail selon les consignes de sécurité de votre installation.'],
    ],
    gallery: [
      ['/assets/rectangle99.jpg', 'Technicien devant un réseau de tuyauterie et de vannes'],
      ['/assets/rectangle77.jpg', 'Installation industrielle en acier inoxydable'],
    ],
    approach: {
      image: '/assets/about-why-video.jpg',
      imageAlt: 'Soudeur au travail dans un atelier',
      label: 'Atelier et site',
      title: 'De la ligne sur plan au réseau en service',
      paragraphs: [
        'Nous partons de vos plans, schémas ou relevés sur site pour définir le tracé, les diamètres et les supports. Les tronçons sont préparés et soudés en atelier.',
        'Sur site, nos tuyauteurs posent, raccordent et contrôlent le réseau avant sa remise en service.',
      ],
      points: ['Tracé et supportage étudiés', 'Soudures réalisées par du personnel qualifié', 'Contrôle avant mise en service'],
    },
    faq: [
      ['Pour quels fluides intervenez-vous ?', 'Eau, air comprimé et fluides industriels courants. Pour un fluide particulier, présentez-nous ses caractéristiques : nous vérifions ce que le projet demande.'],
      ['Travaillez-vous l’acier inoxydable ?', 'Oui, nous réalisons des réseaux en acier et en inox selon l’exigence de l’installation.'],
      ['Pouvez-vous intervenir sur un site en activité ?', 'Oui, en coordination avec vos équipes et dans le respect de vos consignes de sécurité. La préfabrication en atelier réduit le temps d’arrêt.'],
      ['Comment préparer une demande ?', 'Transmettez-nous les plans ou schémas, le fluide transporté, les diamètres et la localisation du site.'],
    ],
    projectSlugs: ['installation-industrielle'],
    articleSlug: 'tuyauterie-industrielle',
    cta: {
      title: 'Un réseau à créer ou à modifier ?',
      text: 'Envoyez-nous vos plans ou une description de l’installation. Nous étudions le projet avec vos équipes techniques.',
    },
  },
  {
    slug: 'couverture-bardage',
    title: 'Couverture & bardage',
    icon: 'couverture',
    image: '/assets/rectangle72.jpg',
    imageAlt: 'Structure de couverture métallique vue de dessous',
    short: 'Des enveloppes métalliques durables pour vos bâtiments.',
    description: 'METCO pose couvertures et bardages métalliques à Douala : toitures en bac acier, panneaux isolants, bardage de façade et rénovation de toitures.',
    eyebrow: 'Toitures et façades',
    headline: 'Une toiture et des façades qui protègent votre bâtiment',
    intro: [
      'La couverture et le bardage forment l’enveloppe du bâtiment : ils le protègent de la pluie, du soleil et de la chaleur. Une pose soignée évite les infiltrations et prolonge la durée de vie de l’ouvrage.',
      'Nous intervenons sur les bâtiments neufs comme sur la rénovation de toitures existantes, pour les maisons, les commerces et les sites industriels.',
    ],
    offerTitle: 'Ce que nous réalisons',
    offer: [
      'Toitures en tôle et bac acier',
      'Panneaux sandwich isolants',
      'Bardage de façade',
      'Chéneaux, gouttières et descentes',
      'Faîtages et habillages',
      'Rénovation et remplacement de toitures',
    ],
    highlights: [
      ['Étanchéité soignée', 'Recouvrements, fixations et raccords posés pour éviter les fuites.'],
      ['Confort thermique', 'Panneaux isolants possibles pour limiter la chaleur sous la toiture.'],
      ['Façade valorisée', 'Un bardage propre et durable qui modernise l’aspect du bâtiment.'],
    ],
    gallery: [
      ['/assets/rectangle105.jpg', 'Abri couvert avec toiture métallique et bardage'],
      ['/assets/rectangle111.jpg', 'Découpe d’un panneau métallique sur chantier'],
    ],
    approach: {
      image: '/assets/rectangle112.jpg',
      imageAlt: 'Soudure en atelier de construction métallique',
      label: 'Neuf ou rénovation',
      title: 'Le bon matériau pour chaque bâtiment',
      paragraphs: [
        'Le choix de la tôle, de son épaisseur et de l’isolation dépend de l’usage du bâtiment et de sa pente de toiture. Nous vous présentons les options et leurs avantages avant de lancer les travaux.',
        'En rénovation, nous vérifions d’abord l’état de la charpente pour garantir une pose solide.',
      ],
      points: ['Choix du matériau selon l’usage', 'Gestion des eaux de pluie', 'Vérification de la charpente en rénovation'],
    },
    faq: [
      ['Quelle différence entre bac acier et panneau sandwich ?', 'Le bac acier est une tôle nervurée simple et économique. Le panneau sandwich intègre une isolation entre deux parements, ce qui limite la chaleur à l’intérieur.'],
      ['Pouvez-vous remplacer une toiture qui fuit ?', 'Oui. Nous examinons la toiture et la charpente, puis proposons une réparation ou un remplacement complet selon leur état.'],
      ['Le bardage convient-il aux maisons ?', 'Oui. Il est très utilisé pour les bâtiments industriels, mais il peut aussi habiller une façade de maison ou de commerce.'],
      ['Comment demander un devis ?', 'Indiquez-nous la surface de toiture ou de façade, le type de bâtiment et sa localisation. Des photos nous aident à préparer la visite.'],
    ],
    projectSlugs: ['structure-metallique'],
    articleSlug: 'construction-metallique-au-cameroun',
    cta: {
      title: 'Une toiture ou une façade à refaire ?',
      text: 'Donnez-nous la surface, le type de bâtiment et quelques photos. Nous revenons vers vous avec une proposition.',
    },
  },
  {
    slug: 'main-doeuvre-qualifiee',
    title: 'Main-d’œuvre qualifiée',
    icon: 'main-doeuvre',
    image: '/assets/rectangle62.jpg',
    imageAlt: 'Équipe de monteurs travaillant sur une structure en hauteur',
    short: 'Des équipes techniques mobilisées selon les besoins de votre chantier.',
    description: 'METCO met à disposition à Douala soudeurs, monteurs, chaudronniers et tuyauteurs qualifiés pour renforcer vos chantiers et vos arrêts techniques.',
    eyebrow: 'Renfort de chantier',
    headline: 'Des techniciens qualifiés pour renforcer vos équipes',
    intro: [
      'Un pic d’activité, un arrêt technique ou un chantier à tenir dans les délais demandent parfois des bras supplémentaires. Nous mettons à votre disposition des techniciens habitués aux métiers du métal.',
      'Les équipes sont constituées selon vos besoins : métiers, nombre de personnes et durée, pour une intervention ponctuelle ou sur toute la durée du chantier.',
    ],
    offerTitle: 'Les profils disponibles',
    offer: [
      'Soudeurs',
      'Monteurs en charpente métallique',
      'Chaudronniers',
      'Tuyauteurs',
      'Aides et manœuvres encadrés',
      'Chefs d’équipe',
    ],
    highlights: [
      ['Profils du métier', 'Des techniciens formés aux travaux de construction métallique.'],
      ['Équipe sur mesure', 'Nombre de personnes et durée ajustés à votre planning.'],
      ['Sécurité', 'Personnel équipé et sensibilisé aux consignes de chantier.'],
    ],
    gallery: [
      ['/assets/rectangle100.jpg', 'Technicien équipé travaillant sur un chantier'],
      ['/assets/rectangle84.jpg', 'Chef d’équipe préparant les plans en atelier'],
    ],
    approach: {
      image: '/assets/about-intro-bottom.jpg',
      imageAlt: 'Technicien METCO découpant un profilé métallique',
      label: 'Une équipe prête',
      title: 'Les bons profils, au bon moment',
      paragraphs: [
        'Vous nous décrivez le chantier, les tâches et le planning. Nous constituons l’équipe adaptée et organisons sa mobilisation.',
        'Nos techniciens travaillent selon vos consignes et vos règles de sécurité, avec un interlocuteur METCO pour le suivi.',
      ],
      points: ['Définition des profils et du nombre', 'Mobilisation selon votre planning', 'Suivi par un interlocuteur METCO'],
    },
    faq: [
      ['Quels profils pouvez-vous mettre à disposition ?', 'Soudeurs, monteurs, chaudronniers, tuyauteurs, aides encadrés et chefs d’équipe, selon les besoins du chantier.'],
      ['Pour quelle durée ?', 'De quelques jours pour un arrêt technique à plusieurs mois pour un chantier, selon votre planning.'],
      ['Le personnel est-il équipé ?', 'Oui, nos techniciens interviennent avec leurs équipements de protection individuelle et respectent les consignes de votre site.'],
      ['Comment formuler une demande ?', 'Indiquez-nous les métiers recherchés, le nombre de personnes, la durée, le lieu et la date de démarrage.'],
    ],
    projectSlugs: ['chantier-metallique'],
    articleSlug: 'soudure-inox',
    cta: {
      title: 'Besoin de renfort sur votre chantier ?',
      text: 'Dites-nous quels métiers, combien de personnes et pour quelle durée. Nous organisons la mobilisation de l’équipe.',
    },
  },
  {
    slug: 'metallerie',
    title: 'Métallerie',
    icon: 'metallerie',
    image: '/assets/rectangle58.jpg',
    imageAlt: 'Garde-corps métalliques et vitrés sur les balcons d’un immeuble',
    short: 'Garde-corps, escaliers, grilles et ouvrages métalliques du bâtiment.',
    description: 'METCO réalise vos ouvrages de métallerie à Douala : garde-corps, escaliers, rampes, grilles de défense, portes et clôtures métalliques sur mesure.',
    eyebrow: 'Ouvrages du bâtiment',
    headline: 'Des ouvrages métalliques qui sécurisent et habillent votre bâtiment',
    intro: [
      'La métallerie regroupe tous les éléments en métal qui rendent un bâtiment sûr et pratique : garde-corps, escaliers, rampes, grilles, portes ou clôtures. Ils doivent être solides, bien fixés et s’accorder avec l’architecture.',
      'Nous les fabriquons aux dimensions de votre bâtiment, pour une maison, un immeuble, un commerce ou un site professionnel, en neuf comme en rénovation.',
    ],
    offerTitle: 'Ce que nous réalisons',
    offer: [
      'Garde-corps et balustrades',
      'Escaliers droits ou hélicoïdaux',
      'Rampes et mains courantes',
      'Grilles de défense et barreaudages',
      'Portes et portillons métalliques',
      'Clôtures et grillages',
    ],
    highlights: [
      ['Sécurité', 'Des ouvrages solides et correctement fixés pour protéger les personnes et les biens.'],
      ['Sur mesure', 'Chaque pièce est fabriquée aux cotes relevées sur place.'],
      ['Esthétique', 'Un dessin et une finition choisis pour s’accorder à votre façade.'],
    ],
    gallery: [
      ['/assets/rectangle111.jpg', 'Découpe d’une grille métallique sur chantier'],
      ['/assets/about-why-video.jpg', 'Soudure d’un cadre métallique en atelier'],
    ],
    approach: {
      image: '/assets/rectangle83.jpg',
      imageAlt: 'Fabrication d’un ouvrage métallique en atelier',
      label: 'Relevé, atelier, pose',
      title: 'Des pièces fabriquées à vos cotes',
      paragraphs: [
        'Nous relevons les dimensions sur place et vous proposons un dessin adapté à votre bâtiment : forme, remplissage, finition et teinte.',
        'Les ouvrages sont fabriqués et traités contre la corrosion en atelier, puis posés et fixés par nos équipes.',
      ],
      points: ['Relevé des cotes sur place', 'Traitement contre la corrosion', 'Pose et fixation par nos équipes'],
    },
    faq: [
      ['Quels ouvrages de métallerie réalisez-vous ?', 'Garde-corps, escaliers, rampes, grilles de défense, portes, portillons et clôtures métalliques, sur mesure.'],
      ['Pouvez-vous reproduire un modèle de garde-corps ou de grille ?', 'Oui. Montrez-nous une photo ou un croquis : nous l’adaptons aux dimensions de votre bâtiment.'],
      ['Intervenez-vous en rénovation ?', 'Oui, pour remplacer ou renforcer un ouvrage existant, ou en ajouter un sur un bâtiment déjà construit.'],
      ['Comment demander un devis ?', 'Envoyez-nous le type d’ouvrage, les dimensions approximatives, quelques photos et la localisation.'],
    ],
    projectSlugs: ['portail-sur-mesure'],
    articleSlug: 'soudure-inox',
    cta: {
      title: 'Un garde-corps, un escalier ou une grille à réaliser ?',
      text: 'Dites-nous ce dont vous avez besoin, avec les dimensions et quelques photos. Nous vous proposons une solution et un devis.',
    },
  },
  {
    slug: 'pergola-sur-mesure',
    title: 'Pergola sur mesure',
    icon: 'pergola',
    image: '/assets/rectangle57.jpg',
    imageAlt: 'Pergola métallique à lames installée sur une terrasse',
    short: 'Une structure métallique conçue selon votre espace et votre usage.',
    description: 'METCO conçoit et pose des pergolas métalliques sur mesure à Douala, pour terrasses, jardins, entrées et espaces commerciaux.',
    eyebrow: 'Aménagement extérieur',
    headline: 'Une pergola métallique dessinée pour votre terrasse',
    intro: [
      'Une pergola crée un espace ombragé et protégé que l’on utilise toute l’année. Nous la dimensionnons d’après la surface à couvrir, l’orientation du soleil, l’exposition aux pluies et la façon dont vous comptez utiliser l’espace.',
      'Adossée à la maison ou autoportante, elle peut recevoir une toiture fixe, des lames orientables, des panneaux ajourés ou un éclairage intégré, selon le modèle retenu ensemble.',
    ],
    offerTitle: 'Ce que nous réalisons',
    offer: [
      'Pergolas adossées ou autoportantes',
      'Toiture fixe, à lames ou ajourée',
      'Panneaux décoratifs et brise-vue',
      'Abris de terrasse et de parking',
      'Couleur et finition au choix',
      'Pose et fixation sur dalle ou plots',
    ],
    highlights: [
      ['Dimensions sur mesure', 'Chaque pergola est dessinée pour votre terrasse, pas adaptée d’un modèle standard.'],
      ['Pensée pour le climat', 'Protection contre le soleil et les fortes pluies, évacuation de l’eau prévue dès la conception.'],
      ['Finition soignée', 'Assemblages propres, traitement contre la corrosion et teinte choisie avec vous.'],
    ],
    gallery: [
      ['/assets/rectangle104.jpg', 'Pergola métallique avec salon de jardin et éclairage'],
      ['/assets/rectangle106.jpg', 'Pergola avec panneau décoratif ajouré au bord d’une piscine'],
    ],
    approach: {
      image: '/assets/about-why-pergola.jpg',
      imageAlt: 'Pose d’une pergola métallique dans un jardin',
      label: 'De l’idée à la pose',
      title: 'Votre modèle, adapté à votre terrasse',
      paragraphs: [
        'Vous pouvez venir avec une photo, un croquis ou simplement une envie. Nous relevons les dimensions sur place, proposons une structure et une couverture adaptées, puis validons avec vous la teinte et les finitions.',
        'La pergola est fabriquée puis posée par nos équipes, qui laissent le chantier propre.',
      ],
      points: ['Relevé des dimensions sur place', 'Choix de la couverture et de la teinte', 'Fabrication et pose par nos équipes'],
    },
    faq: [
      ['Une pergola peut-elle être réalisée sur mesure ?', 'Oui. Chaque pergola METCO est dessinée selon les dimensions de votre terrasse, l’orientation et l’usage prévu.'],
      ['Quels espaces peuvent accueillir une pergola métallique ?', 'Terrasse, jardin, bord de piscine, entrée de maison, parking ou terrasse de restaurant : la structure s’adapte à la configuration du site.'],
      ['Puis-je demander une pergola selon un modèle particulier ?', 'Oui. Montrez-nous une photo ou un croquis de référence : nous étudions comment le reproduire ou l’adapter à votre espace.'],
      ['Comment demander un devis pour une pergola ?', 'Envoyez-nous les dimensions approximatives, la localisation et quelques photos de l’espace. Nous revenons vers vous pour organiser une visite si nécessaire.'],
    ],
    projectSlugs: ['pergola-sur-mesure', 'pergola-contemporaine'],
    articleSlug: 'pergola-metallique',
    cta: {
      title: 'Parlons de votre future pergola',
      text: 'Indiquez-nous la surface à couvrir, la localisation et l’usage prévu. Nous vous proposons une solution et un devis adaptés.',
    },
  },
  {
    slug: 'portails-motorises',
    title: 'Portails motorisés',
    icon: 'portail',
    image: '/assets/rectangle109.jpg',
    imageAlt: 'Portail métallique moderne à deux battants devant une maison',
    short: 'Des accès fiables et adaptés aux contraintes de votre propriété.',
    description: 'METCO fabrique et motorise des portails métalliques battants ou coulissants à Douala, sur mesure pour les maisons, résidences et sites professionnels.',
    eyebrow: 'Accès et sécurité',
    headline: 'Un portail métallique robuste, ouvert d’un simple geste',
    intro: [
      'Le portail est la première protection de votre propriété et l’accès que vous utilisez chaque jour. Nous le fabriquons aux dimensions exactes de votre entrée, avec le style et le niveau d’occultation que vous souhaitez.',
      'Battant ou coulissant selon la place disponible, il peut être équipé d’une motorisation et d’une commande à distance, ou prévu pour être motorisé plus tard.',
    ],
    offerTitle: 'Ce que nous réalisons',
    offer: [
      'Portails battants et coulissants',
      'Motorisation et télécommande',
      'Portillons piétons assortis',
      'Remplissage plein, ajouré ou à lames',
      'Clôtures et grilles de même style',
      'Réparation et motorisation de portails existants',
    ],
    highlights: [
      ['Fabriqué sur mesure', 'Dimensions, style et remplissage choisis selon votre entrée et votre façade.'],
      ['Confort au quotidien', 'Ouverture à distance, sans descendre de voiture, même sous la pluie.'],
      ['Sécurité renforcée', 'Structure rigide, serrure et accessoires de sécurité selon le modèle retenu.'],
    ],
    gallery: [
      ['/assets/rectangle108.jpg', 'Portail coulissant métallique gris devant une villa'],
      ['/assets/rectangle107.jpg', 'Portail métallique avec portillon intégré'],
    ],
    approach: {
      image: '/assets/rectangle110.jpg',
      imageAlt: 'Découpe de pièces métalliques en atelier',
      label: 'Fabrication en atelier',
      title: 'Un portail pensé pour votre entrée',
      paragraphs: [
        'Nous relevons la largeur de passage, la pente du terrain et l’espace disponible pour l’ouverture. Ces mesures déterminent le type de portail, battant ou coulissant, et la motorisation la plus adaptée.',
        'Le portail est fabriqué en atelier, puis posé et réglé sur place pour une ouverture souple et fiable.',
      ],
      points: ['Choix battant ou coulissant selon la place', 'Motorisation adaptée au poids du portail', 'Pose, réglage et prise en main'],
    },
    faq: [
      ['Faut-il choisir un portail battant ou coulissant ?', 'Cela dépend de la place disponible et de la pente de l’entrée. Le coulissant convient aux allées courtes ou en pente, le battant aux entrées dégagées. Nous vous conseillons lors du relevé.'],
      ['Peut-on motoriser un portail existant ?', 'Souvent oui, si la structure est en bon état. Nous vérifions le portail avant de proposer une motorisation adaptée.'],
      ['Le portail fonctionne-t-il pendant une coupure de courant ?', 'Un portail motorisé dispose d’un déverrouillage manuel. Selon le modèle de motorisation, une batterie de secours peut aussi être prévue.'],
      ['Quelles informations donner pour un devis ?', 'La largeur et la hauteur de l’entrée, le style souhaité, une photo de l’accès et votre localisation.'],
    ],
    projectSlugs: ['portail-sur-mesure'],
    articleSlug: 'portails-motorises',
    cta: {
      title: 'Un nouveau portail pour votre entrée',
      text: 'Envoyez-nous les dimensions de l’entrée et une photo de l’accès. Nous vous proposons un modèle et un devis adaptés.',
    },
  },
]


export const projects = [
  { slug: 'pergola-sur-mesure', title: 'Pergola sur mesure', category: 'Pergolas', image: '/assets/rectangle57.jpg' },
  { slug: 'pergola-contemporaine', title: 'Pergola contemporaine', category: 'Structures métalliques', image: '/assets/rectangle58.jpg' },
  { slug: 'structure-metallique', title: 'Structure métallique', category: 'Construction', image: '/assets/rectangle61.jpg' },
  { slug: 'installation-industrielle', title: 'Installation industrielle', category: 'Tuyauterie', image: '/assets/rectangle59.jpg' },
  { slug: 'portail-sur-mesure', title: 'Portail sur mesure', category: 'Métallerie', image: '/assets/rectangle60.jpg' },
  { slug: 'chantier-metallique', title: 'Chantier métallique', category: 'Construction', image: '/assets/rectangle62.jpg' },
] as const

export const featuredProject = {
  slug: 'pergola-sur-mesure',
  title: 'Pergola sur mesure',
  category: 'Pergola',
  image: '/assets/rectangle57.jpg',
}

/** Shared so the home page can emit FAQPage structured data from the same source. */
export const faqs = [
  {
    question: 'Quels services propose METCO ?',
    answer: "METCO intervient en chaudronnerie, charpentes et structures métalliques, tuyauterie industrielle, couverture et bardage, mise à disposition de main-d'œuvre qualifiée, métallerie, pergolas sur mesure et portails motorisés.",
  },
  {
    question: 'Structures métalliques sur mesure ?',
    answer: 'Oui, METCO conçoit et réalise des structures métalliques entièrement sur mesure, adaptées à vos contraintes techniques et architecturales.',
  },
  {
    question: 'Tuyauterie industrielle ?',
    answer: "METCO dispose d'une expertise reconnue en tuyauterie industrielle, de la conception des plans à la pose et la mise en service.",
  },
  {
    question: "Types d'ouvrages réalisables",
    answer: 'Pergolas, portails motorisés, charpentes, hangars, structures industrielles, bardages, couvertures métalliques et bien plus encore.',
  },
  {
    question: 'Comment demander un devis à METCO ?',
    answer: 'Contactez-nous par téléphone au +237 698 158 692, par email à contact@metco237.com, ou via le formulaire de notre site. Nous vous répondons sous 24h.',
  },
]

export const articles = [
  { slug: 'chaudronnerie-industrielle', title: "Chaudronnerie industrielle : de la conception à la réalisation d'un ouvrage", image: '/assets/rectangle98.jpg', date: '20', month: 'SEPT', year: '2026', category: 'Chaudronnerie' },
  { slug: 'tuyauterie-industrielle', title: "Tuyauterie industrielle : les exigences essentielles d'une installation fiable", image: '/assets/rectangle99.jpg', date: '20', month: 'SEPT', year: '2026', category: 'Tuyauterie' },
  { slug: 'construction-metallique-au-cameroun', title: 'Construction métallique au Cameroun : quels avantages pour les projets modernes ?', image: '/assets/rectangle100.jpg', date: '20', month: 'SEPT', year: '2026', category: 'Construction' },
  { slug: 'soudure-inox', title: 'Soudure inox : les étapes d’un assemblage durable', image: '/assets/rectangle104.jpg', date: '18', month: 'SEPT', year: '2026', category: 'Soudure' },
  { slug: 'pergola-metallique', title: 'Comment choisir une pergola métallique adaptée à son espace ?', image: '/assets/rectangle105.jpg', date: '16', month: 'SEPT', year: '2026', category: 'Pergolas' },
  { slug: 'portails-motorises', title: 'Portails motorisés : associer sécurité et confort au quotidien', image: '/assets/rectangle106.jpg', date: '12', month: 'SEPT', year: '2026', category: 'Métallerie' },
] as const

export const galleryImages = [
  '/assets/rectangle104.jpg', '/assets/rectangle105.jpg', '/assets/rectangle106.jpg',
  '/assets/rectangle107.jpg', '/assets/rectangle108.jpg', '/assets/rectangle109.jpg',
  '/assets/rectangle110.jpg', '/assets/rectangle111.jpg', '/assets/rectangle112.jpg',
  '/assets/rectangle57.jpg', '/assets/rectangle58.jpg', '/assets/rectangle61.jpg',
] as const
