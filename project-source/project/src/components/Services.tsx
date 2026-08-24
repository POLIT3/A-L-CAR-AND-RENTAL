import React from 'react';
import { Car, Droplets, Plane, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Car size={48} />,
      title: 'Car Hiring',
      description: 'Premium vehicle rentals for business, leisure, or special occasions. Choose from our diverse fleet of well-maintained vehicles.',
      features: ['Daily & Weekly Rates', 'Flexible Terms', 'Full Insurance Coverage', 'GPS Navigation']
    },
    {
      icon: <Droplets size={48} />,
      title: 'Car Detailing',
      description: 'Professional car detailing services to keep your vehicle spotless and well-maintained.',
      features: ['Interior Cleaning', 'Exterior Wash & Wax', 'Engine Bay Cleaning', 'Upholstery Care']
    },
    {
      icon: <Users size={48} />,
      title: 'Shuttle Services',
      description: 'Reliable shuttle services for corporate events, hotels, and group transportation needs across Kenya.',
      features: ['Group Transportation', 'Corporate Shuttles', 'Event Transportation', 'Scheduled Routes']
    },
    {
      icon: <Plane size={48} />,
      title: 'Airport Transfers',
      description: '24/7 airport transfer services ensuring you reach your destination safely and on time.',
      features: ['Flight Tracking', 'Meet & Greet', 'Luggage Assistance', 'Fixed Pricing']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive automotive solutions tailored to meet all your transportation and vehicle care needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 group hover:-translate-y-2"
            >
              <div className="text-royal-blue mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-royal-blue rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="mt-6 text-royal-blue font-semibold hover:text-blue-700 transition-colors duration-300 flex items-center group">
                Learn More 
                <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;