import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Briefcase } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Briefcase className="text-primary" size={28} />
            <span className="text-2xl font-bold font-display text-gray-800">Kiko AI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-colors duration-300 ${
                isActive('/') ? 'text-primary' : 'text-gray-700 hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/features"
              className={`font-medium transition-colors duration-300 ${
                isActive('/features') ? 'text-primary' : 'text-gray-700 hover:text-primary'
              }`}
            >
              Features
            </Link>
            <Link
              to="/pricing"
              className={`font-medium transition-colors duration-300 ${
                isActive('/pricing') ? 'text-primary' : 'text-gray-700 hover:text-primary'
              }`}
            >
              Pricing
            </Link>
            <Link
              to="/create-job"
              className="px-5 py-2 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors duration-300"
            >
              Create Job Post
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pt-5 pb-3 space-y-3">
            <Link
              to="/"
              className={`block py-2 font-medium ${
                isActive('/') ? 'text-primary' : 'text-gray-700'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/features"
              className={`block py-2 font-medium ${
                isActive('/features') ? 'text-primary' : 'text-gray-700'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              to="/pricing"
              className={`block py-2 font-medium ${
                isActive('/pricing') ? 'text-primary' : 'text-gray-700'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              to="/create-job"
              className="block py-2 px-4 bg-primary text-white font-medium rounded-full hover:bg-primary-dark transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Create Job Post
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;