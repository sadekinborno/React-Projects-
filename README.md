# AFlix - Movie Search & Favorites App

A React-based movie discovery application that allows users to search for movies and manage their favorite collections. Built with React, React Router, and The Movie Database (TMDB) API.

## Features

- 🎬 Browse popular movies
- 🔍 Search for movies by title
- ❤️ Add/remove movies to favorites
- 💾 Persistent favorites using localStorage
- 📱 Responsive design
- 🎨 Clean and modern UI

## Technologies Used

- **React 19.2.0** - UI library
- **React Router DOM 7.10.0** - Client-side routing
- **Vite** - Build tool and dev server
- **TMDB API** - Movie data source
- **Context API** - State management for favorites

## Project Structure

```
AFlix/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MovieCard.jsx       # Movie card component
│   │   │   └── Navbar.jsx          # Navigation bar
│   │   ├── contexts/
│   │   │   └── MovieContext.jsx    # Context for favorites state
│   │   ├── pages/
│   │   │   ├── Home.jsx            # Home page with search
│   │   │   └── Favorites.jsx       # Favorites page
│   │   ├── services/
│   │   │   └── api.js              # TMDB API integration
│   │   ├── css/
│   │   │   ├── App.css
│   │   │   ├── Home.css
│   │   │   ├── Favorites.css
│   │   │   ├── MovieCard.css
│   │   │   ├── Navbar.css
│   │   │   └── index.css
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/sadekinborno/React-Projects-.git
cd AFlix
```

2. Navigate to the frontend directory:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit `http://localhost:5174`

## API Configuration

This project uses The Movie Database (TMDB) API. The API key is already configured in `src/services/api.js`. 

If you want to use your own API key:
1. Get a free API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Replace the `API_KEY` in `src/services/api.js`

## Usage

### Home Page
- View popular movies on load
- Use the search bar to find specific movies
- Click the heart icon on any movie card to add it to favorites

### Favorites Page
- Navigate to `/favorites` to view your saved movies
- Click the heart icon again to remove from favorites
- Favorites persist across browser sessions using localStorage

## Key Features Implementation

### Context API for State Management
```jsx
const MovieContext = createContext()
export const useMovieContext = () => useContext(MovieContext)
```
- Centralized state management for favorites
- Provides `addToFavorites`, `removeFromFavorites`, and `isFavorite` functions

### LocalStorage Persistence
- Favorites are automatically saved to localStorage
- Data persists across browser sessions and page refreshes

### React Router
- Smooth navigation between Home and Favorites pages
- Clean URL structure

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Learning Objectives

This project demonstrates:
- React hooks (useState, useEffect, useContext)
- Context API for global state management
- React Router for multi-page applications
- API integration and async/await
- localStorage for data persistence
- Component composition and reusability
- Conditional rendering
- Event handling
- CSS styling and responsive design

## Future Enhancements

- [ ] Movie details page
- [ ] Rating system
- [ ] Filter by genre
- [ ] Sort options (rating, release date, etc.)
- [ ] Watchlist feature
- [ ] User authentication
- [ ] Dark/Light mode toggle

## License

This project is part of a learning journey and is open for educational purposes.

## Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for the API
- Tutorial resources that guided this project's development
