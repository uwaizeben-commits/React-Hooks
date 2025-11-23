import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDetail = ({ movies }) => {
  const { id } = useParams(); 
  
  const navigate = useNavigate(); 
  
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return <h2>Movie not found!</h2>;
  }

  return (
    <div className="movie-detail">
      <button onClick={() => navigate('/')}>
        ← Back to Home
      </button>
      
      <h2>{movie.title}</h2>
      
      {/* Description */}
      <p className="description">{movie.description}</p>
      
      {/* Trailer (Embedded Video) */}
      <div className="video-container">
        {/* Use an iframe for embedding the trailer link */}
        <iframe
          width="560"
          height="315"
          src={movie.trailerLink}
          title={`${movie.title} Trailer`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      
      <p>Rating: {movie.rating}/5</p>
      
    </div>
  );
};

export default MovieDetail;