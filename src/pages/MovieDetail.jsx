import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_KEY = import.meta.env.VITE_OMDB_KEY;

function MovieDetail() {
  const { id } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMovie() {
      try {
        const params = new URLSearchParams({ apikey: API_KEY, i: id, plot: 'full' });
        const response = await fetch(`https://www.omdbapi.com/?${params}`, {
          signal: controller.signal,
        });
        const data = await response.json();
        if (controller.signal.aborted) return;

        if (data.Response === 'True') {
          setResult({ id, movie: data });
        } else {
          setResult({ id, error: data.Error ?? 'Could not load movie details.' });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({ id, error: 'An error occurred while fetching data.' });
        }
      }
    }

    loadMovie();
    return () => controller.abort();
  }, [id]);

  if (result?.id !== id) return <p role="status">Loading...</p>;
  if (result.error) return <p className="text-red-600" role="alert">{result.error}</p>;

  const { movie } = result;

  return (
    <main>
      <Link to="/">&larr; Back to search</Link>
      <h1>{movie.Title} ({movie.Year})</h1>
      {movie.Poster && movie.Poster !== 'N/A' && <img className = "flex-11" src={movie.Poster} alt={movie.Title} />}
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Director:</strong> {movie.Director}</p>
      <p><strong>Actors:</strong> {movie.Actors}</p>
      <p><strong>IMDb Rating:</strong> {movie.imdbRating}</p>
      <p>{movie.Plot}</p>
    </main>
  );
}

export default MovieDetail;
