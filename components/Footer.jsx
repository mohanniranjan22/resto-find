import { Utensils, MapPin, Star, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Utensils className="h-6 w-6 text-primary-500" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                RestoFind
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 max-w-md">
              Discover the best restaurants around you with detailed ratings, reviews, 
              and directions. Your perfect dining experience is just a click away.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors">About</a></li>
              <li><a href="#features" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors">Features</a></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Features
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                <MapPin size={16} />
                <span>Location Based</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                <Star size={16} />
                <span>Ratings & Reviews</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                <Heart size={16} />
                <span>Favorites</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            &copy; 2024 RestoFind. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}