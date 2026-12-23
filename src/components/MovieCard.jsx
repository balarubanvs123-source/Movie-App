import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { MovieContext } from '../context/MovieContext';

function MovieCard({ movie }) {
  const { favorites, toggleFavorite } = useContext(MovieContext);
  const isFavorite = favorites.some((item) => item.imdbID === movie.imdbID);
  const action = isFavorite ? 'Remove from favorites' : 'Add to favorites';

  return (
    <article className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <Link to={`/movie/${movie.imdbID}`} className="block">
        {movie.Poster && movie.Poster !== 'N/A' && (
          <img className="w-full h-72 object-cover bg-gray-200" src={movie.Poster} alt="" />
        )}
        <h3 className="font-semibold">{movie.Title}</h3>
      </Link>
      <p className="text-sm text-gray-500">{movie.Year}</p>
      <button
        type="button"
        aria-label={`${action}: ${movie.Title}`}
        onClick={() => toggleFavorite(movie)}
        className ="w-full py-2 border-t text-sm hover:bg-gray-100"
      >
        {action}
      </button>
    </article>
  );
}

export default MovieCard;
