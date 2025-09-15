import React from 'react';
import { Card, CardContent } from './ui/card';
import { ArrowRight } from 'lucide-react';
import { mockData } from '../data/mock';

const ServicesSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
            Plomberie, Chauffage & Climatisation
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nos prestations sont certifiées RGE et couvertes par une garantie décennale pour une tranquillité d'esprit totale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockData.services.map((service, index) => (
            <Card key={index} className="group border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {service.description}
                </p>
                <a 
                  href={service.link}
                  className="inline-flex items-center text-orange-500 hover:text-orange-600 font-medium transition-colors duration-200"
                >
                  En savoir plus
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;