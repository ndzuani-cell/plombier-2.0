import React from 'react';
import { mockData } from '../data/mock';

const FeaturesSection = () => {
  // Couleurs de fond pour chaque carte
  const cardColors = [
    'bg-cyan-400', // Bleu clair pour Garantie décennale  
    'bg-yellow-400', // Jaune pour Devis sous 24h
    'bg-orange-400', // Orange pour SAV sous 24h
    'bg-red-500' // Rouge pour Tarifs accessibles
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
            Pourquoi choisir un artisan de proximité à Aucamville ?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {mockData.features.map((feature, index) => (
            <div key={index} className="text-center">
              {/* Icône avec fond coloré */}
              <div className={`w-24 h-24 ${cardColors[index]} rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg`}>
                <img 
                  src={feature.icon} 
                  alt={feature.title}
                  className="w-12 h-12 filter brightness-0"
                />
              </div>
              
              <h3 className="text-xl font-bold text-blue-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;