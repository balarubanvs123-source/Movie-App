import {useState}from 'react';
import MovieCard from '../components/MovieCard';

const API_KEY = import.meta.env.VITE_API_KEY;

function Home(){

const [query, setQuery] = useState('');
const [movies, setMovies] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

async function handleSearch(e){
    e.preventDefault();
    if(!query.trim()) return;
    setLoading(true);
    setError(null);

 try{
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
    const data = await res.json();

}