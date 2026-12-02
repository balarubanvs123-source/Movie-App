import {useEffect, useState} from "react";
import {Link, useParams} from "react-router-dom";

const API_KEY = import.meta.env.VITE_OMDB_KEY;

function MovieDetail() {
    const {id} = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        async function loadMovie() {
            try {
                const params = new URLSearchParams({ apikey: API_KEY, i: id, plot: "full" });
                const res = await fetch(`https://www.omdbapi.com/?${params}`);

const data = await res.json();
if (data.Response === "True") {
    setMovie(data);
} else {
    setError(data.Error);

}
            } catch{
                setError("An error occurred while fetching data.");

            } finally{

                setLoading(false);
            }}  loadMovie();
    }, [id])

if (loading) return <p>Loading...</p>;
if (error) return <p style={{color: 'red'}}>{error}</p>

return(

<div>


<Link to="/">← Back to search</Link>


<h1>{movie?.Title}({movie?.Year})</h1>

{movie.Poster !== "N/A" && <img src={movie.Poster} alt={movie.Title} />}
<p><strong>Genre:</strong> {movie.Genre}</p>
<p><strong>Director:</strong> {movie.Director}</p>
<p><strong>Actors:</strong> {movie.Actors}</p>
<p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
<p>{movie.Plot}</p>

</div>)
}
export default MovieDetail;
