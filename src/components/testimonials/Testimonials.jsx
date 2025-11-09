import React from 'react';
import { testimonials } from '../../data';
import TestimonialCard from './TestimonialCard';

export default function Testimonials(){
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2>Client <span>Testimonials</span></h2>
        <div className="test_grid" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16}}>
          {testimonials.map(t => <TestimonialCard t={t} key={t.id} />)}
        </div>
      </div>
    </section>
  );
}
