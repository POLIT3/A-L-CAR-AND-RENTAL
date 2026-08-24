import React from 'react';
import { ArrowRight, Star, Shield, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-navy-900 text-white min-h-screen flex items-center">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")'
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Premium Car Rental
                <span className="block text-royal-blue">Services in Kenya</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Experience luxury and reliability with A&L Thrift Car Rental. From airport transfers to long-term rentals, we provide exceptional service across Kenya.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="bg-royal-blue hover:bg-blue-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center group"
                onClick={() => window.open('https://wa.me/254717758636', '_blank')}
              >
                Book Your Ride
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                View Fleet
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Star className="text-royal-blue" size={24} />
                </div>
                <div className="text-2lg font-bold">5+ Years</div>
                <div className="text-gray-400">Experience</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Shield className="text-royal-blue" size={24} />
                </div>
                <div className="text-2lg font-bold">100%</div>
                <div className="text-gray-400">Insured</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Clock className="text-royal-blue" size={24} />
                </div>
                <div className="text-2lg font-bold">24/7</div>
                <div className="text-gray-400">Support</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                alt="Luxury Car"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-royal-blue p-6 rounded-xl shadow-lg">
                <div className="text-white text-center">
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-blue-200">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;