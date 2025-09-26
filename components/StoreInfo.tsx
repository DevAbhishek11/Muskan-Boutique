'use client';

import { MapPin, Clock, Phone, Navigation, Star, Users } from 'lucide-react';

export function StoreInfo() {
  const handleGetDirections = () => {
    window.open('https://maps.google.com/?q=Randhawa+Market+Shahbad+Haryana', '_blank');
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <MapPin className="w-4 h-4 mr-2" />
            Visit Our Store
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
            Experience Fashion <span className="text-gradient">In Person</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Located in the heart of Randhawa Market, we're easily accessible and waiting to serve you
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="bg-gradient-to-br from-primary/5 to-purple-50 rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold mb-8 flex items-center">
                <Star className="w-6 h-6 text-primary mr-3" />
                Store Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start group">
                  <div className="bg-primary/10 p-4 rounded-2xl mr-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-lg">Address</h4>
                    <p className="text-gray-600 leading-relaxed">Randhawa Market</p>
                    <p className="text-gray-600">Shahbad, Haryana</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-blue-50 p-4 rounded-2xl mr-4 group-hover:bg-blue-100 transition-colors duration-300">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-lg">Store Hours</h4>
                    <p className="text-gray-600">Monday - Saturday: 10:00 AM - 8:00 PM</p>
                    <p className="text-gray-600">Sunday: 11:00 AM - 6:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-green-50 p-4 rounded-2xl mr-4 group-hover:bg-green-100 transition-colors duration-300">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-lg">Contact</h4>
                    <p className="text-gray-600">+91-9896923909</p>
                    <p className="text-gray-600">WhatsApp available</p>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleGetDirections}
                className="w-full mt-8 bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Navigation className="w-5 h-5 mr-3" />
                Get Directions
              </button>
            </div>
          </div>
          
          <div className="animate-slide-up">
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-6 shadow-2xl">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-white">
                  <img
                    src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Muskan Boutique Store"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Info Cards */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl floating-action">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <MapPin className="w-5 h-5 text-primary mr-2" />
                    <span className="font-semibold">Find us on</span>
                  </div>
                  <p className="text-primary font-medium">Google Maps</p>
                </div>
              </div>

              <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl floating-action" style={{ animationDelay: '1s' }}>
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-green-600 mr-2" />
                  <div>
                    <p className="text-sm font-medium">Open Now</p>
                    <p className="text-xs text-gray-600">Until 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-primary/5 rounded-2xl p-6 text-center">
                <h4 className="font-semibold mb-2">Easy Parking</h4>
                <p className="text-gray-600 text-sm">
                  Convenient parking space available for customers
                </p>
              </div>
              <div className="bg-blue-50 rounded-2xl p-6 text-center">
                <h4 className="font-semibold mb-2">Public Transport</h4>
                <p className="text-gray-600 text-sm">
                  Well connected by local buses and auto-rickshaws
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}