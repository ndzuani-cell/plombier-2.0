import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Check } from 'lucide-react';
import { mockData } from '../data/mock';

const ClientTypesSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
            Nous travaillons avec
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nous travaillons avec tous les corps de personnes en leur proposant des prestations sur mesure en plomberie, 
            chauffage et climatisation, adaptées à leurs attentes et à leur budget.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Client Types */}
          <div className="space-y-6">
            {mockData.clientTypes.map((type, index) => (
              <Card key={index} className="border-0 shadow-md rounded-xl hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-3">
                    {type.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {type.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Image and Assets */}
          <div className="space-y-8">
            <div className="relative">
              <img 
                src="https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030caf_apply-image.avif"
                alt="Nos atouts majeurs"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
            
            <Card className="border-0 shadow-lg rounded-2xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">
                  Nos atouts majeurs
                </h3>
                <div className="space-y-4">
                  {mockData.assets.map((asset, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="bg-green-100 rounded-full p-1">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-gray-700 font-medium">{asset}</span>
                    </div>
                  ))}
                </div>
                <Button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 py-2">
                  En savoir plus
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientTypesSection;