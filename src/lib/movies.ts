import { Movie } from '@/types/movie';

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Agasobanuye - The Journey',
    description: 'A powerful story of resilience and hope in the face of adversity. This captivating film takes you on an emotional journey through the struggles and triumphs of everyday life in Uganda.',
    genre: ['Drama', 'Action'],
    rating: 8.5,
    year: 2023,
    duration: '2h 15min',
    poster: 'https://picsum.photos/seed/movie1/300/450',
    banner: 'https://picsum.photos/seed/banner1/1920/1080',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    category: 'popular',
    translator: 'VJ Junior',
    language: 'Luganda'
  },
  {
    id: '2',
    title: 'Mukama Wange',
    description: 'A touching love story that transcends cultural boundaries. Set in modern Kampala, this film explores the complexities of relationships in contemporary Ugandan society.',
    genre: ['Romance', 'Drama'],
    rating: 7.8,
    year: 2023,
    duration: '1h 45min',
    poster: 'https://picsum.photos/seed/movie2/300/450',
    banner: 'https://picsum.photos/seed/banner2/1920/1080',
    category: 'latest',
    translator: 'VJ Ice P',
    language: 'Luganda'
  },
  {
    id: '3',
    title: 'Kampala Nights',
    description: 'An action-packed thriller set in the vibrant nightlife of Kampala. When darkness falls, secrets emerge and danger lurks around every corner.',
    genre: ['Action', 'Thriller'],
    rating: 9.1,
    year: 2022,
    duration: '2h 30min',
    poster: 'https://picsum.photos/seed/movie3/300/450',
    banner: 'https://picsum.photos/seed/banner3/1920/1080',
    category: 'topRated',
    translator: 'VJ Junior',
    language: 'Luganda'
  },
  {
    id: '4',
    title: 'Ebyaffe',
    description: 'A historical epic that chronicles the rich cultural heritage of Uganda. This film celebrates the traditions and values that have shaped the nation.',
    genre: ['Historical', 'Drama'],
    rating: 8.2,
    year: 2023,
    duration: '2h 45min',
    poster: 'https://picsum.photos/seed/movie4/300/450',
    banner: 'https://picsum.photos/seed/banner4/1920/1080',
    category: 'popular',
    translator: 'VJ Ice P',
    language: 'Luganda'
  },
  {
    id: '5',
    title: 'Omusajja Wa Banka',
    description: 'A comedy-drama about the challenges of modern banking in Uganda. Follow the hilarious misadventures of a bank employee trying to navigate corporate life.',
    genre: ['Comedy', 'Drama'],
    rating: 7.5,
    year: 2023,
    duration: '1h 55min',
    poster: 'https://picsum.photos/seed/movie5/300/450',
    banner: 'https://picsum.photos/seed/banner5/1920/1080',
    category: 'latest',
    translator: 'VJ Junior',
    language: 'Luganda'
  },
  {
    id: '6',
    title: 'Ndi Mwana Wa Africa',
    description: 'An inspiring story of a young Ugandan entrepreneur who overcomes all obstacles to achieve success. A testament to the power of determination and hard work.',
    genre: ['Inspiration', 'Drama'],
    rating: 8.8,
    year: 2022,
    duration: '2h 10min',
    poster: 'https://picsum.photos/seed/movie6/300/450',
    banner: 'https://picsum.photos/seed/banner6/1920/1080',
    category: 'topRated',
    translator: 'VJ Ice P',
    language: 'Luganda'
  },
  {
    id: '7',
    title: 'Obulamu Bwange',
    description: 'A gripping drama about family secrets and the bonds that tie us together. Set in rural Uganda, this film explores the complexities of family dynamics.',
    genre: ['Drama', 'Family'],
    rating: 8.0,
    year: 2023,
    duration: '2h 5min',
    poster: 'https://picsum.photos/seed/movie7/300/450',
    banner: 'https://picsum.photos/seed/banner7/1920/1080',
    category: 'popular',
    translator: 'VJ Junior',
    language: 'Luganda'
  },
  {
    id: '8',
    title: 'Kampala to London',
    description: 'An adventurous comedy about a Ugandan who travels to London and experiences culture shock. A hilarious take on the immigrant experience.',
    genre: ['Comedy', 'Adventure'],
    rating: 7.9,
    year: 2023,
    duration: '1h 50min',
    poster: 'https://picsum.photos/seed/movie8/300/450',
    banner: 'https://picsum.photos/seed/banner8/1920/1080',
    category: 'latest',
    translator: 'VJ Ice P',
    language: 'Luganda'
  },
  {
    id: '9',
    title: 'Sanyu Lyange',
    description: 'A musical drama that celebrates the power of music to heal and unite. Featuring traditional Ugandan music and dance in a contemporary setting.',
    genre: ['Musical', 'Drama'],
    rating: 8.6,
    year: 2022,
    duration: '2h 20min',
    poster: 'https://picsum.photos/seed/movie9/300/450',
    banner: 'https://picsum.photos/seed/banner9/1920/1080',
    category: 'topRated',
    translator: 'VJ Junior',
    language: 'Luganda'
  }
];

export const getMoviesByCategory = (category: 'latest' | 'popular' | 'topRated') => {
  return movies.filter(movie => movie.category === category);
};

export const getMovieById = (id: string) => {
  return movies.find(movie => movie.id === id);
};

export const searchMovies = (query: string) => {
  return movies.filter(movie => 
    movie.title.toLowerCase().includes(query.toLowerCase()) ||
    movie.description.toLowerCase().includes(query.toLowerCase()) ||
    movie.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
  );
};
