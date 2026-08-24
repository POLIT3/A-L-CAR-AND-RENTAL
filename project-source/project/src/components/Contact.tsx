import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to book your next ride? Contact us today for personalized service and competitive rates
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-royal-blue p-3 rounded-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-gray-300">+254717758636</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-royal-blue p-3 rounded-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-gray-300">Mungaamos99@gmail.com</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-royal-blue p-3 rounded-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-gray-300">Nairobi, Kenya</div>
                    <div className="text-gray-300">Serving all major cities</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-royal-blue p-3 rounded-lg">
                    <Clock size={24} />
                  </div>
                  <div>
                    <div className="font-semibold">Hours</div>
                    <div className="text-gray-300">24/7 Service Available</div>
                    <div className="text-gray-300">Emergency Support</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-xl font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="bg-royal-blue hover:bg-blue-700 p-3 rounded-lg transition-colors duration-300">
                  <Facebook size={24} />
                </a>
                <a href="#" className="bg-royal-blue hover:bg-blue-700 p-3 rounded-lg transition-colors duration-300">
                  <Twitter size={24} />
                </a>
                <a href="#" className="bg-royal-blue hover:bg-blue-700 p-3 rounded-lg transition-colors duration-300">
                  <Instagram size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-gray-300 border-opacity-30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-royal-blue"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-gray-300 border-opacity-30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-royal-blue"
                    placeholder="+254 700 000 000"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-gray-300 border-opacity-30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-royal-blue"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Service Needed</label>
                <select className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-gray-300 border-opacity-30 text-white focus:outline-none focus:ring-2 focus:ring-royal-blue">
                  <option value="">Select a service</option>
                  <option value="car-rental">Car Rental</option>
                  <option value="car-wash">Car Wash</option>
                  <option value="shuttle">Shuttle Service</option>
                  <option value="airport">Airport Transfer</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-gray-300 border-opacity-30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-royal-blue"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-royal-blue hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  window.open('https://wa.me/254717758636', '_blank');
                }}
              >
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;