import { Heart, Clock, Award, Users, Scissors, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Handcrafted with Love',
    description: 'Every piece is carefully selected and crafted with attention to detail and traditional techniques.',
    color: 'bg-red-50 text-red-600'
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect your time and ensure timely completion of all orders with quality guaranteed.',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: Award,
    title: 'Quality Materials',
    description: 'Only the finest fabrics and materials make it to our collection, ensuring durability and comfort.',
    color: 'bg-yellow-50 text-yellow-600'
  },
  {
    icon: Users,
    title: 'Family-Owned Business',
    description: 'Personal service with the warmth of a family-run boutique, treating every customer like family.',
    color: 'bg-green-50 text-green-600'
  },
  {
    icon: Scissors,
    title: 'Expert Tailoring',
    description: '15+ years of experience in custom fitting and alterations for the perfect silhouette.',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    icon: Sparkles,
    title: 'Latest Trends',
    description: 'Stay updated with the latest fashion trends while maintaining traditional elegance.',
    color: 'bg-pink-50 text-pink-600'
  }
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Award className="w-4 h-4 mr-2" />
            Why Choose Us
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair mb-4">
            What Makes <span className="text-gradient">Muskan Boutique</span> Special
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our commitment to quality, personalized service, and attention to detail sets us apart
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in border border-gray-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors duration-200">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Enhanced Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-8 lg:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold font-playfair mb-2">
              Trusted by Thousands
            </h3>
            <p className="text-primary-foreground/80">
              Numbers that speak for our quality and service
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '9+', label: 'Years Experience', icon: Clock },
              { number: '1000+', label: 'Happy Customers', icon: Users },
              { number: '50+', label: 'Designs Available', icon: Sparkles },
              { number: '100%', label: 'Satisfaction Rate', icon: Heart }
            ].map((stat, index) => (
              <div
                key={index}
                className="animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors duration-300">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-primary-foreground/80 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}