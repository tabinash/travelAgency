"use client";
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 40 40" fill="white">
                    <path d="M8 20 L15 10 L15 15 L20 15 L20 5 L25 5 L25 15 L30 15 L30 10 L37 20 L30 20 L30 35 L10 35 L10 20 Z" />
                  </svg>
                </div>
                <svg className="absolute -top-1 -right-1 w-7 h-7 text-white" viewBox="0 0 40 40" fill="currentColor">
                  <path d="M20 5 C15 8, 10 12, 8 18 C10 15, 15 10, 20 8 C25 10, 30 15, 32 18 C30 12, 25 8, 20 5 Z" />
                  <ellipse cx="18" cy="15" rx="2" ry="3" transform="rotate(-20 18 15)" />
                </svg>
              </div>
              <span
                className="text-2xl font-normal text-white"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                Nepal Trails
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <a
                href="#home"
                className="text-amber-400 hover:text-amber-300 transition-colors text-sm font-semibold"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Home
              </a>
              <a
                href="#about"
                className="text-white hover:text-amber-400 transition-colors text-sm font-medium"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                About
              </a>

              {/* Destinations Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('destinations')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="flex items-center gap-1 text-white hover:text-amber-400 transition-colors text-sm font-medium"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Destinations
                  <ChevronDown className="w-4 h-4" />
                </button>
                {activeDropdown === 'destinations' && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-black/95 backdrop-blur-md rounded-2xl shadow-xl py-3 border border-white/10">
                    <a
                      href="#kathmandu"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Kathmandu Valley
                    </a>
                    <a
                      href="#pokhara"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Pokhara
                    </a>
                    <a
                      href="#chitwan"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Chitwan National Park
                    </a>
                    <a
                      href="#lumbini"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Lumbini
                    </a>
                    <a
                      href="#bhaktapur"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Bhaktapur
                    </a>
                  </div>
                )}
              </div>

              {/* Experiences Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('experiences')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="flex items-center gap-1 text-white hover:text-amber-400 transition-colors text-sm font-medium"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Experiences
                  <ChevronDown className="w-4 h-4" />
                </button>
                {activeDropdown === 'experiences' && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-black/95 backdrop-blur-md rounded-2xl shadow-xl py-3 border border-white/10">
                    <a
                      href="#trekking"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Himalayan Treks
                    </a>
                    <a
                      href="#cultural"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Cultural Tours
                    </a>
                    <a
                      href="#wildlife"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Wildlife Safari
                    </a>
                    <a
                      href="#food"
                      className="block px-5 py-2.5 text-white hover:text-amber-400 hover:bg-white/5 transition-colors text-sm"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Food & Culture
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#gallery"
                className="text-white hover:text-amber-400 transition-colors text-sm font-medium"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Gallery
              </a>
              <a
                href="#testimonials"
                className="text-white hover:text-amber-400 transition-colors text-sm font-medium"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Reviews
              </a>
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:block">
              <a
                href="#contact"
                className="bg-amber-400 hover:bg-amber-500 text-black font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-amber-400/50"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Plan Your Trip
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/10 py-6">
              <div className="flex flex-col space-y-4">
                <a
                  href="#home"
                  className="text-amber-400 hover:text-amber-300 transition-colors text-sm font-semibold px-4 py-2"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="text-white hover:text-amber-400 transition-colors text-sm font-medium px-4 py-2"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </a>

                {/* Mobile Destinations */}
                <div className="px-4">
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === 'destinations' ? null : 'destinations'
                      )
                    }
                    className="flex items-center justify-between w-full text-white hover:text-amber-400 transition-colors text-sm font-medium py-2"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Destinations
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        activeDropdown === 'destinations' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {activeDropdown === 'destinations' && (
                    <div className="ml-4 mt-2 space-y-2">
                      <a
                        href="#kathmandu"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Kathmandu Valley
                      </a>
                      <a
                        href="#pokhara"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Pokhara
                      </a>
                      <a
                        href="#chitwan"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Chitwan National Park
                      </a>
                      <a
                        href="#lumbini"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Lumbini
                      </a>
                      <a
                        href="#bhaktapur"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Bhaktapur
                      </a>
                    </div>
                  )}
                </div>

                {/* Mobile Experiences */}
                <div className="px-4">
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === 'experiences' ? null : 'experiences'
                      )
                    }
                    className="flex items-center justify-between w-full text-white hover:text-amber-400 transition-colors text-sm font-medium py-2"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Experiences
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        activeDropdown === 'experiences' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {activeDropdown === 'experiences' && (
                    <div className="ml-4 mt-2 space-y-2">
                      <a
                        href="#trekking"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Himalayan Treks
                      </a>
                      <a
                        href="#cultural"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Cultural Tours
                      </a>
                      <a
                        href="#wildlife"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Wildlife Safari
                      </a>
                      <a
                        href="#food"
                        className="block text-gray-300 hover:text-amber-400 text-sm py-1.5"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Food & Culture
                      </a>
                    </div>
                  )}
                </div>

                <a
                  href="#gallery"
                  className="text-white hover:text-amber-400 transition-colors text-sm font-medium px-4 py-2"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Gallery
                </a>
                <a
                  href="#testimonials"
                  className="text-white hover:text-amber-400 transition-colors text-sm font-medium px-4 py-2"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Reviews
                </a>

                {/* Mobile CTA */}
                <div className="px-4 pt-4">
                  <a
                    href="#contact"
                    className="block text-center bg-amber-400 hover:bg-amber-500 text-black font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Plan Your Trip
                  </a>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
};

export default Header;