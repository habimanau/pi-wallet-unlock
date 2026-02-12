import Image from 'next/image';
import Link from 'next/link';
import { Play, Star, Clock } from 'lucide-react';
import { Movie } from '@/types/movie';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <Link href={`/movie/${movie.id}`} className="block">
      <div className="movie-card bg-dark-tertiary rounded-lg overflow-hidden cursor-pointer group">
        {/* Movie Poster */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <Image
            src={movie.poster}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Overlay with Play Button */}
          <div className="play-button absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <div className="bg-primary hover:bg-primary-hover rounded-full p-4 transition-all duration-300 transform hover:scale-110">
              <Play size={24} className="text-white" />
            </div>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-2 right-2 bg-black bg-opacity-70 px-2 py-1 rounded-lg flex items-center space-x-1">
            <Star size={14} className="text-yellow-400 fill-current" />
            <span className="text-white text-sm font-semibold">{movie.rating}</span>
          </div>
        </div>

        {/* Movie Info */}
        <div className="p-4">
          <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {movie.title}
          </h3>
          
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <div className="flex items-center space-x-1">
              <Clock size={12} />
              <span>{movie.duration}</span>
            </div>
            <span>{movie.year}</span>
          </div>

          {/* Genre Tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            {movie.genre.slice(0, 2).map((g, index) => (
              <span 
                key={index}
                className="text-xs bg-dark-quaternary text-gray-300 px-2 py-1 rounded"
              >
                {g}
              </span>
            ))}
          </div>

          {/* Translator */}
          {movie.translator && (
            <div className="mt-2 text-xs text-primary">
              VJ: {movie.translator}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
