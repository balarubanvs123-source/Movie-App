import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

const API_KEY = import.meta.env.VITE_OMDB_KEY;

function Home(){

const [query, setQuery] = useState(() => localStorage.getItem('query') ?? '');
const [movies, setMovies] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
useEffect(() => {
    localStorage.setItem('query', query);
}, [query]);
async function handleSearch(e){
    e.preventDefault();
    if(!query.trim()) return;
    setLoading(true);
    setError(null);

 try{
    const params = new URLSearchParams({ apikey: API_KEY, s: query.trim() });
    const res = await fetch(`https://www.omdbapi.com/?${params}`);

    const data = await res.json();
    if(data.Response === 'True'){
        setMovies(data.Search);
    } else {
        setError(data.Error);
        setMovies([]);
    }

    } catch{
        setError("An error occurred while fetching data.");}
        finally{
            setLoading(false);
        }
}

return(
 <div>


   <h1>Movie Search</h1>
   <form onSubmit={handleSearch}>
    <input value={query} onChange={(e) => setQuery(e.target.value)}
     placeholder="Search for a movie..." />
    <button type="submit">Search</button>
   </form>
   {loading && <p>Loading...</p>}
    {error && <p style={{color: 'red'}}>{error}</p>}

    <div className="movie-grid">
    {movies.map((movie) => (
           <MovieCard key={movie.imdbID} movie={movie} />
    ))}
    </div>
    </div>

);
}

export default Home;
