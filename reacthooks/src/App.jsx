import React, { useState, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieList from './MOVIELIST/movielist';
import MovieDetail from './MOVIEDESCRIPTION/MovieDescription';
import Filter from './FILTER/filter';
import AddMovie from './ADDMOVIE/addmovie';
import './App.css';

const initialMovies = [
  { 
    id: 1, 
    title: "The Matrix", 
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against the controllers of it.", 
    posterURL: "https://image.tmdb.org/t/p/original/p96dm7sCMn4VYAStA6siNz30G1r.jpg", 
    rating: 4.5,
    trailerLink: "https://www.youtube.com/embed/vKQi3bBA1y8" 
  },
  { 
    id: 2, 
    title: "Aki and Pawpaw", 
    description: "Two troublesome brothers looking for stardom find themselves in a whirlwind of hilarious trouble after crossing paths with a powerful influencer.", 
    posterURL: "https://image.tmdb.org/t/p/original/g1aFQplweO5aEVdSx5L4GWYDVq7.jpg", 
    rating: 5, 
    trailerLink: "https://www.youtube.com/embed/L43W230C6kI" 
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0);
  
  const handleAddMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };
  
  const filteredMovies = useMemo(() => {
    return movies.filter(movie =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
    );
  }, [movies, titleFilter, ratingFilter]);
  
  const Home = () => (
    <>
      <Filter setTitleFilter={setTitleFilter} setRatingFilter={setRatingFilter} />
      <hr />
      <MovieList movies={filteredMovies} />
      <hr />
      <AddMovie onAdd={handleAddMovie} />
    </>
  );

  return (
    <BrowserRouter>
      <div className="app">
        <h1>My Movie App</h1>
        <Routes>
          {/* Main Home Route: Shows Filter, List, and Add form */}
          <Route path="/" element={<Home />} />
          
          {/* Detail Route: Uses a dynamic URL parameter :id */}
          <Route path="/movie/:id" element={<MovieDetail movies={movies} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;