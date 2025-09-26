'use client';

import { Phone, MessageCircle } from 'lucide-react';

export function MobileStickyCTA() {
  const handleCall = () => {
    window.location.href = 'tel:+919896923909';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919896923909?text=Hello%20Muskan%20Boutique%2C%20I%20would%20like%20to%20know%20more%20about%20your%20collection.', '_blank');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <div className="bg-white border-t border-gray-200 shadow-lg">
        <div className="grid grid-cols-2">
          <button
            onClick={handleCall}
            className="flex items-center justify-center py-4 text-primary hover:bg-primary/5 transition-colors duration-200"
          >
            <Phone className="w-5 h-5 mr-2" />
            <span className="font-medium">Call</span>
          </button>
          
          <button
            onClick={handleWhatsApp}
            className="flex items-center justify-center py-4 bg-green-600 text-white hover:bg-green-700 transition-colors duration-200"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            <span className="font-medium">WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}