'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Play, Plus, Star, Clock, Calendar, ArrowLeft, Heart, Share2, Download } from 'lucide-react';
import { Movie } from '@/types/movie';
import { getMovieById } from '@/lib/movies';
import Navbar from '@/components/Navbar';

export default function MovieDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    const movieId = params.id as string;
    const foundMovie = getMovieById(movieId);
    
    if (foundMovie) {
      setMovie(foundMovie);
    } else {
      router.push('/');
    }
    
    setIsLoading(false);
  }, [params.id, router]);

  const toggleWatchlist = () => {
    setIsInWatchlist(!isInWatchlist);
    // In a real app, this would update a database or local storage
  };

  const shareMovie = () => {
    if (navigator.share) {
      navigator.share({
        title: movie?.title,
        text: movie?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-white text-2xl mb-4">Movie not found</h1>
          <Link href="/" className="text-primary hover:text-primary-hover">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-4">
        <Link 
          href="/" 
          className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </Link>
      </div>

      {/* Movie Banner */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src={movie.banner}
          alt={movie.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Movie Info */}
      <div className="container mx-auto px-4 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-dark-secondary rounded-lg p-6">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {movie.title}
              </h1>

              {/* Movie Meta */}
              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
                <div className="flex items-center space-x-1 text-yellow-400">
                  <Star size={16} className="fill-current" />
                  <span className="text-white font-semibold">{movie.rating}</span>
                  <span className="text-gray-400">/10</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-400">
                  <Calendar size={16} />
                  <span>{movie.year}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-400">
                  <Clock size={16} />
                  <span>{movie.duration}</span>
                </div>
                <div className="flex items-center space-x-1 text-primary">
                  <span>VJ: {movie.translator}</span>
                </div>
              </div>

              {/* Genre Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genre.map((g, index) => (
                  <span 
                    key={index}
                    className="bg-dark-tertiary text-gray-300 px-3 py-1 rounded-full text-sm"
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-white font-semibold text-lg mb-3">Synopsis</h3>
                <p className="text-gray-300 leading-relaxed">
                  {movie.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mb-8">
                <button className="btn-primary flex items-center space-x-2 px-6 py-3 rounded-lg text-white font-semibold">
                  <Play size={20} />
                  <span>Watch Now</span>
                </button>
                
                <button 
                  onClick={toggleWatchlist}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                    isInInWatchlist 
                      ? 'bg-primary text-white' 
                      : 'bg-dark-tertiary text-gray-300 hover:bg-dark-quaternary'
                  }`}
                >
                  <Plus size={20} />
                  <span>{isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}</span>
                </button>

                <button 
                  onClick={shareMovie}
                  className="flex items-center space-x-2 px-6 py-3 bg-dark-tertiary text-gray-300 hover:bg-dark-quaternary rounded-lg font-semibold transition-colors"
                >
                  <Share2 size={20} />
                  <span>Share</span>
                </button>

                <button className="flex items-center space-x-2 px-6 py-3 bg-dark-tertiary text-gray-300 hover:bg-dark-quaternary rounded-lg font-semibold transition-colors">
                  <Download size={20} />
                  <span>Download</span>
                </button>
              </div>

              {/* Video Player */}
              {movie.videoUrl && (
                <div className="mb-8">
                  <h3 className="text-white font-semibold text-lg mb-4">Watch Trailer</h3>
                  <div className="video-container bg-black rounded-lg overflow-hidden">
                    <video
                      controls
                      poster={movie.banner}
                      className="w-full h-full"
                    >
                      <source src={movie.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              )}

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white font-semibold mb-2">Language</h4>
                  <p className="text-gray-300">{movie.language}</p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Translator</h4>
                  <p className="text-gray-300">{movie.translator || 'N/A'}</p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Category</h4>
                  <p className="text-gray-300 capitalize">{movie.category.replace(/([A-Z])/g, ' $1').trim()}</p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Quality</h4>
                  <p className="text-gray-300">HD 720p</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-dark-secondary rounded-lg p-6 sticky top-4">
              <h3 className="text-white font-semibold text-lg mb-4">Movie Poster</h3>
              <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-4">
                <Image
                  src={movie.poster}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="space-y-3">
                <button className="w-full btn-primary py-3 rounded-lg text-white font-semibold flex items-center justify-center space-x-2">
                  <Heart size={18} />
                  <span>Add to Favorites</span>
                </button>
                
                <button className="w-full bg-dark-tertiary text-gray-300 hover:bg-dark-quaternary py-3 rounded-lg font-semibold transition-colors">
                  Report Issue
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
