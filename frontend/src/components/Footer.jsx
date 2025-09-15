import React from 'react';
import { Button } from './ui/button';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">🔥</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl font-bold text-white">Climeo</span>
                <span className="text-2xl font-bold text-orange-500">31</span>
              </div>
            </div>
            <p className="text-blue-200 leading-relaxed">
              Votre expert en plomberie et chauffage à Aucamville, Launaguet, Castelginest et Toulouse. 
              Dépannage rapide, installation et entretien.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Nos Services</h3>
            <ul className="space-y-2">
              <li><a href="/plomberie" className="text-blue-200 hover:text-white transition-colors">Plomberie</a></li>
              <li><a href="/chauffage" className="text-blue-200 hover:text-white transition-colors">Chauffage</a></li>
              <li><a href="/climatisation" className="text-blue-200 hover:text-white transition-colors">Climatisation</a></li>
              <li><a href="/domotique" className="text-blue-200 hover:text-white transition-colors">Domotique</a></li>
              <li><a href="/depannage" className="text-blue-200 hover:text-white transition-colors">Dépannage d'urgence</a></li>
            </ul>
          </div>

          {/* Zones d'intervention */}
          <div>
            <h3 className="font-bold text-lg mb-4">Zones d'intervention</h3>
            <ul className="space-y-2">
              <li><a href="/aucamville" className="text-blue-200 hover:text-white transition-colors">Aucamville</a></li>
              <li><a href="/launaguet" className="text-blue-200 hover:text-white transition-colors">Launaguet</a></li>
              <li><a href="/castelginest" className="text-blue-200 hover:text-white transition-colors">Castelginest</a></li>
              <li><a href="/fenouillet" className="text-blue-200 hover:text-white transition-colors">Fenouillet</a></li>
              <li><a href="/toulouse" className="text-blue-200 hover:text-white transition-colors">Toulouse</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-500" />
                <span className="text-blue-200">06 00 00 00 00</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-500" />
                <span className="text-blue-200">contact@climeo31.fr</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-1" />
                <span className="text-blue-200">
                  Aucamville<br />
                  31140 Haute-Garonne
                </span>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="font-medium mb-3">Suivez-nous</h4>
              <div className="flex space-x-3">
                <Button variant="outline" size="sm" className="border-blue-700 text-blue-200 hover:bg-blue-800 hover:text-white p-2">
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="border-blue-700 text-blue-200 hover:bg-blue-800 hover:text-white p-2">
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="border-blue-700 text-blue-200 hover:bg-blue-800 hover:text-white p-2">
                  <Linkedin className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-blue-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-blue-200 text-sm mb-4 md:mb-0">
              © 2024 Climeo31. Tous droits réservés. | RGE Qualibat | Garantie décennale
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="/mentions-legales" className="text-blue-200 hover:text-white transition-colors">
                Mentions légales
              </a>
              <a href="/politique-confidentialite" className="text-blue-200 hover:text-white transition-colors">
                Politique de confidentialité
              </a>
              <a href="/cgv" className="text-blue-200 hover:text-white transition-colors">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;