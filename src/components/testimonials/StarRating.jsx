import React from 'react';
export default function StarRating({ rating }){
  const stars = [];
  for(let i=0;i<5;i++) stars.push(<i key={i} className={i<rating? 'fas fa-star' : 'far fa-star'} />);
  return <div className="test_rating">{stars}</div>;
}
