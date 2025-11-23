import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <img src={movie.posterURL} alt={movie.title} />
        <h3>{movie.title}</h3>
        {/* Only show rating on the card to keep it clean */}
        <div className="rating">{/* Stars here */}</div> 
      </div>
    </Link>
  );
};

export default MovieCard;