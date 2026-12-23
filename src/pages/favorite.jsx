import { useContext } from 'react';
import MovieCard from '../components/MovieCard';
import { MovieContext } from '../context/MovieContext';

function Favorites() {
  const { favorites } = useContext(MovieContext);

  return (
    <main>
      <h1>Favorites</h1>
      {favorites.length === 0 ? (
        <p>No favorites yet. Add a title from the search results.</p>
      ) : (
        <div className="movie-grid">
          {favorites.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
        </div>
      )}
    </main>
  );
}

export default Favorites;
