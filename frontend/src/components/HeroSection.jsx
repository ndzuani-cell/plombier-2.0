import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent } from './ui/card';
import { mockData } from '../data/mock';
import { useToast } from '../hooks/use-toast';

const HeroSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Demande envoyée !",
      description: "Nous vous recontacterons dans les 24h.",
    });
    setFormData({ name: '', email: '', phone: '', service: '' });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="relative min-h-[700px] bg-gray-50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Content */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-blue-900 leading-tight">
              {mockData.hero.title}
            </h1>
            
            <p className="text-lg text-gray-700 max-w-2xl leading-relaxed">
              {mockData.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-medium text-lg transition-all duration-200 transform hover:scale-105">
                {mockData.hero.ctaText}
              </Button>
            </div>

            <p className="text-blue-900 font-medium">
              {mockData.hero.approvalText}
            </p>
          </div>

          {/* Contact Form avec Image de fond */}
          <div className="lg:col-span-5 flex justify-end relative">
            {/* Image de fond derrière le formulaire */}
            <div 
              className="absolute -right-8 -top-8 -bottom-8 w-[120%] bg-cover bg-center bg-no-repeat z-0"
              style={{
                backgroundImage: `url(${mockData.hero.backgroundImage})`,
              }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-20"></div>
            </div>
            
            <Card className="w-full max-w-md bg-white shadow-xl rounded-2xl border-0 relative z-10">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom
                    </label>
                    <Input
                      type="text"
                      placeholder="ex : Jean Dujardin"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      placeholder="ex : jean@dujardin.fr"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tél
                    </label>
                    <Input
                      type="tel"
                      placeholder="ex : 06 00 00 00 00"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mon besoin concerne
                    </label>
                    <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                      <SelectTrigger className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <SelectValue placeholder="Plomberie" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="plomberie">Plomberie</SelectItem>
                        <SelectItem value="chauffage">Chauffage</SelectItem>
                        <SelectItem value="climatisation">Climatisation</SelectItem>
                        <SelectItem value="domotique">Domotique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-lg font-medium text-lg transition-all duration-200 transform hover:scale-105"
                  >
                    Être rappelé
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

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
    </section>
  );
};

export default HeroSection;