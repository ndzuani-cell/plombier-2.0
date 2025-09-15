import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Star, Play } from 'lucide-react';
import { mockData } from '../data/mock';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % mockData.testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + mockData.testimonials.length) % mockData.testimonials.length);
  };

  const currentTest = mockData.testimonials[currentTestimonial];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
            Retours de nos clients
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Notre engagement est simple : vous offrir un service de qualité avec des solutions adaptées à vos besoins et à votre budget.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video/Image */}
          <div className="relative">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
              <img 
                src={currentTest.image}
                alt="Témoignage client"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <Button className="bg-white bg-opacity-90 hover:bg-white text-blue-900 rounded-full p-4">
                  <Play className="w-8 h-8" />
                </Button>
              </div>
            </div>
            <p className="text-center text-sm text-gray-500 mt-4">Témoignage client</p>
          </div>

          {/* Testimonial Content */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg rounded-2xl">
              <CardContent className="p-8">
                {/* Stars */}
                <div className="flex space-x-1 mb-6">
                  {[...Array(currentTest.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                  "{currentTest.content}"
                </blockquote>
                
                {/* Author */}
                <div className="flex items-center space-x-4">
                  <img 
                    src={currentTest.image}
                    alt={currentTest.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-blue-900">{currentTest.name}</h4>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Controls */}
            <div className="flex justify-center items-center space-x-8">
              <Button
                variant="outline"
                size="sm"
                onClick={prevTestimonial}
                className="rounded-full p-3 hover:bg-orange-50 hover:border-orange-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              {/* Indicators */}
              <div className="flex space-x-4">
                {mockData.testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                      index === currentTestimonial ? 'bg-orange-500' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={nextTestimonial}
                className="rounded-full p-3 hover:bg-orange-50 hover:border-orange-300"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;