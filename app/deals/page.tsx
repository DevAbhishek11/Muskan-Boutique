'use client';

import { Sparkles, Tag, Clock, Gift } from 'lucide-react';

export default function DealsPage() {
  const deals = [
    {
      id: 1,
      title: "Summer Collection Sale",
      discount: "50% OFF",
      description: "Get amazing discounts on our latest summer collection",
      validUntil: "July 31, 2024",
      category: "Seasonal"
    },
    {
      id: 2,
      title: "Buy 2 Get 1 Free",
      discount: "33% OFF",
      description: "Mix and match any items from our premium collection",
      validUntil: "August 15, 2024",
      category: "Special Offer"
    },
    {
      id: 3,
      title: "First Time Customer",
      discount: "25% OFF",
      description: "Welcome offer for new customers on first purchase",
      validUntil: "Ongoing",
      category: "Welcome Offer"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-pink-600 mr-2" />
            <h1 className="text-4xl font-bold text-gray-800">Special Deals</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing offers and exclusive deals on our premium collection
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-medium">
                    {deal.category}
                  </span>
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full font-bold text-lg">
                    {deal.discount}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-pink-600 transition-colors">
                  {deal.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {deal.description}
                </p>
                
                <div className="flex items-center text-gray-500 mb-6">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm">Valid until: {deal.validUntil}</span>
                </div>
                
                <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
                  Claim Deal
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Gift className="w-8 h-8 text-pink-600 mr-2" />
            <h2 className="text-3xl font-bold text-gray-800">Don't Miss Out!</h2>
          </div>
          <p className="text-gray-600 mb-6 text-lg">
            Subscribe to our newsletter to get notified about exclusive deals and new arrivals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
            <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-200 shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}