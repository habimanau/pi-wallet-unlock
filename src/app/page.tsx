import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MovieCard from '@/components/MovieCard';
import Footer from '@/components/Footer';
import { getMoviesByCategory } from '@/lib/movies';

export default function HomePage() {
  const latestMovies = getMoviesByCategory('latest');
  const popularMovies = getMoviesByCategory('popular');
  const topRatedMovies = getMoviesByCategory('topRated');

  const MovieSection = ({ 
    title, 
    movies, 
    viewAllLink 
  }: { 
    title: string; 
    movies: any[]; 
    viewAllLink: string;
  }) => (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            {title}
          </h2>
          <a 
            href={viewAllLink}
            className="text-primary hover:text-primary-hover transition-colors font-medium"
          >
            View All →
          </a>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      
      <MovieSection 
        title="Latest Movies" 
        movies={latestMovies} 
        viewAllLink="/latest"
      />
      
      <MovieSection 
        title="Popular Movies" 
        movies={popularMovies} 
        viewAllLink="/popular"
      />
      
      <MovieSection 
        title="Top Rated" 
        movies={topRatedMovies} 
        viewAllLink="/top-rated"
      />
      
      <Footer />
    </div>
  );
}
