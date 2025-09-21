import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Check } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const ChauffagePage = () => {
  // Services de dépannage chauffage
  const depannageServices = [
    "Réparation rapide chaudières gaz",
    "Intervention urgente pompes à chaleur", 
    "Diagnostic et remise en route chauffage"
  ];

  // Services installation
  const installationServices = [
    "Chaudières à gaz performantes et économiques",
    "Pompes à chaleur air-eau / air-air",
    "Solutions adaptées à votre logement"
  ];

  // Services entretien
  const entretienServices = [
    "Contrats d'entretien chauffage",
    "Optimisation des performances énergétiques",
    "Prolongation de la durée de vie des équipements"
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
               style={{backgroundImage: 'url(https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b342b2681be091b2351_chauffagiste-climeo31-aucamville.png)'}}>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Votre Chauffagiste à Toulouse
            </h1>
            <p className="text-lg lg:text-xl">
              Un problème de chauffage ? Plombier2.0 intervient rapidement sur Toulouse, Castelginest, Fenouillet, Aucamville 
              et alentours.
            </p>
          </div>
        </div>
      </section>

      {/* Section Dépannage chauffage express */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8 text-center">
            Dépannage chauffage express
          </h2>
          <div className="space-y-4">
            {depannageServices.map((service, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="text-blue-900 text-lg">•</span>
                <span className="text-gray-700 text-lg">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Installation de chaudières & pompes à chaleur */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8 text-center">
            Installation de chaudières & pompes à chaleur
          </h2>
          <div className="space-y-4">
            {installationServices.map((service, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="text-blue-900 text-lg">•</span>
                <span className="text-gray-700 text-lg">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Entretien & Maintenance annuelle */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8 text-center">
            Entretien & Maintenance annuelle
          </h2>
          <div className="space-y-4">
            {entretienServices.map((service, index) => (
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
              Nous répondons aux questions les plus fréquemment posées par nos clients en chauffage sur Toulouse.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Quel chauffage choisir pour faire des économies d'énergie ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Pour maximiser vos économies d'énergie, nous recommandons les pompes à chaleur air-eau qui peuvent réduire votre facture de chauffage jusqu'à 60%. 
                Les chaudières à condensation gaz représentent également un excellent compromis performance/prix. 
                Plombier2.0 vous conseille sur la solution la mieux adaptée à votre logement, votre budget et vos habitudes de consommation, 
                en tenant compte de l'isolation de votre habitation et de vos besoins spécifiques.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Proposez-vous des contrats d'entretien annuels pour chaudières ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Oui, Plombier2.0 propose des contrats d'entretien sur mesure pour tous types de chaudières (gaz, fioul, granulés). 
                Nos contrats incluent une visite annuelle obligatoire, le nettoyage des composants, le contrôle des sécurités, 
                l'optimisation des réglages et un dépannage prioritaire en cas de panne. 
                Cette maintenance préventive vous garantit sécurité, performance optimale et prolongation de la durée de vie de votre équipement.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Combien coûte l'installation d'une pompe à chaleur ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Le prix d'installation d'une pompe à chaleur varie de 8 000€ à 15 000€ selon le type (air-air, air-eau), 
                la puissance nécessaire et la complexité de l'installation. Grâce à notre certification RGE, vous pouvez bénéficier 
                d'aides importantes : MaPrimeRénov' (jusqu'à 4 000€), éco-prêt à taux zéro, prime CEE et TVA réduite à 5,5%. 
                Contactez Plombier2.0 pour un devis personnalisé et gratuit sous 24h.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Vos installations de chauffage permettent-elles d'obtenir des aides financières ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Absolument ! Notre certification RGE (Reconnu Garant de l'Environnement) vous donne accès à toutes les aides publiques : 
                MaPrimeRénov', éco-prêt à taux zéro, primes CEE, aides locales et TVA réduite. 
                Plombier2.0 vous accompagne dans toutes vos démarches administratives, évalue votre éligibilité et 
                vous aide à monter vos dossiers pour maximiser le montant de vos aides et réduire significativement le coût de vos travaux.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white rounded-2xl border border-gray-200 px-6">
              <AccordionTrigger className="text-left text-lg font-medium text-blue-900 hover:no-underline py-6">
                Est-ce facile d'installer un thermostat connecté sur mon chauffage existant ?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6">
                Oui, l'installation d'un thermostat connecté est généralement simple et rapide (1 à 2h d'intervention). 
                La plupart des modèles sont compatibles avec les systèmes existants. Ces thermostats intelligents vous permettent 
                d'économiser 15 à 20% sur votre facture de chauffage grâce à la programmation optimisée et au pilotage à distance. 
                Plombier2.0 vous conseille sur le meilleur modèle selon votre installation et assure une mise en service complète avec formation.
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
            {/* Service Plomberie */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img 
                  src="https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67d02b348d1c45c4ba1a9b05_plombier-climeo31-aucamville.png"
                  alt="Plomberie"
                  className="w-full h-[300px] object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.33 24l-2.83-2.829 9.339-9.175-9.339-9.167 2.83-2.829 12.17 11.996z"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-orange-500 mb-3">
                Plomberie
              </h3>
              <p className="text-gray-600 text-lg">
                Dépannage et maintenance rapide, efficace et installation sur mesure.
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

export default ChauffagePage;