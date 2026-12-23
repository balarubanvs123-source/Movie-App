import { useEffect, useState } from 'react';
import { MovieContext } from './MovieContext';

function MovieProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('favorites'));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(movie) {
    setFavorites((current) => {
      if (current.some((item) => item.imdbID === movie.imdbID)) {
        return current.filter((item) => item.imdbID !== movie.imdbID);
      }
      return [...current, movie];
    });
  }

  return (
    <MovieContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </MovieContext.Provider>
  );
}

export default MovieProvider;
