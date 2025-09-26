import { Metadata } from 'next';
import { Phone, MapPin, Clock, Mail, MessageCircle } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | Muskan Boutique — Visit Our Store in Randhawa Market',
  description: 'Contact Muskan Boutique for queries, appointments, and custom orders. Located in Randhawa Market, Shahbad, Haryana. Call +91-9896923909',
};

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    details: ['+91-9896923909'],
    action: 'Call Now',
    actionUrl: 'tel:+919896923909'
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    details: ['+91-9896923909'],
    action: 'Chat Now',
    actionUrl: 'https://wa.me/919896923909?text=Hello%20Muskan%20Boutique%2C%20I%20would%20like%20to%20know%20more%20about%20your%20collection.'
  },
  {
    icon: MapPin,
    title: 'Address',
    details: ['Randhawa Market', 'Shahbad, Haryana'],
    action: 'Get Directions',
    actionUrl: 'https://maps.google.com/?q=Randhawa+Market+Shahbad+Haryana'
  },
  {
    icon: Clock,
    title: 'Store Hours',
    details: ['Mon - Sat: 10:00 AM - 8:00 PM', 'Sunday: 11:00 AM - 6:00 PM'],
    action: null,
    actionUrl: null
  }
];

export default function Contact() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container-custom text-center">
          <h1 className="text-4xl lg:text-5xl font-bold font-playfair mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Have questions about our collection or need a custom outfit? We're here to help! 
            Visit our store or contact us for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919896923909"
              className="btn-primary inline-flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </a>
            <a
              href="https://wa.me/919896923909?text=Hello%20Muskan%20Boutique%2C%20I%20would%20like%20to%20know%20more%20about%20your%20collection."
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 inline-flex items-center justify-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{info.title}</h3>
                <div className="text-gray-600 mb-4">
                  {info.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
                {info.action && info.actionUrl && (
                  <a
                    href={info.actionUrl}
                    className="inline-block bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-200"
                    target={info.actionUrl.startsWith('http') ? '_blank' : '_self'}
                    rel={info.actionUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {info.action}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
                Send Us a <span className="text-gradient">Message</span>
              </h2>
              <p className="text-lg text-gray-600">
                Fill out the form below and we'll get back to you as soon as possible
              </p>
            </div>
            
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
              Visit Our <span className="text-gradient">Store</span>
            </h2>
            <p className="text-lg text-gray-600">
              Located in the heart of Randhawa Market, Shahbad
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h3 className="text-2xl font-semibold mb-6">Find Us Here</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Muskan Boutique</p>
                    <p className="text-gray-600">Randhawa Market, Shahbad, Haryana</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Store Hours</p>
                    <p className="text-gray-600">Mon-Sat: 10:00 AM - 8:00 PM</p>
                    <p className="text-gray-600">Sunday: 11:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-primary/5 p-6 rounded-xl">
                <h4 className="font-semibold mb-2">Getting Here</h4>
                <p className="text-gray-600 text-sm">
                  We're easily accessible by public transport and have parking space available. 
                  Located in the main market area with clear signage.
                </p>
              </div>
            </div>
            
            <div className="animate-slide-up">
              <div className="bg-gray-200 rounded-2xl overflow-hidden shadow-lg aspect-[4/3] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.8758124569424!2d77.08906!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b85b8d3dfb5%3A0x5f2b2b2b2b2b2b2b!2sShahbad%2C%20Haryana!5e0!3m2!1sen!2sin!4v1629789123456!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Muskan Boutique Location"
                />
              </div>
              <div className="mt-4 text-center">
                <a
                  href="https://maps.google.com/?q=Randhawa+Market+Shahbad+Haryana"
                  className="btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-primary/5">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'What are your store hours?',
                answer: 'We are open Monday to Saturday from 10:00 AM to 8:00 PM, and Sunday from 11:00 AM to 6:00 PM.'
              },
              {
                question: 'Do you offer custom tailoring?',
                answer: 'Yes! We specialize in custom tailoring and alterations. You can bring your own fabric or choose from our collection.'
              },
              {
                question: 'How long does custom stitching take?',
                answer: 'Custom stitching typically takes 7-14 days depending on the complexity of the design. Rush orders can be accommodated with additional charges.'
              },
              {
                question: 'Do you accept online orders?',
                answer: 'Currently, we handle orders through WhatsApp and phone calls. You can browse our gallery online and contact us for ordering.'
              },
              {
                question: 'What is your exchange/return policy?',
                answer: 'We offer alterations for custom-made outfits to ensure perfect fit. Ready-made items can be exchanged within 3 days with tags intact.'
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}