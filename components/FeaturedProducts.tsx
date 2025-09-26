'use client';

import { ArrowRight, Star, Heart } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const featuredProducts = [
  {
    id: 1,
    title: 'Designer Punjabi Suits',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Elegant traditional suits with modern touch',
    priceRange: '₹1,200 - ₹3,500',
    rating: 4.8,
    category: 'Traditional'
  },
  {
    id: 2,
    title: 'Bridal Collection',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Stunning bridal wear for your special day',
    priceRange: '₹8,500 - ₹25,000',
    rating: 4.9,
    category: 'Bridal'
  },
  {
    id: 3,
    title: 'Party Wear Lehengas',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Perfect for celebrations and festivals',
    priceRange: '₹3,200 - ₹8,500',
    rating: 4.7,
    category: 'Party Wear'
  },
  {
    id: 4,
    title: 'Casual Kurtis',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Comfortable daily wear collection',
    priceRange: '₹450 - ₹1,200',
    rating: 4.6,
    category: 'Casual'
  }
];

export function FeaturedProducts() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4 mr-2" />
            Featured Collections
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
            Our <span className="text-gradient">Signature Collections</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of traditional and contemporary designs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in border border-gray-100"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredCard(product.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary">
                  {product.category}
                </div>
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-full flex items-center">
                  <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                  <span className="text-xs font-medium">{product.rating}</span>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-black/20 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredCard === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <button className="bg-white text-primary px-6 py-2 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Details
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-200">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{product.priceRange}</span>
                  <div className="flex items-center text-gray-400 group-hover:text-primary transition-colors duration-200">
                    <Heart className="w-4 h-4 mr-2" />
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/gallery"
            className="inline-flex items-center bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View Full Gallery
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}