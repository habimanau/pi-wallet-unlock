export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string[];
  rating: number;
  year: number;
  duration: string;
  poster: string;
  banner: string;
  videoUrl?: string;
  category: 'latest' | 'popular' | 'topRated';
  translator?: string;
  language: string;
}

export interface MovieCategory {
  id: string;
  name: string;
  description: string;
}
