import { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Clock, Award, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Muskan Boutique — Our Story & Values',
  description: 'Learn about Muskan Boutique\'s journey, our commitment to quality, and why customers choose us for traditional Punjabi suits and custom tailoring in Shahbad.',
};

const milestones = [
  {
    year: '2015',
    title: 'Founded Muskan Boutique',
    description: 'Started our journey in Randhawa Market with a vision for quality traditional wear'
  },
  {
    year: '2018',
    title: 'Expanded Services',
    description: 'Added custom tailoring and bridal wear to serve our growing clientele'
  },
  {
    year: '2020',
    title: '1000+ Happy Customers',
    description: 'Reached a milestone of over 1000 satisfied customers across Haryana'
  },
  {
    year: '2024',
    title: 'Digital Presence',
    description: 'Launched our online presence to serve customers better'
  }
];

const values = [
  {
    icon: Heart,
    title: 'Handcrafted with Love',
    description: 'Every piece is carefully selected and crafted with attention to detail'
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect your time and ensure timely completion of all orders'
  },
  {
    icon: Award,
    title: 'Quality Materials',
    description: 'Only the finest fabrics and materials make it to our collection'
  },
  {
    icon: Users,
    title: 'Family-Owned Business',
    description: 'Personal service with the warmth of a family-run boutique'
  }
];

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl lg:text-5xl font-bold font-playfair mb-6">
                Our <span className="text-gradient">Story</span>
              </h1>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Muskan Boutique, located in the heart of Randhawa Market, Shahbad, is a family-run boutique 
                offering traditional and contemporary women's wear. We specialize in Punjabi suits, designer 
                kurtis, bridal and occasion wear, plus expert tailoring to deliver perfect fits.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                What started as a passion for beautiful fabrics and traditional craftsmanship has grown into 
                a trusted name in the community. We believe every woman deserves to feel beautiful and 
                confident in what she wears.
              </p>
            </div>
            <div className="animate-slide-up">
              <div className="relative">
                <Image
                  src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Muskan Boutique Interior"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <p className="text-2xl font-bold text-primary">9+</p>
                  <p className="text-sm text-gray-600">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
              Why Choose <span className="text-gradient">Muskan Boutique</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our commitment to quality, personalized service, and attention to detail sets us apart
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
              Our <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to becoming a trusted name in traditional wear
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-primary/20"></div>
            
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                } animate-fade-in`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals committed to bringing you the best in traditional wear
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center animate-fade-in">
              <div className="relative inline-block mb-4">
                <Image
                  src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=300"
                  alt="Owner"
                  width={200}
                  height={200}
                  className="rounded-full mx-auto"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">Muskan</h3>
              <p className="text-primary font-medium mb-2">Founder & Designer</p>
              <p className="text-gray-600 text-sm">Passionate about traditional wear with modern touches</p>
            </div>
            
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="relative inline-block mb-4">
                <Image
                  src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300"
                  alt="Tailor"
                  width={200}
                  height={200}
                  className="rounded-full mx-auto"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">Master Ji</h3>
              <p className="text-primary font-medium mb-2">Head Tailor</p>
              <p className="text-gray-600 text-sm">15+ years of experience in custom fitting</p>
            </div>
            
            <div className="text-center animate-fade-in md:col-span-2 lg:col-span-1" style={{ animationDelay: '0.2s' }}>
              <div className="relative inline-block mb-4">
                <Image
                  src="https://images.pexels.com/photos/1181562/pexels-photo-1181562.jpeg?auto=compress&cs=tinysrgb&w=300"
                  alt="Assistant"
                  width={200}
                  height={200}
                  className="rounded-full mx-auto"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">Priya</h3>
              <p className="text-primary font-medium mb-2">Customer Service</p>
              <p className="text-gray-600 text-sm">Dedicated to ensuring customer satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}