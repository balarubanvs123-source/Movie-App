import { useContext } from 'react';
import MovieCard from '../components/MovieCard';
import { MovieContext } from '../context/MovieContext';

function Favorites() {
  const { favorites } = useContext(MovieContext);

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Favorites</h1>
      {favorites.length === 0 ? (
        <p className="text-gray-300">No favorites yet. Add a title from the search results.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-6">
          {favorites.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
        </div>
      )}
    </main>
  );
}

export default Favorites;
