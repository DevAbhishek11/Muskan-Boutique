import { Metadata } from 'next';
import Image from 'next/image';
import { Clock, Ruler, Scissors, Palette, CheckCircle, Star } from 'lucide-react';
import { BookingForm } from '@/components/BookingForm';

export const metadata: Metadata = {
  title: 'Services & Tailoring | Muskan Boutique — Custom Stitching & Alterations',
  description: 'Professional tailoring services, custom stitching, and alterations at Muskan Boutique. Perfect fitting guaranteed with quick turnaround times.',
};

const services = [
  {
    icon: Scissors,
    title: 'Custom Stitching',
    description: 'Bring your own design or fabric, we\'ll create the perfect outfit for you',
    features: ['Custom measurements', 'Design consultation', 'Fabric guidance', 'Multiple fittings'],
    startingPrice: '₹500',
    timeframe: '7-10 days'
  },
  {
    icon: Ruler,
    title: 'Alterations & Fitting',
    description: 'Professional alterations to ensure the perfect fit for your existing outfits',
    features: ['Size adjustments', 'Length modifications', 'Sleeve alterations', 'Waist adjustments'],
    startingPrice: '₹200',
    timeframe: '2-3 days'
  },
  {
    icon: Palette,
    title: 'Design Customization',
    description: 'Modify existing designs or create new ones based on your preferences',
    features: ['Color changes', 'Embellishment addition', 'Style modifications', 'Fabric replacement'],
    startingPrice: '₹800',
    timeframe: '5-7 days'
  },
  {
    icon: Star,
    title: 'Bridal Services',
    description: 'Complete bridal outfit creation with multiple trial sessions',
    features: ['Multiple trials', 'Detailed consultation', 'Accessory coordination', 'Rush orders available'],
    startingPrice: '₹2,500',
    timeframe: '14-21 days'
  }
];

const process = [
  {
    step: 1,
    title: 'Consultation',
    description: 'Discuss your requirements, design preferences, and take initial measurements'
  },
  {
    step: 2,
    title: 'Design & Quote',
    description: 'Finalize the design, fabric selection, and provide detailed pricing'
  },
  {
    step: 3,
    title: 'First Fitting',
    description: 'Initial stitching completed, first trial for adjustments'
  },
  {
    step: 4,
    title: 'Final Delivery',
    description: 'Final touches completed, quality check, and ready for pickup'
  }
];

const pricingGuide = [
  {
    category: 'Punjabi Suits',
    basic: '₹500 - ₹800',
    premium: '₹800 - ₹1,200',
    luxury: '₹1,200 - ₹2,000'
  },
  {
    category: 'Lehengas',
    basic: '₹1,200 - ₹2,000',
    premium: '₹2,000 - ₹3,500',
    luxury: '₹3,500 - ₹6,000'
  },
  {
    category: 'Kurtis',
    basic: '₹300 - ₹500',
    premium: '₹500 - ₹800',
    luxury: '₹800 - ₹1,200'
  },
  {
    category: 'Alterations',
    basic: '₹150 - ₹300',
    premium: '₹300 - ₹500',
    luxury: '₹500 - ₹800'
  }
];

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl lg:text-5xl font-bold font-playfair mb-6">
                Professional <span className="text-gradient">Tailoring Services</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                From custom stitching to perfect alterations, our expert tailors ensure every outfit 
                fits you perfectly. With over 15 years of experience, we deliver quality and precision 
                in every stitch.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">
                  Book Appointment
                </button>
                <button className="btn-secondary">
                  View Price Guide
                </button>
              </div>
            </div>
            
            <div className="relative animate-slide-up">
              <Image
                src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional Tailoring"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">15+</p>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">100%</p>
                  <p className="text-sm text-gray-600">Perfect Fit</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
              Our <span className="text-gradient">Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Complete tailoring solutions for all your traditional wear needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in border border-gray-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-primary/10 p-3 rounded-xl mr-4">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <Clock className="w-4 h-4 mr-1" />
                      {service.timeframe}
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Starting from</p>
                    <p className="text-2xl font-bold text-primary">{service.startingPrice}</p>
                  </div>
                  <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-200">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
              Our <span className="text-gradient">Process</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              How we ensure perfect results every time
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-primary/20 hidden lg:block"></div>
            
            {process.map((step, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-12 lg:mb-16 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } animate-fade-in`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`w-full lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                  <div className="bg-white p-6 lg:p-8 rounded-xl shadow-lg">
                    <div className="flex items-center mb-4">
                      <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4">
                        {step.step}
                      </div>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Guide */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
              Pricing <span className="text-gradient">Guide</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Transparent pricing for all our tailoring services
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Category</th>
                    <th className="px-6 py-4 text-center font-semibold">Basic</th>
                    <th className="px-6 py-4 text-center font-semibold">Premium</th>
                    <th className="px-6 py-4 text-center font-semibold">Luxury</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingGuide.map((item, index) => (
                    <tr key={index} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-primary/5 transition-colors duration-200`}>
                      <td className="px-6 py-4 font-medium">{item.category}</td>
                      <td className="px-6 py-4 text-center text-gray-600">{item.basic}</td>
                      <td className="px-6 py-4 text-center text-gray-600">{item.premium}</td>
                      <td className="px-6 py-4 text-center text-gray-600">{item.luxury}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600 mb-4">
                * Prices may vary based on fabric choice, complexity of design, and customization requirements
              </p>
              <button className="btn-primary">
                Get Detailed Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding bg-primary/5">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
                Book Your <span className="text-gradient">Appointment</span>
              </h2>
              <p className="text-lg text-gray-600">
                Schedule a consultation with our expert tailors
              </p>
            </div>
            
            <BookingForm />
          </div>
        </div>
      </section>
    </div>
  );
}