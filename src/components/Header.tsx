import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, GraduationCap, Globe, Briefcase, BookOpen, Star, Search, ArrowRight } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isSearchOpen && !(event.target as Element).closest('.search-modal')) {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSearchOpen]);

  // Close search modal on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isSearchOpen]);

  const navItems = [
    { name: 'Home', path: '/', icon: <BookOpen className="w-5 h-5" /> },
    { name: 'About', path: '/about', icon: <GraduationCap className="w-5 h-5" /> },
    { name: 'Services', path: '/services', icon: <Globe className="w-5 h-5" /> },
    { name: 'Internships', path: '/internships', icon: <Briefcase className="w-5 h-5" /> },
    { name: 'Projects', path: '/projects', icon: <BookOpen className="w-5 h-5" /> },
    { name: 'Study Abroad', path: '/study-abroad', icon: <Globe className="w-5 h-5" /> },
    { name: 'Jobs', path: '/jobs', icon: <Briefcase className="w-5 h-5" /> },
    { name: 'Testimonials', path: '/testimonials', icon: <Star className="w-5 h-5" /> },
    { name: 'Contact', path: '/contact', icon: <Mail className="w-5 h-5" /> }
  ];

  const isActiveRoute = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Mock search results - in a real app, this would come from an API
  const searchResults = [
    { title: 'Study Abroad Programs', path: '/study-abroad', category: 'Programs' },
    { title: 'Internship Opportunities', path: '/internships', category: 'Opportunities' },
    { title: 'Job Placements', path: '/jobs', category: 'Career' },
    { title: 'Educational Services', path: '/services', category: 'Services' },
    { title: 'Student Projects', path: '/projects', category: 'Portfolio' },
    { title: 'About Our Academy', path: '/about', category: 'Information' },
    { title: 'Contact Information', path: '/contact', category: 'Support' },
    { title: 'Student Testimonials', path: '/testimonials', category: 'Reviews' }
  ];

  const filteredResults = searchResults.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && filteredResults.length > 0) {
      // Navigate to first result or show results
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Top Bar with Gradient */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white py-3 text-xs hidden md:block relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-6 flex justify-between items-center relative z-10">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-purple-200" />
              <span className="font-medium">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-purple-200" />
              <span className="font-medium">info@educationacademy.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-purple-200" />
              <span className="font-medium">123 Education St, Learning City</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-purple-200 font-medium text-xs">Follow us:</span>
            <div className="flex space-x-5">
              <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                <span className="text-white font-bold text-xs">f</span>
              </div>
              <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                <span className="text-white font-bold text-xs">t</span>
              </div>
              <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                <span className="text-white font-bold text-xs">in</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`fixed w-full z-50 transition-all duration-700 ease-out ${
        isScrolled 
          ? 'bg-white/98 backdrop-blur-xl shadow-2xl py-2' 
          : 'bg-gradient-to-r from-white via-purple-50/90 to-blue-50/90 backdrop-blur-sm py-4'
      }`}>
        <div className="container mx-auto px-2">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Link to="/" className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">★</span>
                </div>
              </Link>
              <Link to="/" className="hover:opacity-80 transition-opacity">
                <h1 className={`font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent transition-all duration-700 ${
                  isScrolled ? 'text-lg' : 'text-xl'
                }`}>
                  Education Academy
                </h1>
                <p className={`text-gray-600 transition-all duration-700 ${
                  isScrolled ? 'text-xs opacity-80' : 'text-xs opacity-100'
                }`}>
                  ✨ Excellence in Education ✨
                </p>
              </Link>
            </div>

            {/* Centered Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`group relative px-3 py-2 rounded-lg transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-100 hover:to-blue-100 ${
                    isScrolled ? 'text-xs' : 'text-sm'
                  } ${isActiveRoute(item.path) ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-purple-600' : ''}`}
                >
                  <div className="flex items-center space-x-1.5 text-gray-700 group-hover:text-purple-600 font-medium">
                    {item.icon}
                    <span>{item.name}</span>
                  </div>
                  <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-300 ${
                    isActiveRoute(item.path) ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                  }`}></div>
                </Link>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="hidden md:flex items-center space-x-7">
              <Link
                to="/contact"
                className={`bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 ${
                  isScrolled ? 'px-4 py-2 text-xs' : 'px-3 py-2.5 text-sm'
                }`}
              >
                Get Started
              </Link>
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="w-8 h-8 bg-gradient-to-r from-purple-100 to-blue-100 hover:from-purple-200 hover:to-blue-200 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Search className="w-4 h-4 text-purple-600" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-2 rounded-lg hover:bg-gradient-to-r hover:from-purple-100 hover:to-blue-100 transition-all duration-300"
            >
              {isMenuOpen ? <X className="w-6 h-6 text-purple-600" /> : <Menu className="w-6 h-6 text-purple-600" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="xl:hidden bg-white/98 backdrop-blur-xl border-t border-purple-100 shadow-2xl">
            <nav className="container mx-auto px-6 py-4">
              <div className="grid grid-cols-2 gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center space-x-2 p-3 rounded-lg transition-all duration-200 border ${
                      isActiveRoute(item.path) 
                        ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-purple-600 border-purple-200' 
                        : 'bg-gradient-to-r from-purple-50 to-blue-50 hover:from-purple-100 hover:to-blue-100 text-gray-700 hover:text-purple-600 border-purple-100/50'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.icon}
                    <span className="text-sm">{item.name}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-4">
                <Link
                  to="/contact"
                  className="block w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-semibold text-sm text-center transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-22 px-4">
          <div className="search-modal w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            {/* Search Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold text-lg">Search Education Academy</h3>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="text-white hover:text-purple-200 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Search Input */}
            <div className="p-4 border-b border-gray-100">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for programs, services, opportunities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  autoFocus
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-lg transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Search Results */}
            <div className="max-h-96 overflow-y-auto">
              {searchQuery.trim() === '' ? (
                <div className="p-6 text-center text-gray-500">
                  <Search className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>Start typing to search for programs, services, and opportunities</p>
                </div>
              ) : filteredResults.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  <p>No results found for "{searchQuery}"</p>
                  <p className="text-sm mt-2">Try different keywords or browse our main sections</p>
                </div>
              ) : (
                <div className="p-2">
                  {filteredResults.map((result, index) => (
                    <Link
                      key={index}
                      to={result.path}
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors group"
                    >
                      <div>
                        <h4 className="font-medium text-gray-800 group-hover:text-purple-600 transition-colors">
                          {result.title}
                        </h4>
                        <p className="text-sm text-gray-500">{result.category}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600 transition-colors" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="p-4 bg-gray-50 border-t border-gray-100">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Access</h4>
              <div className="flex flex-wrap gap-2">
                {['About', 'Services', 'Contact'].map((item) => (
                  <Link
                    key={item}
                    to={`/${item.toLowerCase()}`}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-purple-50 hover:border-purple-200 hover:text-purple-600 transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;