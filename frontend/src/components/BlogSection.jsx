import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { mockData } from '../data/mock';

const BlogSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
            Dernières nouveautés
          </h2>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 py-2">
            Tous nos conseils
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {mockData.blogArticles.map((article, index) => (
            <Card key={index} className="group border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="text-sm font-medium text-orange-500 mb-3">
                  {article.category}
                </div>
                <h3 className="text-lg font-bold text-blue-900 leading-tight mb-4 line-clamp-3">
                  {article.title}
                </h3>
                <a 
                  href={article.link}
                  className="text-blue-900 hover:text-orange-500 font-medium transition-colors duration-200"
                >
                  Lire l'article →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;