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
  if (result.error) return <p className="text-red-400" role="alert">{result.error}</p>;

  const { movie } = result;

  return (
    <main className="max-w-6xl mx-auto p-6">
      <Link className="text-blue-400 hover:underline" to="/">&larr; Back to search</Link>
      <div className="mt-6 flex flex-col items-start gap-8 md:flex-row">
        {movie.Poster && movie.Poster !== 'N/A' && (
          <img
            className="w-full max-w-xs shrink-0 self-center rounded-lg shadow-lg md:self-start"
            src={movie.Poster}
            alt={movie.Title}
          />
        )}
        <div className="min-w-0 flex-1">
          <h1 className="mb-6 text-3xl font-bold">
            {movie.Title} <span className="text-gray-400">({movie.Year})</span>
          </h1>
          <div className="space-y-2 text-gray-300">
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>IMDb Rating:</strong> {movie.imdbRating}</p>
          </div>
          <p className="mt-6 leading-relaxed">{movie.Plot}</p>
        </div>
      </div>
    </main>
  );
}

export default MovieDetail;
