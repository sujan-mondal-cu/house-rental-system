import React from 'react';

export default function HeroContent({ onHousesClick, onContactClick }) {
  return (
    <div className="hero-content">
      <h1>Explore homes that fit your dreams</h1>
      <div className="hero-buttons" style={{marginTop:16}}>
        <button className="btn btn-outline" onClick={onHousesClick}>Houses</button>
        <button className="btn btn-primary" onClick={onContactClick}>Contact Us</button>
      </div>
    </div>
  );
}
