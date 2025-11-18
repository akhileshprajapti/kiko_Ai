import React from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-b from-[#F5F7FA] to-white pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight font-sans bg-gradient-to-r from-[#f88585] to-[#7d45ff] bg-clip-text text-transparent"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            AI-Powered Recruitment Made Simple
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 font-body">
            Create perfect job descriptions in minutes
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/create-job"
              className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Create Job Post
            </Link>
            <button
              className="flex items-center space-x-2 px-6 py-3 rounded-full bg-white text-gray-800 font-medium border border-gray-200 hover:bg-gray-50 transition-colors duration-300"
              onClick={() => {
                // Demo video logic here
                console.log('Watch demo clicked');
              }}
            >
              <Play size={16} className="text-primary" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Abstract background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-40">
        <div className="absolute top-[15%] left-[10%] w-64 h-64 bg-blue-300 rounded-full filter blur-[100px]"></div>
        <div className="absolute bottom-[20%] right-[15%] w-72 h-72 bg-indigo-300 rounded-full filter blur-[120px]"></div>
      </div>

      {/* Animated scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce hidden md:flex">
        <span className="text-sm text-gray-500 mb-2">Scroll to explore</span>
        <div className="w-5 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-1">
          <div className="w-1 h-2 bg-gray-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;