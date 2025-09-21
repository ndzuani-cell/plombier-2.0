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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {mockData.services.map((service, index) => {
            const colors = ['text-orange-500', 'text-blue-900', 'text-yellow-600'];
            const arrowColors = ['bg-orange-500', 'bg-gray-400', 'bg-yellow-500'];
            
            return (
              <a key={index} href={service.link} className="block">
                <Card className="group border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden h-[450px] cursor-pointer">
                  <div className="h-[280px] overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6 h-[170px] flex flex-col justify-between">
                    <div>
                      <h3 className={`text-xl font-bold mb-3 ${colors[index]}`}>
                        {service.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <div className={`w-10 h-10 ${arrowColors[index]} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;