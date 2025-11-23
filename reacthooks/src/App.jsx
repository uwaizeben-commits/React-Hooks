import React, { useState, useMemo } from 'react'
import MovieList from './MOVIE_LIST/movielist'
import Filter from './FILTER/filter'
import AddMovie from './ADD_MOVIE/addmovie'
import MovieCard from './MOVIE _CARD/moviecard'
import './App.css'

const initialMovies = [
  { id: 1, title: "The Matrix", description: "A computer hacker learns from mysterious rebels about the true nature of his reality.", posterURL: "https://image.tmdb.org/t/p/original/p96dm7sCMn4VYAStA6siNz30G1r.jpg", rating: 3 },

  { id: 2, title: "AKI N' PAWPAW", description: "Two troublesome brothers invade the village with terror like a possed monster.", posterURL: "https://image.tmdb.org/t/p/original/g1aFQplweO5aEVdSx5L4GWYDVq7.jpg", rating: 5 },

  { id: 1, title: "The Matrix", description: "A computer hacker learns from mysterious rebels about the true nature of his reality.", posterURL: "https://image.tmdb.org/t/p/original/p96dm7sCMn4VYAStA6siNz30G1r.jpg", rating: 3 },

  { id: 2, title: "AKI N' PAWPAW", description: "Two troublesome brothers invade the village with terror like a possed monster.", posterURL: "https://image.tmdb.org/t/p/original/g1aFQplweO5aEVdSx5L4GWYDVq7.jpg", rating: 5 },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0); 

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
      const matchesRating = movie.rating >= ratingFilter;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleFilter, ratingFilter]); 

  const handleAddMovie = (newMovie) => {
    const movieWithId = { ...newMovie, id: Date.now() }; 
    setMovies([...movies, movieWithId]);
  };
  
  return (
    <div className="app">
      <h1>My Movies</h1>
      
      {/* 2. Filter Component */}
      <Filter 
        setTitleFilter={setTitleFilter} 
        setRatingFilter={setRatingFilter} 
      />
      
      <hr />
      
      {/* 3. Movie List Component */}
      <MovieList movies={filteredMovies} />
      
      <hr />
      
      {/* 4. Add Movie Component */}
      <AddMovie onAdd={handleAddMovie} />
    </div>
  );
}

export default App;