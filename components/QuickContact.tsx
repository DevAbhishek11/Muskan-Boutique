'use client';

import { Phone, MessageCircle, MapPin, Clock, ArrowRight } from 'lucide-react';

export function QuickContact() {
  const handleCall = () => {
    window.location.href = 'tel:+919896923909';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919896923909?text=Hello%20Muskan%20Boutique%2C%20I%20would%20like%20to%20know%20more%20about%20your%20collection.', '_blank');
  };

  const handleVisit = () => {
    window.open('https://maps.google.com/?q=Randhawa+Market+Shahbad+Haryana', '_blank');
  };

  return (
    <section className="section-padding bg-gradient-to-br from-primary via-primary to-primary/90 text-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Contact us today for your perfect outfit or visit our store for a personalized experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div
            className="group text-center p-8 rounded-3xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 animate-fade-in cursor-pointer border border-white/20"
            onClick={handleCall}
          >
            <div className="bg-white/20 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Phone className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Call Us Now</h3>
            <p className="opacity-90 mb-4 leading-relaxed">
              Speak directly with our team for immediate assistance and personalized recommendations
            </p>
            <div className="flex items-center justify-center text-lg font-semibold group-hover:text-yellow-300 transition-colors duration-300">
              +91-9896923909
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>

          <div
            className="group text-center p-8 rounded-3xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 animate-fade-in cursor-pointer border border-white/20"
            onClick={handleWhatsApp}
            style={{ animationDelay: '0.1s' }}
          >
            <div className="bg-white/20 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <MessageCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">WhatsApp Chat</h3>
            <p className="opacity-90 mb-4 leading-relaxed">
              Send us a message for quick responses, order updates, and design consultations
            </p>
            <div className="flex items-center justify-center text-lg font-semibold group-hover:text-green-300 transition-colors duration-300">
              Chat Now
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>

          <div
            className="group text-center p-8 rounded-3xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 animate-fade-in cursor-pointer border border-white/20"
            onClick={handleVisit}
            style={{ animationDelay: '0.2s' }}
          >
            <div className="bg-white/20 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Visit Our Store</h3>
            <p className="opacity-90 mb-4 leading-relaxed">
              Experience our collection in person at Randhawa Market with personalized fitting
            </p>
            <div className="flex items-center justify-center text-lg font-semibold group-hover:text-blue-300 transition-colors duration-300">
              Get Directions
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/20">
            <Clock className="w-6 h-6 mr-3" />
            <span className="font-medium text-lg">Open: Mon-Sat 10AM-8PM, Sun 11AM-6PM</span>
          </div>
        </div>
      </div>
    </section>
  );
}