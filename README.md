# RebaMovie Clone - Agasobanuye Films Streaming Platform

A modern, responsive movie streaming website built with Next.js and Tailwind CSS, focused on African translated movies (Agasobanuye films).

## 🎬 Features

### 🏠 Home Page
- **Hero Section**: Large featured movie banner with title, description, and "Watch Now" button
- **Search Bar**: Integrated search functionality for movies
- **Movie Grid**: Responsive grid layout (2-6 columns) showing movie cards
- **Categories**: Latest, Popular, and Top Rated sections
- **Movie Cards**: Poster images, titles, hover effects with "Watch" button, ratings, and VJ translator info

### 🎥 Movie Detail Page
- **Dynamic Routing**: `/movie/[id]` for individual movie pages
- **Large Banner**: Hero image with gradient overlay
- **Movie Information**: Title, description, genre, rating, duration, year
- **Video Player**: HTML5 video component for trailers/movie playback
- **Interactive Features**: Add to Watchlist, Share, Download buttons
- **Sidebar**: Movie poster and additional actions

### 🔐 Authentication Pages
- **Login Page**: Email/password login with social login options
- **Register Page**: User registration with form validation
- **Modern UI**: Clean form design with icons and proper validation

### 🧭 Navigation
- **Sticky Header**: Fixed navigation bar with logo and links
- **Search Integration**: Global search functionality
- **Mobile Responsive**: Hamburger menu for mobile devices
- **Links**: Home, Categories, Login

### 🎨 Design Style
- **Dark Cinematic Theme**: Black/deep gray backgrounds
- **Red Accent Colors**: Primary buttons and highlights
- **Smooth Animations**: Hover effects and transitions
- **Fully Responsive**: Mobile-first design approach

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Images**: Next.js Image Optimization

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Home page
│   ├── login/
│   │   └── page.tsx         # Login page
│   ├── register/
│   │   └── page.tsx         # Register page
│   └── movie/
│       └── [id]/
│           └── page.tsx     # Movie detail page
├── components/
│   ├── Navbar.tsx           # Navigation component
│   ├── Hero.tsx             # Hero section
│   ├── MovieCard.tsx        # Movie card component
│   └── Footer.tsx           # Footer component
├── lib/
│   └── movies.ts            # Movie data and utilities
└── types/
    └── movie.ts             # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📊 Data Structure

### Movie Type
```typescript
interface Movie {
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
```

## 🎯 Key Features Implemented

### ✅ Core Features
- [x] Responsive movie grid layout
- [x] Dynamic movie detail pages
- [x] Search functionality
- [x] User authentication UI
- [x] Dark cinematic theme
- [x] Mobile-responsive design
- [x] Smooth animations and transitions

### ✅ Components
- [x] Navbar with search
- [x] Hero section
- [x] Movie cards with hover effects
- [x] Footer with links
- [x] Authentication forms
- [x] Video player integration

### ✅ Design Elements
- [x] Custom color scheme (dark theme with red accents)
- [x] Hover animations
- [x] Gradient overlays
- [x] Custom scrollbar
- [x] Loading states
- [x] Error handling

## 🌟 Sample Content

The app includes 9 sample Agasobanuye films with:
- Luganda translations by VJ Junior and VJ Ice P
- Various genres (Drama, Action, Romance, Comedy, etc.)
- Realistic movie descriptions
- Placeholder images from Picsum

## 🔧 Customization

### Adding New Movies
Edit `src/lib/movies.ts` to add or modify movie data.

### Styling
- Colors are defined in `tailwind.config.js`
- Custom animations in `src/app/globals.css`
- Component-specific styles using Tailwind classes

### Images
Update image URLs in the movie data or configure Next.js image domains in `next.config.js`.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (2 columns grid)
- **Tablet**: 768px - 1024px (3-4 columns grid)
- **Desktop**: > 1024px (5-6 columns grid)

## 🎬 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication with JWT
- [ ] Watchlist functionality
- [ ] Video streaming service
- [ ] Category filtering
- [ ] Pagination
- [ ] User profiles
- [ ] Rating system
- [ ] Comments and reviews

## 📄 License

This project is for educational purposes. All movie content and images are placeholders.

---

**Built with ❤️ for the African film community**
