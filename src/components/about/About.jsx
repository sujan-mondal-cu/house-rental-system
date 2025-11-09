import React from 'react';
import StatsGrid from './StatsGrid';
import AboutImage from './AboutImage';

export default function About(){
  return (
    <section id="about" className="about">
      <div className="container about-content" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,alignItems:'center'}}>
        <AboutImage />
        <div className="about-text">
          <h2>About <span>Our Brand</span></h2>
          <p className="subtitle">Passionate About Properties, Dedicated to Your Vision</p>
          <StatsGrid />
          <p className="description">We are a leading real house rental company in India, specializing in premium residential and commercial properties.</p>
          <button className="btn btn-primary" onClick={()=>{ const el = document.getElementById('contact'); if(el) el.scrollIntoView({behavior:'smooth'}); }}>Get in Touch</button>
        </div>
      </div>
    </section>
  );
}
