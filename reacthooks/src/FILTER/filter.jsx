import React from 'react';

const Filter = ({ setTitleFilter, setRatingFilter }) => {
  
  const handleTitleChange = (e) => {
    setTitleFilter(e.target.value);
  };
  
  const handleRatingChange = (e) => {
    setRatingFilter(Number(e.target.value)); 
  };

  return (
    <div className="filter-area">
      <input
        type="text"
        placeholder="Filter by title..."
        onChange={handleTitleChange}
      />
      <input
        type="number"
        min="0"
        max="5"
        placeholder="Minimum rating (0-5)"
        onChange={handleRatingChange}
      />
    </div>
  );
};

export default Filter;