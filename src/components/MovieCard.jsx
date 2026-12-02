import {Link} from "react-router-dom";

function MovieCard({movie}) {
    const poster =
         movie.Poster !== "N/A"
          ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image";


    return(

   <Link to={`/movie/${movie.imdbID}`} className="movie-card">
        <img src={poster} alt={movie.Title} />
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </Link> 
    );}


export default MovieCard;    