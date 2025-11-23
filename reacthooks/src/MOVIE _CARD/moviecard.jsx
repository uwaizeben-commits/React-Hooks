import React from 'react';

const MovieCard = ({ movie }) => {
  // Function to render stars based on rating
  const renderRating = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };
    
  return (
    <div className="movie-card">
      <img src={movie.posterURL} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <div className="rating">{renderRating(movie.rating)}</div>
    </div>
  );
};

export default MovieCard;