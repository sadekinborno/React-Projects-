# React-Projects-
All the projects made with ReactJS while learning.

---

## 📁 Projects

### 1. AFlix - Movie Search & Favorites App

A React-based movie discovery application that allows users to search for movies and manage their favorite collections. Built with React, React Router, and The Movie Database (TMDB) API.

#### Features

- 🎬 Browse popular movies
- 🔍 Search for movies by title
- ❤️ Add/remove movies to favorites
- 💾 Persistent favorites using localStorage
- 📱 Responsive design
- 🎨 Clean and modern UI

#### Technologies Used

- **React 19.2.0** - UI library
- **React Router DOM 7.10.0** - Client-side routing
- **Vite** - Build tool and dev server
- **TMDB API** - Movie data source
- **Context API** - State management for favorites

#### Installation

1. Clone the repository:
```bash
git clone https://github.com/sadekinborno/React-Projects-.git
cd React-Projects-/AFlix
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

#### API Configuration

This project uses The Movie Database (TMDB) API. The API key is already configured in `src/services/api.js`. 

If you want to use your own API key:
1. Get a free API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Replace the `API_KEY` in `src/services/api.js`

#### Usage

**Home Page**
- View popular movies on load
- Use the search bar to find specific movies
- Click the heart icon on any movie card to add it to favorites

**Favorites Page**
- Navigate to `/favorites` to view your saved movies
- Click the heart icon again to remove from favorites
- Favorites persist across browser sessions using localStorage

#### Key Features Implementation

**Context API for State Management**
```jsx
const MovieContext = createContext()
export const useMovieContext = () => useContext(MovieContext)
```
- Centralized state management for favorites
- Provides `addToFavorites`, `removeFromFavorites`, and `isFavorite` functions

**LocalStorage Persistence**
- Favorites are automatically saved to localStorage
- Data persists across browser sessions and page refreshes

**React Router**
- Smooth navigation between Home and Favorites pages
- Clean URL structure

#### Learning Objectives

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

---

## 📚 Learning Journey

This repository serves as a collection of React projects built while following various tutorials and learning resources. Each project focuses on different React concepts and features.

## 📄 License

This project is part of a learning journey and is open for educational purposes.
