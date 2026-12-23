import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

const API_KEY = import.meta.env.VITE_OMDB_KEY;
const RESULTS_PER_PAGE = 10;
const MAX_PAGE = 100;

function Home() {
  const [query, setQuery] = useState(() => localStorage.getItem('query') ?? '');
  const [search, setSearch] = useState(() => ({ query: query.trim(), type: '', page: 1 }));
  const [result, setResult] = useState(null);
  const currentResult = result?.search === search ? result : null;
  const loading = Boolean(search.query && !currentResult);
  const totalPages = Math.min(MAX_PAGE, Math.ceil((currentResult?.total ?? 0) / RESULTS_PER_PAGE));

  useEffect(() => {
    if (!search.query) return;

    const controller = new AbortController();
    const params = new URLSearchParams({
      apikey: API_KEY,
      s: search.query,
      page: search.page,
    });
    if (search.type) params.set('type', search.type);

    async function loadResults() {
      try {
        const response = await fetch(`https://www.omdbapi.com/?${params}`, {
          signal: controller.signal,
        });
        const data = await response.json();
        if (controller.signal.aborted) return;

        if (data.Response === 'True') {
          setResult({ search, movies: data.Search, total: Number(data.totalResults) });
        } else {
          setResult({ search, error: data.Error ?? 'Could not load search results.' });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({ search, error: 'An error occurred while fetching data.' });
        }
      }
    }

    loadResults();
    return () => controller.abort();
  }, [search]);

  function handleSearch(event) {
    event.preventDefault();
    const submittedQuery = query.trim();
    if (!submittedQuery) return;

    localStorage.setItem('query', submittedQuery);
    setSearch({ ...search, query: submittedQuery, page: 1 });
  }

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className = "text-3xl font-bold mb-6">Movie Search</h1>

      <form onSubmit={handleSearch} className="flex flex-wrap items-center gap-2">
        <input
          aria-label="Search titles"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for a movie..."
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <label>
          Type{' '}
          <select
            value={search.type}
            onChange={(event) => setSearch({ ...search, type: event.target.value, page: 1 })}
          >
            <option value="">All types</option>
            <option value="movie">Movies</option>
            <option value="series">Series</option>
          </select>
        </label>
        <button type="submit"
        className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">Search</button>
      </form>
      {loading && <p className="mt-4 text-gray-400" role="status">Loading...</p>}
      {currentResult?.error && <p className = "mt-4 text-red-400" role="alert">{currentResult.error}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-6">
        {currentResult?.movies?.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {(totalPages > 1 || search.page > 1) && (
        <nav className="pagination" aria-label="Search results pages">
          <button
            type="button"
            disabled={search.page === 1 || loading}
            onClick={() => setSearch({ ...search, page: search.page - 1 })}
          >
            Previous
          </button>
          <span>{totalPages ? `Page ${search.page} of ${totalPages}` : `Page ${search.page}`}</span>
          <button
            type="button"
            disabled={search.page >= totalPages || loading}
            onClick={() => setSearch({ ...search, page: search.page + 1 })}
          >
            Next
          </button>
        </nav>
      )}
    </main>
  );
}

export default Home;
