import React from 'react';
import { Link } from 'react-router-dom'
import MovieCard from '../MOVIECARD/moviecard';

const MovieList = ({ movies }) => {
  return (
    <div className="movie-list">
      {movies.map(movie => (
        <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-link">
          <MovieCard movie={movie} />
        </Link>
      ))}
    </div>
  );
};

export default MovieList;