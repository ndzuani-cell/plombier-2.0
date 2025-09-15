// Données mockées pour le site Climeo31
export const mockData = {
  // Navigation
  navigation: [
    { name: 'Plomberie', href: '/plomberie' },
    { name: 'Chauffage', href: '/chauffage' },
    { name: 'Climatisation', href: '/climatisation' },
    { name: 'Domotique', href: '/domotique' },
    { name: 'Toutes les pages', href: '/pages', hasDropdown: true }
  ],

  // Hero section
  hero: {
    title: 'Votre Plombier Chauffagiste basé à Aucamville et alentours',
    subtitle: 'Un artisan local pour l\'installation, l\'entretien et le dépannage d\'urgence à des tarifs accessibles. Plombier et chauffagiste expert à Aucamville, Castelginest, Fenouillet, Toulouse et sa région.',
    ctaText: 'Devis sous 24h',
    approvalText: 'Service approuvé par + de 100 foyers',
    backgroundImage: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cf14582eda3878eaa12b4c_plombier-aucamville.png'
  },

  // Avantages
  features: [
    {
      icon: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030c94_feature-icon-01.svg',
      title: 'Garantie décennale',
      description: 'Vos installations garanties 10 ans pour une sérénité totale.'
    },
    {
      icon: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030c95_feature-icon-02.svg',
      title: 'Devis sous 24h',
      description: 'Recevez votre devis personnalisé sous 24h !'
    },
    {
      icon: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cf2f2bcd2d97dfe32f30e9_rouage.png',
      title: 'SAV sous 24h',
      description: 'Intervention rapide en moins de 24h pour votre confort.'
    },
    {
      icon: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cf2e55110c8ef373b77872_%E2%82%AC.png',
      title: 'Tarifs accessibles',
      description: 'Des prestations de qualité à des tarifs accessibles.'
    }
  ],

  // Services
  services: [
    {
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b348d1c45c4ba1a9b05_plombier-climeo31-aucamville.png',
      title: 'Plomberie',
      description: 'Dépannage et maintenance rapide, efficace et installation sur mesure.',
      link: '/plomberie'
    },
    {
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b342b2681be091b2351_chauffagiste-climeo31-aucamville.png',
      title: 'Chauffage',
      description: 'Chauffage performant, économique et confort garanti toute l\'année.',
      link: '/chauffage'
    },
    {
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b335e0f4e59fd6cfc97_climatisation-climeo31-aucamville.png',
      title: 'Climatisation',
      description: 'Climatisation réversible dès 1150€, confort optimal été comme hiver.',
      link: '/climatisation'
    },
    {
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b34e36d08e165b83474_thermostatique-climeo31-aucamville.png',
      title: 'Tête de chauffage connectée',
      description: 'Chauffage intelligent, contrôlez votre confort depuis votre smartphone.',
      link: '/tete-de-chauffage-connectee'
    }
  ],

  // Statistiques
  stats: [
    { number: '100%', label: 'Satisfaction Google' },
    { number: '+15 ans', label: 'D\'expérience professionnelle' },
    { number: '1 150€', label: 'Prix d\'entrée pour votre clim' }
  ],

  // Processus
  process: [
    {
      number: '01',
      title: 'Devis rapide',
      description: 'Contactez-nous par téléphone ou via notre formulaire : devis gratuit sous 24h.',
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030ca9_step-image-01.avif'
    },
    {
      number: '02',
      title: 'Intervention',
      description: 'Nous réalisons un diagnostic précis pour vous apporter une solution adaptée.',
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67eb7e0d748513079d84b841_plombier-aucamville-intervention.png'
    },
    {
      number: '03',
      title: 'Livraison & suivi',
      description: 'Votre projet terminé, nous assurons le suivi et restons disponibles sous 24h en cas de SAV.',
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67eb7e0d418c0867fa566fab_chauffagiste-aucamville-launaguet.png'
    }
  ],

  // Types de clients
  clientTypes: [
    {
      title: 'Particuliers',
      description: 'Un artisan local à votre écoute pour tous vos travaux d\'installation, rénovation et dépannage en plomberie, chauffage et climatisation.'
    },
    {
      title: 'Professionnels',
      description: 'Des solutions fiables et réactives adaptées à vos besoins professionnels : commerces, bureaux, locaux industriels et tertiaires.'
    },
    {
      title: 'Collectivités locales',
      description: 'Un partenaire technique sérieux et rapide pour garantir confort et sécurité dans les bâtiments publics et municipaux.'
    },
    {
      title: 'Architectes et promoteurs',
      description: 'Collaborez avec un spécialiste certifié RGE pour vos projets neufs ou de rénovation, avec des installations garanties 10 ans.'
    }
  ],

  // Témoignages
  testimonials: [
    {
      name: 'Orianne F.',
      content: 'À contacter sans hésiter ! Cyril est intervenu pour un problème d\'évacuation. Il a été professionnel, disponible et proposait un tarif très compétitif. Le travail étant impeccable, il a également changé notre chaudière ainsi que notre VMC.',
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030ce2_hero-image-05.avif',
      rating: 5
    },
    {
      name: 'Frédéric M.',
      content: 'Un professionnel organisé, efficient et réactif. En 2h, il m\'a changé les toilettes tout en améliorant l\'évacuation existante pour une finition plus propre. Sympathique, transparent et force de proposition, je ferai appel à Cyril pour mon projet suivant d\'installation de clim réversible.',
      image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030ce0_hero-image-02.avif',
      rating: 5
    }
  ],

  // Articles de blog
  blogArticles: [
    {
      image: 'https://cdn.prod.website-files.com/67cef0eb91d376e566030c3d/688c5b10375024bdbc6c29ef_climatisation-reversible-climeo31-aucamville.png',
      category: 'Climatisation',
      title: 'Installation de climatisation réversible : étapes, budget et confort toute l\'année',
      link: '/blog/installation-climatisation-reversible'
    },
    {
      image: 'https://cdn.prod.website-files.com/67cef0eb91d376e566030c3d/688c5b1ac014fd68867b7e78_climeo31-aucamville-systeme-de-chauffage.png',
      category: 'Chauffage',
      title: 'Maintenance et entretien du système de chauffage : garanties, fréquence et bonnes pratiques',
      link: '/blog/maintenance-entretien-chauffage'
    },
    {
      image: 'https://cdn.prod.website-files.com/67cef0eb91d376e566030c3d/688c5b28d0cd934e04adb892_chauffe-eau-thermodynamique-climeo31.png',
      category: 'Chauffage',
      title: 'Chauffe-eau thermodynamique : performance, économies et éligibilité aux aides',
      link: '/blog/chauffe-eau-thermodynamique'
    }
  ],

  // Atouts
  assets: [
    'Diagnostic personnalisé',
    'Respect des délais',
    'Transparence totale',
    'Éco-responsabilité'
  ]
};