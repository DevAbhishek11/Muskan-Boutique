'use client';

import { Phone, MessageCircle, MapPin, Sparkles } from 'lucide-react';

export function Hero() {
  const handleCall = () => {
    window.location.href = 'tel:+919896923909';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919896923909?text=I%27m%20interested%20in%20your%20collection', '_blank');
  };

  const handleVisit = () => {
    window.open('https://maps.google.com/?q=Randhawa+Market+Shahbad+Haryana', '_blank');
  };

  return (
    <section className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Premium Traditional Wear
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-playfair mb-6 leading-tight">
              <span className="text-gradient">Muskan Boutique</span>
              <br />
              <span className="text-gray-800">Classic Punjabi Suits & Tailoring</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
              Beautiful hand-picked fabrics, expert stitching, and on-trend designs 
              in Randhawa Market, Shahbad. Your trusted destination for traditional elegance.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={handleCall}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Phone className="w-6 h-6 mr-3" />
                Call Now
              </button>
              
              <button
                onClick={handleWhatsApp}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <MessageCircle className="w-6 h-6 mr-3" />
                WhatsApp
              </button>
              
              <button
                onClick={handleVisit}
                className="bg-white border-2 border-gray-200 hover:border-primary text-gray-700 hover:text-primary px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center hover:shadow-lg"
              >
                <MapPin className="w-6 h-6 mr-3" />
                Visit Store
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { number: '9+', label: 'Years Experience' },
                { number: '1000+', label: 'Happy Customers' },
                { number: '100%', label: 'Quality Assured' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-white rounded-xl shadow-sm animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-up">
            <div className="relative bg-gradient-to-br from-primary/10 to-purple-100 rounded-3xl p-8 shadow-2xl">
              <div className="aspect-[4/5] bg-white rounded-2xl shadow-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Traditional Indian Fashion"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg floating-action">
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">₹500+</div>
                  <div className="text-xs text-gray-600">Starting Price</div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg floating-action" style={{ animationDelay: '1s' }}>
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">24hrs</div>
                  <div className="text-xs text-gray-600">Quick Service</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}