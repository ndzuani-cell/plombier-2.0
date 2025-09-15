import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mockData } from '../data/mock';

const ProcessSection = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % mockData.process.length);
  };

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + mockData.process.length) % mockData.process.length);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-orange-500 font-medium mb-4">
            Besoin d'aide ? Notre équipe est disponible 7j/7 pour vous accompagner !
          </p>
        </div>

        <div className="relative">
          {/* Main Process Display */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-8">
            <div className="order-2 lg:order-1">
              <img 
                src={mockData.process[currentStep].image} 
                alt={mockData.process[currentStep].title}
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                  {mockData.process[currentStep].number}
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-blue-900">
                  {mockData.process[currentStep].title}
                </h3>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                {mockData.process[currentStep].description}
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center space-x-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevStep}
              className="rounded-full p-3 hover:bg-orange-50 hover:border-orange-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Step Indicators */}
            <div className="flex space-x-4">
              {mockData.process.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentStep ? 'bg-orange-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextStep}
              className="rounded-full p-3 hover:bg-orange-50 hover:border-orange-300"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;