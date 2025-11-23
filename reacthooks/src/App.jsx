import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieList from './MOVIELIST/movielist';
import MovieDetail from './MOVIEDESCRIPTION/MovieDescription';
import Filter from './FILTER/Filter';
import AddMovie from './ADDMOVIE/addmovie';
import './App.css';

const initialMovies = [
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0);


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