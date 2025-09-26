import Link from 'next/link';
import { Phone, MapPin, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react';

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Services', href: '/services' },
  { name: 'Deals', href: '/deals' },
];

const services = [
  'Custom Stitching',
  'Alterations',
  'Bridal Wear',
  'Punjabi Suits',
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="text-2xl font-bold font-playfair mb-4">
              Muskan Boutique
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted destination for traditional Punjabi suits, designer wear, 
              and expert tailoring services in Shahbad, Haryana.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service} className="text-gray-300">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Randhawa Market</p>
                  <p className="text-gray-300">Shahbad, Haryana</p>
                </div>
              </div>
              
              <a
                href="tel:+919896923909"
                className="flex items-center text-gray-300 hover:text-white transition-colors duration-200"
              >
                <Phone className="w-5 h-5 text-primary mr-3" />
                +91-9896923909
              </a>
              
              <a
                href="https://wa.me/919896923909?text=Hello%20Muskan%20Boutique"
                className="flex items-center text-gray-300 hover:text-white transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 text-green-500 mr-3" />
                WhatsApp
              </a>
              
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Mon-Sat: 10AM-8PM</p>
                  <p className="text-gray-300">Sun: 11AM-6PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Muskan Boutique. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <Link
                href="/privacy"
                className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}