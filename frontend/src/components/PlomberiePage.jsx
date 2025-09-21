import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Check } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const PlomberiePage = () => {
  // Services d'urgence
  const urgenceServices = [
    "Fuites d'eau, infiltrations",
    "Débouchage de canalisations", 
    "Remplacement de robinetterie",
    "Réparation chauffe-eau et ballon d'eau chaude"
  ];

  // Services installation salles de bains
  const sallesBainsServices = [
    "Pose complète de douches, baignoires, WC, lavabos",
    "Robinetterie moderne et économique",
    "Raccordement eau et évacuations"
  ];

  // Services chauffe-eau
  const chauffeEauServices = [
    "Installation chauffe-eau électriques, thermodynamiques, solaires",
    "Remplacement rapide et entretien annuel"
  ];

  // Services raccordement
  const raccordementServices = [
    "Raccordement conforme au réseau d'eau potable",
    "Installation tout-à-l'égout selon les normes en vigueur"
  ];

  // Avantages (même que page d'accueil)
  const avantages = [
    {
      title: 'Garantie décennale',
      description: 'Vos installations garanties 10 ans pour une sérénité totale.'
    },
    {
      title: 'Devis sous 24h', 
      description: 'Recevez votre devis personnalisé sous 24h !'
    },
    {
      title: 'Tarifs accessibles',
      description: 'Des prestations de qualité à des tarifs accessibles.'
    },
    {
      title: 'SAV sous 24h',
      description: 'Intervention rapide en moins de 24h pour votre confort.'
    }
  ];

  // Couleurs des cartes d'avantages
  const cardColors = [
    'bg-cyan-400',
    'bg-yellow-400', 
    'bg-red-500',
    'bg-orange-400'
  ];

  // Étapes méthodologie
  const methodologie = [
    {
      number: '01',
      title: 'Devis rapide',
      description: 'Contactez-nous par téléphone ou via notre formulaire.',
      bgColor: 'bg-pink-200',
      textColor: 'text-blue-900'
    },
    {
      number: '02', 
      title: 'Intervention',
      description: 'Nous vous apportons une solution adaptée.',
      bgColor: 'bg-yellow-400',
      textColor: 'text-blue-900'
    },
    {
      number: '03',
      title: 'Livraison & suivi', 
      description: 'Nous assurons le suivi et restons disponibles sous 24h.',
      bgColor: 'bg-cyan-400',
      textColor: 'text-blue-900'
    }
  ];

  // Critères d'éligibilité
  const criteres = [
    "Travaux réalisés par un artisan certifié RGE",
    "Résidence principale construite depuis plus de 2 ans",
    "Travaux d'amélioration énergétique éligibles (chauffage, climatisation, isolation)",
    "Matériel répondant aux normes techniques exigées",
    "Certaines aides dépendent des revenus du foyer"
  ];

  // Atouts majeurs
  const atouts = [
    "Diagnostic personnalisé",
    "Respect des délais", 
    "Transparence totale",
    "Éco-responsabilité"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Section Hero */}
      <section className="relative h-[400px] bg-cover bg-center bg-no-repeat" 
               style={{backgroundImage: 'url(https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b348d1c45c4ba1a9b05_plombier-climeo31-aucamville.png)'}}>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Votre Plombier à Toulouse
            </h1>
            <p className="text-lg lg:text-xl">
              Un problème de plomberie ? Plombier2.0 intervient rapidement sur Toulouse, Castelginest, Fenouillet, Aucamville 
              et sa région.
            </p>
          </div>
        </div>
      </section>

      {/* Section Urgences & Dépannages */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8 text-center">
            Urgences & Dépannages express
          </h2>
          <div className="space-y-4">
            {urgenceServices.map((service, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="text-blue-900 text-lg">•</span>
                <span className="text-gray-700 text-lg">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Installation salles de bains */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8 text-center">
            Installation salles de bains & sanitaires
          </h2>
          <div className="space-y-4">
            {sallesBainsServices.map((service, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="text-blue-900 text-lg">•</span>
                <span className="text-gray-700 text-lg">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Chauffe-eau */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8 text-center">
            Chauffe-eau : Installation & remplacement
          </h2>
          <div className="space-y-4">
            {chauffeEauServices.map((service, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="text-blue-900 text-lg">•</span>
                <span className="text-gray-700 text-lg">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Raccordement */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8 text-center">
            Raccordement réseau eau & tout-à-l'égout
          </h2>
          <div className="space-y-4">
            {raccordementServices.map((service, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="text-blue-900 text-lg">•</span>
                <span className="text-gray-700 text-lg">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Pourquoi choisir - même que page d'accueil */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
              Pourquoi choisir Plombier2.0 à Toulouse ?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {avantages.map((avantage, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`w-16 h-16 ${cardColors[index]} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                  <img 
                    src={index === 0 ? 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030c94_feature-icon-01.svg' :
                         index === 1 ? 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030c95_feature-icon-02.svg' :
                         index === 2 ? 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cf2e55110c8ef373b77872_%E2%82%AC.png' :
                         'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cf2f2bcd2d97dfe32f30e9_rouage.png'} 
                    alt={avantage.title}
                    className="w-8 h-8 filter brightness-0"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-blue-900 mb-2">
                    {avantage.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {avantage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Méthodologie */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
              Méthodologie
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {methodologie.map((step, index) => (
              <div key={index} className="text-center">
                <div className={`w-20 h-32 ${step.bgColor} rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg`}>
                  <span className={`text-2xl font-bold ${step.textColor}`}>
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Critères d'éligibilité */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Texte à gauche */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8">
                Critères d'éligibilité
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                Nous vous accompagnons pour vérifier précisément votre éligibilité pour bénéficier des aides financières de l'État.
              </p>
              
              <div className="space-y-4 mb-8">
                {criteres.map((critere, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <span className="text-blue-900 text-lg">•</span>
                    <span className="text-gray-700">{critere}</span>
                  </div>
                ))}
              </div>

              <Button className="bg-blue-900 hover:bg-blue-800 text-white rounded-full px-8 py-3">
                En savoir plus
              </Button>
            </div>

            {/* Image et carte à droite */}
            <div className="relative">
              <img 
                src="https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030caf_apply-image.avif"
                alt="Éligibilité aides financières"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
              
              {/* Carte Nos atouts majeurs superposée */}
              <Card className="absolute -bottom-6 -right-6 w-80 border-0 shadow-xl rounded-2xl bg-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-6">
                    Nos atouts majeurs
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {atouts.map((atout, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="bg-green-100 rounded-full p-1">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                        <span className="text-sm text-gray-700">{atout}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Section FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
              Questions fréquemment posées
            </h2>
            <p className="text-gray-600 text-lg">
              Nous répondons aux questions les plus fréquemment posées par nos clients en plomberie sur Toulouse.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Êtes-vous habilités à installer des chauffe-eaux thermodynamiques ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Oui, Plombier2.0 est certifié RGE (Reconnu Garant de l'Environnement) et habilité à installer tous types de chauffe-eaux thermodynamiques. 
                Nos techniciens sont formés aux dernières technologies et respectent toutes les normes en vigueur. 
                Cette certification vous permet également de bénéficier des aides financières de l'État pour vos travaux de rénovation énergétique.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Vos interventions permettent-elles de bénéficier des aides de l'État ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Absolument ! Grâce à notre certification RGE, vous pouvez prétendre à plusieurs dispositifs d'aide : 
                MaPrimeRénov', l'éco-prêt à taux zéro, la TVA réduite à 5,5%, et les aides des collectivités locales. 
                Nous vous accompagnons dans toutes vos démarches administratives et vous aidons à monter vos dossiers de demande d'aides pour maximiser vos économies.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Installez-vous des systèmes d'adoucisseurs d'eau pour protéger mes appareils sanitaires ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Oui, nous proposons l'installation complète d'adoucisseurs d'eau pour protéger vos installations sanitaires du calcaire. 
                Cet équipement prolonge la durée de vie de vos appareils (chauffe-eau, lave-linge, lave-vaisselle) et améliore votre confort quotidien. 
                Nous vous conseillons sur le modèle le mieux adapté à votre consommation et à la dureté de l'eau dans votre secteur de Toulouse.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Proposez-vous des contrats d'entretien annuel pour mes équipements ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Oui, nous proposons des contrats d'entretien personnalisés pour tous vos équipements de plomberie et chauffage. 
                Ces contrats incluent une visite annuelle préventive, un dépannage prioritaire, et des tarifs préférentiels sur les pièces et main-d'œuvre. 
                C'est la garantie d'un fonctionnement optimal de vos installations et d'éviter les pannes coûteuses. 
                Contactez-nous pour établir un devis sur mesure.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Intervenez-vous en urgence le week-end et les jours fériés ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Oui, Plombier2.0 assure un service d'urgence 7j/7 pour les dépannages critiques : fuites importantes, 
                chaudière en panne en hiver, canalisations bouchées, etc. Nous intervenons dans les meilleurs délais sur Toulouse et sa région. 
                Un supplément s'applique pour les interventions le week-end et jours fériés, mais nous privilégions toujours la transparence tarifaire.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Section Autres Services */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-12">
            Autres Services
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
            {/* Service Chauffage */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img 
                  src="https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b342b2681be091b2351_chauffagiste-climeo31-aucamville.png"
                  alt="Chauffage"
                  className="w-full h-[300px] object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.33 24l-2.83-2.829 9.339-9.175-9.339-9.167 2.83-2.829 12.17 11.996z"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">
                Chauffage
              </h3>
              <p className="text-gray-600 text-lg">
                Chauffage performant, économique et confort garanti toute l'année.
              </p>
            </div>

            {/* Service Climatisation */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img 
                  src="https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b335e0f4e59fd6cfc97_climatisation-climeo31-aucamville.png"
                  alt="Climatisation"
                  className="w-full h-[300px] object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.33 24l-2.83-2.829 9.339-9.175-9.339-9.167 2.83-2.829 12.17 11.996z"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-orange-500 mb-3">
                Climatisation
              </h3>
              <p className="text-gray-600 text-lg">
                Climatisation réversible dès 1150€, confort optimal été comme hiver.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Floating Contact Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a href="tel:+33123456789" className="block">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110">
            <svg className="w-6 h-6" fill="#ffffff" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
          </Button>
        </a>
      </div>
    </div>
  );
};

export default PlomberiePage;