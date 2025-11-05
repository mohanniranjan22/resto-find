'use client';
import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import { Search, MapPin, Star, Clock, Utensils, Users, Shield } from 'lucide-react';

export default function Home() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />
      
      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Discover Amazing
              <span className="text-primary-500"> Restaurants</span>
              <br />
              Near You
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Find the perfect dining spot with real-time ratings, reviews, and directions. 
              Your next favorite meal is just around the corner.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-2 mb-8">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex-1 flex items-center space-x-3 p-3">
                  <Search className="text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search for restaurants, cuisines..."
                    className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-500"
                  />
                </div>
                <div className="flex items-center space-x-3 p-3 border-l border-gray-200 dark:border-gray-700">
                  <MapPin className="text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Location"
                    className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-500"
                  />
                </div>
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="btn-primary whitespace-nowrap"
                >
                  Find Restaurants
                </button>
              </div>
            </div>

            <button 
              onClick={() => setIsLoginModalOpen(true)}
              className="btn-primary text-lg px-8 py-3"
            >
              Get Started - It's Free
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose RestoFind?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Everything you need to find your perfect dining experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-primary-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Location Based
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Find restaurants near your current location or any specified area with precise distance calculations.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Star className="text-primary-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Verified Reviews
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Read genuine reviews and ratings from real customers to make informed dining decisions.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock className="text-primary-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Real-time Info
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Get up-to-date information on opening hours, wait times, and current special offers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                About RestoFind
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                RestoFind was born from a simple idea: making it easier for people to discover 
                amazing restaurants around them. We understand that finding the perfect place to 
                eat involves more than just good food - it's about the entire experience.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Our platform combines powerful technology with user-friendly design to bring you 
                comprehensive restaurant information, from ratings and reviews to directions and 
                current wait times.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <Users className="text-primary-500" size={24} />
                  <span className="text-gray-900 dark:text-white font-medium">1M+ Users</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Utensils className="text-primary-500" size={24} />
                  <span className="text-gray-900 dark:text-white font-medium">50K+ Restaurants</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="text-primary-500" size={24} />
                  <span className="text-gray-900 dark:text-white font-medium">100+ Cities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="text-primary-500" size={24} />
                  <span className="text-gray-900 dark:text-white font-medium">Verified Reviews</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
              <p className="text-lg mb-4">
                To connect food lovers with their perfect dining experiences through 
                innovative technology and reliable information.
              </p>
              <p className="text-lg">
                We believe that every meal should be memorable, and we're here to 
                help you make those memories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Discover Amazing Food?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of food enthusiasts who trust RestoFind for their dining adventures.
          </p>
          <button 
            onClick={() => setIsLoginModalOpen(true)}
            className="bg-white text-primary-500 hover:bg-gray-100 font-bold text-lg px-8 py-3 rounded-lg transition-colors duration-200"
          >
            Start Exploring Now
          </button>
        </div>
      </section>

      <Footer />
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>
  );
}