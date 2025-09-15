import React from 'react';
import { Button } from './ui/button';

const CTASection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          Démarrez dès aujourd'hui !
        </h2>
        <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
          Vous rêvez de moderniser votre chauffage ou de profiter d'un confort optimal grâce à la climatisation ? 
          Ne remettez plus vos projets à plus tard :
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-3 rounded-full font-medium text-lg transition-all duration-200 transform hover:scale-105">
            Tous nos services
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-medium text-lg transition-all duration-200 transform hover:scale-105">
            Chiffrer mon projet
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;