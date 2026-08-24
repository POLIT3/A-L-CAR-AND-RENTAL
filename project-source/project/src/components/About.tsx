import React from 'react';
import { Award, Users, Shield, Clock, MapPin, Heart, Car } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users size={32} />, number: '500+', label: 'Happy Customers' },
    { icon: <Car size={32} />, number: '50+', label: 'Vehicles in Fleet' },
    { icon: <Award size={32} />, number: '5+', label: 'Years Experience' },
    { icon: <MapPin size={32} />, number: '20+', label: 'Service Locations' }
  ];

  const values = [
    {
      icon: <Shield size={24} />,
      title: 'Safety First',
      description: 'All our vehicles undergo regular maintenance and safety checks to ensure your peace of mind.'
    },
    {
      icon: <Heart size={24} />,
      title: 'Customer Care',
      description: 'We prioritize exceptional customer service and build lasting relationships with our clients.'
    },
    {
      icon: <Clock size={24} />,
      title: 'Reliability',
      description: '24/7 support and punctual service delivery - we\'re here when you need us most.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">About A&L Thrift Car Rental</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Established with a vision to provide premium automotive solutions across Kenya, A&L Thrift Car Rental has been serving individuals, families, and businesses with exceptional transportation services.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Our commitment to excellence, safety, and customer satisfaction has made us a trusted name in the Kenyan automotive industry. From luxury SUVs to economical hatchbacks, we maintain a diverse fleet to meet every transportation need.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you need a reliable vehicle for business travel, family vacation, or airport transfers, our professional team ensures a seamless experience from booking to return.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-royal-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                Learn More
              </button>
              <button className="border-2 border-royal-blue text-royal-blue hover:bg-royal-blue hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
                Contact Us
              </button>
            </div>
          </div>

          <div className="relative">
            <img 
              src="logo.jpg"
              alt="Our Team"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-gradient-to-r from-royal-blue to-blue-700 p-8 rounded-xl shadow-lg text-white">
              <div className="text-3xl font-bold mb-2">5+ Years</div>
              <div className="text-blue-200">Serving Kenya</div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-royal-blue mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div>
          <h3 className="text-3xl font-bold text-slate-900 text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-royal-blue hover:text-white transition-all duration-300 group">
                <div className="text-royal-blue group-hover:text-white mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{value.title}</h4>
                <p className="text-gray-600 group-hover:text-blue-100 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;