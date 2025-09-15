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

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {mockData.features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4">
              {/* Icône avec fond coloré */}
              <div className={`w-16 h-16 ${cardColors[index]} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                <img 
                  src={feature.icon} 
                  alt={feature.title}
                  className="w-8 h-8 filter brightness-0"
                />
              </div>
              
              {/* Contenu texte */}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-blue-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;