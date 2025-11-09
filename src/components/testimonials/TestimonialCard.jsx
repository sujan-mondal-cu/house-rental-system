import React from 'react';
import StarRating from './StarRating';
export default function TestimonialCard({ t }){
  return (
    <div className="testcard">
      <div className="testavtar"><img src={t.image} alt={t.name} /></div>
      <h3>{t.name}</h3>
      <p className="testrole">{t.role}</p>
      <StarRating rating={t.rating} />
      <p className="test_text">{t.text}</p>
    </div>
  );
}
