import React from 'react';
import { Users, Fuel, Settings, Star } from 'lucide-react';

const Fleet = () => {
  const vehicles = [
    {
      name: 'Range Rover',
      category: 'Luxury SUV',
      image: '/IMG-20250729-WA0001.jpg',
      passengers: '5-7',
      fuel: 'Petrol',
      transmission: 'Automatic',
      price: 'KSh 15,000/day',
      features: ['Leather Seats', 'Climate Control', 'GPS Navigation', 'Premium Sound']
    },
    {
      name: 'Land Cruiser V8',
      category: 'Premium SUV',
      image: '/IMG-20250729-WA0005.jpg',
      passengers: '7-8',
      fuel: 'Petrol',
      transmission: 'Automatic',
      price: 'KSh 18,000/day',
      features: ['4WD', 'Spacious Interior', 'Off-road Capable', 'Safety Features']
    },
    {
      name: 'Toyota Prado',
      category: 'Mid-size SUV',
      image: '/IMG-20250729-WA0004.jpg',
      passengers: '5-7',
      fuel: 'Diesel',
      transmission: 'Automatic',
      price: 'KSh 12,000/day',
      features: ['Fuel Efficient', 'Comfortable Ride', 'Advanced Safety', 'Cargo Space']
    },
    {
      name: 'Toyota Alphard',
      category: 'Luxury Van',
      image: '/IMG-20250729-WA0004.jpg',
      passengers: '7-8',
      fuel: 'Hybrid',
      transmission: 'Automatic',
      price: 'KSh 20,000/day',
      features: ['Executive Seating', 'Premium Interior', 'Sliding Doors', 'Entertainment System']
    },
    {
      name: 'Toyota Noah',
      category: 'Family Van',
      image: '/IMG-20250729-WA0002.jpg',
      passengers: '7-8',
      fuel: 'Petrol',
      transmission: 'Automatic',
      price: 'KSh 8,000/day',
      features: ['Spacious', 'Family Friendly', 'Easy Access', 'Storage Space']
    },
    {
      name: 'Toyota Axio',
      category: 'Compact Sedan',
      image: '/AXIO.jpg',
      passengers: '4-5',
      fuel: 'Petrol',
      transmission: 'Automatic',
      price: 'KSh 5,000/day',
      features: ['Fuel Efficient', 'City Driving', 'Comfortable', 'Affordable']
    },
    {
      name: 'Mazda Demio',
      category: 'Compact Hatchback',
      image: '/IMG-20250729-WA0003.jpg',
      passengers: '4-5',
      fuel: 'Petrol',
      transmission: 'Manual/Auto',
      price: 'KSh 4,000/day',
      features: ['Economic', 'Easy Parking', 'Urban Mobility', 'Low Maintenance']
    }
  ];

  return (
    <section id="fleet" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Fleet</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully selected range of vehicles, each maintained to the highest standards for your comfort and safety
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-royal-blue text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {vehicle.category}
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 p-2 rounded-full">
                  <Star className="text-yellow-500" size={16} />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{vehicle.name}</h3>
                <div className="text-2xl font-bold text-royal-blue mb-4">{vehicle.price}</div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <Users className="mx-auto text-gray-400 mb-1" size={20} />
                    <div className="text-sm text-gray-600">{vehicle.passengers}</div>
                  </div>
                  <div className="text-center">
                    <Fuel className="mx-auto text-gray-400 mb-1" size={20} />
                    <div className="text-sm text-gray-600">{vehicle.fuel}</div>
                  </div>
                  <div className="text-center">
                    <Settings className="mx-auto text-gray-400 mb-1" size={20} />
                    <div className="text-sm text-gray-600">{vehicle.transmission}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-1">
                    {vehicle.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-royal-blue rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  className="w-full bg-royal-blue hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300"
                  onClick={() => window.open('https://wa.me/254717758636', '_blank')}
                >
                  Book via WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;