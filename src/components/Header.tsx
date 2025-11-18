import React, { useState, useEffect } from 'react';
import { Menu, X, Building2 } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button onClick={() => handleNavClick('home')} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-900 tracking-tight">UrbanPeak</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all relative group ${
                currentPage === 'home' ? 'text-amber-600 bg-amber-50' : ''
              }`}
            >
              Home
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-amber-600 transition-all duration-300 ${
                currentPage === 'home' ? 'w-3/4' : 'w-0 group-hover:w-3/4'
              }`}></span>
            </button>
            <button
              onClick={() => handleNavClick('properties')}
              className={`px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all relative group ${
                currentPage === 'properties' ? 'text-amber-600 bg-amber-50' : ''
              }`}
            >
              Properties
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-amber-600 transition-all duration-300 ${
                currentPage === 'properties' ? 'w-3/4' : 'w-0 group-hover:w-3/4'
              }`}></span>
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all relative group ${
                currentPage === 'about' ? 'text-amber-600 bg-amber-50' : ''
              }`}
            >
              About
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-amber-600 transition-all duration-300 ${
                currentPage === 'about' ? 'w-3/4' : 'w-0 group-hover:w-3/4'
              }`}></span>
            </button>
            <button
              onClick={() => handleNavClick('agents')}
              className={`px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all relative group ${
                currentPage === 'agents' ? 'text-amber-600 bg-amber-50' : ''
              }`}
            >
              Agents
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-amber-600 transition-all duration-300 ${
                currentPage === 'agents' ? 'w-3/4' : 'w-0 group-hover:w-3/4'
              }`}></span>
            </button>
            <button
              onClick={() => handleNavClick('blog')}
              className={`px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all relative group ${
                currentPage === 'blog' ? 'text-amber-600 bg-amber-50' : ''
              }`}
            >
              Blog
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-amber-600 transition-all duration-300 ${
                currentPage === 'blog' ? 'w-3/4' : 'w-0 group-hover:w-3/4'
              }`}></span>
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all relative group ${
                currentPage === 'contact' ? 'text-amber-600 bg-amber-50' : ''
              }`}
            >
              Contact
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-amber-600 transition-all duration-300 ${
                currentPage === 'contact' ? 'w-3/4' : 'w-0 group-hover:w-3/4'
              }`}></span>
            </button>
          </nav>

          {/* CTA Button */}
          <button className="hidden md:block bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 hover:shadow-lg transition-all transform hover:-translate-y-0.5">
            List Property
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col px-4 py-4 space-y-4">
            <button
              onClick={() => handleNavClick('home')}
              className="text-left text-gray-700 hover:text-amber-600 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('properties')}
              className="text-left text-gray-700 hover:text-amber-600 transition-colors"
            >
              Properties
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="text-left text-gray-700 hover:text-amber-600 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('agents')}
              className="text-left text-gray-700 hover:text-amber-600 transition-colors"
            >
              Agents
            </button>
            <button
              onClick={() => handleNavClick('blog')}
              className="text-left text-gray-700 hover:text-amber-600 transition-colors"
            >
              Blog
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-left text-gray-700 hover:text-amber-600 transition-colors"
            >
              Contact
            </button>
            <button className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors">
              List Property
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

