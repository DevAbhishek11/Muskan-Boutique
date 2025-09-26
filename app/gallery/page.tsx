'use client';

import { useState } from 'react';
import { Heart, Share2, ZoomIn } from 'lucide-react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'sarees', name: 'Sarees' },
    { id: 'suits', name: 'Suits' },
    { id: 'lehengas', name: 'Lehengas' },
    { id: 'kurtis', name: 'Kurtis' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'sarees',
      title: 'Elegant Silk Saree',
      price: '₹2,999',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 24
    },
    {
      id: 2,
      category: 'suits',
      title: 'Designer Anarkali Suit',
      price: '₹3,499',
      image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 18
    },
    {
      id: 3,
      category: 'lehengas',
      title: 'Bridal Lehenga',
      price: '₹8,999',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 42
    },
    {
      id: 4,
      category: 'kurtis',
      title: 'Cotton Kurti Set',
      price: '₹1,299',
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 15
    },
    {
      id: 5,
      category: 'sarees',
      title: 'Traditional Banarasi',
      price: '₹4,299',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 31
    },
    {
      id: 6,
      category: 'suits',
      title: 'Party Wear Suit',
      price: '₹2,799',
      image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 22
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-pink-600">Gallery</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our exquisite collection of traditional and contemporary outfits
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-pink-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-pink-50 hover:text-pink-600 shadow-md hover:shadow-lg'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-3">
                    <button className="p-3 bg-white rounded-full text-gray-700 hover:text-pink-600 transform hover:scale-110 transition-all duration-200">
                      <ZoomIn className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-white rounded-full text-gray-700 hover:text-pink-600 transform hover:scale-110 transition-all duration-200">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-white rounded-full text-gray-700 hover:text-pink-600 transform hover:scale-110 transition-all duration-200">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    New
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors duration-200">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-pink-600">
                    {item.price}
                  </span>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{item.likes}</span>
                  </div>
                </div>
                <button className="w-full mt-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:from-pink-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-white text-pink-600 border-2 border-pink-600 px-8 py-3 rounded-xl font-medium hover:bg-pink-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Load More Items
          </button>
        </div>
      </div>
    </div>
  );
}