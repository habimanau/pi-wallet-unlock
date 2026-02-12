import Image from 'next/image';
import { Play, Search } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

interface HeroProps {
  featuredMovie?: {
    id: string;
    title: string;
    description: string;
    banner: string;
    rating: number;
  };
}

const Hero = ({ featuredMovie }: HeroProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const defaultFeaturedMovie = {
    id: '1',
    title: 'Agasobanuye - The Journey',
    description: 'Experience the best of Ugandan cinema with our featured collection. Watch thrilling dramas, captivating romances, and action-packed adventures, all beautifully translated in Luganda.',
    banner: 'https://picsum.photos/seed/hero-banner/1920/1080',
    rating: 8.5
  };

  const movie = featuredMovie || defaultFeaturedMovie;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={movie.banner}
          alt={movie.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="hero-content max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {movie.title}
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
              {movie.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href={`/movie/${movie.id}`}>
                <button className="btn-primary flex items-center justify-center space-x-2 px-8 py-3 rounded-lg text-white font-semibold">
                  <Play size={20} />
                  <span>Watch Now</span>
                </button>
              </Link>
              
              <form onSubmit={handleSearch} className="flex-1 max-w-md">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for more movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-gray-400 px-6 py-3 pr-12 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary border border-white/20"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary hover:bg-primary-hover p-2 rounded-lg transition-colors"
                  >
                    <Search size={18} className="text-white" />
                  </button>
                </div>
              </form>
            </div>

            {/* Featured Info */}
            <div className="flex items-center space-x-6 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full" />
                <span>Featured</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>⭐</span>
                <span>{movie.rating}/10</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>🎭</span>
                <span>Luganda Translated</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
};

export default Hero;
