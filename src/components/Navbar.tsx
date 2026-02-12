'use client';

import { useState } from 'react';
import { Search, Menu, X, Home, Grid3X3, LogIn } from 'lucide-react';
import Link from 'next/link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-dark-secondary border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="text-white font-bold text-xl">RebaMovie</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-300 hover:text-white transition-colors flex items-center space-x-1"
            >
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link 
              href="/categories" 
              className="text-gray-300 hover:text-white transition-colors flex items-center space-x-1"
            >
              <Grid3X3 size={18} />
              <span>Categories</span>
            </Link>
            <Link 
              href="/login" 
              className="text-gray-300 hover:text-white transition-colors flex items-center space-x-1"
            >
              <LogIn size={18} />
              <span>Login</span>
            </Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-dark-tertiary text-white px-4 py-2 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary w-64"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white hover:text-primary"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-dark-secondary border-t border-gray-800">
            <div className="px-4 py-3">
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-dark-tertiary text-white px-4 py-2 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <Search size={18} />
                  </button>
                </div>
              </form>
              <nav className="flex flex-col space-y-3">
                <Link 
                  href="/" 
                  className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2"
                  onClick={toggleMenu}
                >
                  <Home size={18} />
                  <span>Home</span>
                </Link>
                <Link 
                  href="/categories" 
                  className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2"
                  onClick={toggleMenu}
                >
                  <Grid3X3 size={18} />
                  <span>Categories</span>
                </Link>
                <Link 
                  href="/login" 
                  className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2"
                  onClick={toggleMenu}
                >
                  <LogIn size={18} />
                  <span>Login</span>
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
