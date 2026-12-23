import { Link, Routes, Route } from "react-router-dom";
import MovieProvider from "./context/MovieProvider";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";
import Favorites from "./pages/favorite";
import "./App.css";

function App() {
  return (
    <MovieProvider>
      <div className="min-h-screen bg-gray-900 text-white scheme-dark">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex gap-6" aria-label="Main navigation">
          <Link className="hover:text-blue-400" to="/">Search</Link>
          <Link className="hover:text-blue-400" to="/favorites">Favorites</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<h1>404 - Page not found</h1>} />
        </Routes>
      </div>
    </MovieProvider>
  );
}

export default App;
