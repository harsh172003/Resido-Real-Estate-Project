import React from 'react';

function Rating({ rating }) {
    const stars = [];

  // Fill stars array based on rating value
  for (let i = 0; i < 5; i++) {
    if (i < rating) {
      stars.push(<span key={i}>&#9733;</span>); // Render filled star
    } else {
      stars.push(<span key={i}>&#9734;</span>); // Render empty star
    }
  }

  return (
    <div className=''>
      <span className='text-orange-500 mr-2'>{stars}</span>
      <span >({rating} Reviews)</span>
    </div>
  );
}

export default Rating;
