import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Car } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-royal-blue mb-4">
                A&L THRIFT <span className="text-white">CAR RENTAL</span>
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Your trusted partner for premium car rental, car wash, shuttle, and airport transfer services across Kenya.
              </p>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-royal-blue transition-colors duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-royal-blue transition-colors duration-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-royal-blue transition-colors duration-300">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-royal-blue transition-colors duration-300">Home</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-royal-blue transition-colors duration-300">Services</a></li>
              <li><a href="#fleet" className="text-gray-400 hover:text-royal-blue transition-colors duration-300">Our Fleet</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-royal-blue transition-colors duration-300">About Us</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-royal-blue transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Car Hiring</li>
              <li className="text-gray-400">Car Detailing</li>
              <li className="text-gray-400">Shuttle Services</li>
              <li className="text-gray-400">Airport Transfers</li>
              <li className="text-gray-400">Corporate Transport</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-royal-blue" />
                <span className="text-gray-400">+254717758636</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-royal-blue" />
                <span className="text-gray-400">Mungaamos99@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-royal-blue" />
                <span className="text-gray-400">Nairobi, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2025 A&L Thrift Car Rental. All rights reserved.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-royal-blue text-sm transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-royal-blue text-sm transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-royal-blue text-sm transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;