import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { Check, Clock, MapPin, Phone, Mail } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { useToast } from '../hooks/use-toast';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    urgency: '',
    city: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Demande envoyée !",
      description: "Nous vous recontacterons dans les plus brefs délais.",
    });
    setFormData({ name: '', email: '', phone: '', service: '', urgency: '', city: '', message: '' });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Services disponibles
  const services = [
    'Plomberie - Dépannage d\'urgence',
    'Plomberie - Installation sanitaires',
    'Plomberie - Réparation chauffe-eau',
    'Chauffage - Dépannage chaudière',
    'Chauffage - Installation pompe à chaleur',
    'Chauffage - Entretien annuel',
    'Climatisation - Installation clim réversible',
    'Climatisation - Dépannage urgence',
    'Climatisation - Entretien maintenance',
    'Devis gratuit - Étude personnalisée'
  ];

  // Niveau d'urgence
  const urgencyLevels = [
    'Urgence immédiate (dans les 2h)',
    'Urgent (dans la journée)',
    'Sous 48h',
    'Dans la semaine',
    'Devis seulement'
  ];

  // Zone d'intervention - 30+ villes autour de Toulouse
  const villes = [
    'Toulouse', 'Blagnac', 'Colomiers', 'Tournefeuille', 'Muret',
    'Balma', 'L\'Union', 'Castelginest', 'Fenouillet', 'Aucamville',
    'Cugnaux', 'Plaisance-du-Touch', 'Ramonville-Saint-Agne', 'Castanet-Tolosan', 'Portet-sur-Garonne',
    'Villeneuve-Tolosane', 'Pins-Justaret', 'Pinsaguel', 'Cornebarrieu', 'Seilh',
    'Gagnac-sur-Garonne', 'Saint-Jory', 'Bruguières', 'Launaguet', 'Fonbeauzard',
    'Gratentour', 'Saint-Alban', 'Castelginest', 'Montrabé', 'Saint-Jean',
    'Flourens', 'Pin-Balma', 'Quint-Fonsegrives', 'Drémil-Lafage', 'Montpitol',
    'Rouffiac-Tolosan', 'Pechbonnieu', 'Lapeyrouse-Fossat', 'Saint-Pierre'
  ];

  // Horaires d'ouverture
  const horaires = [
    { jour: 'Lundi - Vendredi', heures: '8h00 - 19h00' },
    { jour: 'Samedi', heures: '9h00 - 17h00' },
    { jour: 'Dimanche', heures: 'Urgences uniquement' }
  ];

  // Éléments de réassurance
  const reassurances = [
    {
      icon: <Check className="w-5 h-5 text-green-600" />,
      title: 'Devis gratuit sous 24h',
      description: 'Estimation précise et sans engagement'
    },
    {
      icon: <Check className="w-5 h-5 text-green-600" />,
      title: 'Intervention rapide',
      description: 'Dépannage d\'urgence 7j/7'
    },
    {
      icon: <Check className="w-5 h-5 text-green-600" />,
      title: 'Artisan certifié RGE',
      description: 'Éligible aux aides de l\'État'
    },
    {
      icon: <Check className="w-5 h-5 text-green-600" />,
      title: 'Garantie décennale',
      description: 'Travaux garantis 10 ans'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Section Hero */}
      <section className="relative h-[300px] bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Contactez Plombier2.0
            </h1>
            <p className="text-lg lg:text-xl">
              Votre artisan plombier chauffagiste à Toulouse et alentours
            </p>
          </div>
        </div>
      </section>

      {/* Section Informations Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Coordonnées */}
            <Card className="border-2 border-blue-100 rounded-2xl">
              <CardContent className="p-8 text-center">
                <Phone className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-blue-900 mb-4">Téléphone</h3>
                <a href="tel:0780411053" className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition-colors">
                  07 80 41 10 53
                </a>
                <p className="text-gray-600 mt-2">Disponible 7j/7 pour les urgences</p>
              </CardContent>
            </Card>

            {/* Horaires */}
            <Card className="border-2 border-blue-100 rounded-2xl">
              <CardContent className="p-8 text-center">
                <Clock className="w-12 h-12 text-blue-900 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-blue-900 mb-4">Horaires</h3>
                <div className="space-y-2">
                  {horaires.map((horaire, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{horaire.jour}</span>
                      <span className="text-blue-900 font-bold">{horaire.heures}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Zone d'intervention */}
            <Card className="border-2 border-blue-100 rounded-2xl">
              <CardContent className="p-8 text-center">
                <MapPin className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-blue-900 mb-4">Zone d'intervention</h3>
                <p className="text-gray-600">
                  Toulouse et plus de 30 communes environnantes
                </p>
                <Button className="bg-blue-900 hover:bg-blue-800 text-white mt-4 rounded-full">
                  Voir toutes les villes
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section Formulaire et Zones d'intervention */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Formulaire de contact */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8">
                Demande de devis gratuit
              </h2>
              
              <Card className="border-0 shadow-xl rounded-2xl">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom complet *
                        </label>
                        <Input
                          type="text"
                          placeholder="Jean Dupont"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Téléphone *
                        </label>
                        <Input
                          type="tel"
                          placeholder="06 00 00 00 00"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <Input
                        type="email"
                        placeholder="jean.dupont@email.fr"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Type de service *
                        </label>
                        <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                          <SelectTrigger className="border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <SelectValue placeholder="Choisir un service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service, index) => (
                              <SelectItem key={index} value={service}>{service}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Urgence *
                        </label>
                        <Select value={formData.urgency} onValueChange={(value) => handleInputChange('urgency', value)}>
                          <SelectTrigger className="border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            <SelectValue placeholder="Niveau d'urgence" />
                          </SelectTrigger>
                          <SelectContent>
                            {urgencyLevels.map((level, index) => (
                              <SelectItem key={index} value={level}>{level}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Votre ville *
                      </label>
                      <Select value={formData.city} onValueChange={(value) => handleInputChange('city', value)}>
                        <SelectTrigger className="border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                          <SelectValue placeholder="Sélectionner votre ville" />
                        </SelectTrigger>
                        <SelectContent>
                          {villes.map((ville, index) => (
                            <SelectItem key={index} value={ville}>{ville}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description de votre demande
                      </label>
                      <Textarea
                        placeholder="Décrivez votre problème ou votre projet en détail..."
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        className="border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 min-h-[120px]"
                        rows={5}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg font-medium text-lg transition-all duration-200 transform hover:scale-105"
                    >
                      Envoyer ma demande
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Zone d'intervention détaillée */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8">
                Nos zones d'intervention
              </h2>
              
              <Card className="border-0 shadow-xl rounded-2xl mb-8">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">
                    Toulouse et sa région
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Plombier2.0 intervient dans plus de 30 communes autour de Toulouse pour tous vos besoins en plomberie, chauffage et climatisation.
                  </p>
                  
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    {villes.map((ville, index) => (
                      <div key={index} className="flex items-center space-x-2 py-1">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-700">{ville}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Éléments de réassurance */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-blue-900 mb-4">
                  Pourquoi nous choisir ?
                </h3>
                {reassurances.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm">
                    <div className="bg-green-100 rounded-full p-2">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Floating Contact Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a href="tel:0780411053" className="block">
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

export default ContactPage;