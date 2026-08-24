import React, { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white sticky top-0 z-50 shadow-lg">
      {/* Top bar */}
      <div className="bg-navy-900 py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={16} />
              <span>+254717758636</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={16} />
              <span>Mungaamos99@gmail.com</span>
            </div>
          </div>
          <div className="hidden md:block text-blue-200">
            24/7 Service Available
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-royal-blue">
              A&L THRIFT <span className="text-white">CAR RENTAL</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-royal-blue transition-colors duration-300">Home</a>
            <a href="#services" className="hover:text-royal-blue transition-colors duration-300">Services</a>
            <a href="#fleet" className="hover:text-royal-blue transition-colors duration-300">Our Fleet</a>
            <a href="#about" className="hover:text-royal-blue transition-colors duration-300">About Us</a>
            <a href="#contact" className="hover:text-royal-blue transition-colors duration-300">Contact</a>
            <button 
              className="bg-royal-blue hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition-colors duration-300"
              onClick={() => window.open('https://wa.me/254717758636', '_blank')}
            >
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-royal-blue transition-colors duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="hover:text-royal-blue transition-colors duration-300">Home</a>
              <a href="#services" className="hover:text-royal-blue transition-colors duration-300">Services</a>
              <a href="#fleet" className="hover:text-royal-blue transition-colors duration-300">Our Fleet</a>
              <a href="#about" className="hover:text-royal-blue transition-colors duration-300">About Us</a>
              <a href="#contact" className="hover:text-royal-blue transition-colors duration-300">Contact</a>
              <button 
                className="bg-royal-blue hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition-colors duration-300 w-fit"
                onClick={() => window.open('https://wa.me/254717758636', '_blank')}
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;