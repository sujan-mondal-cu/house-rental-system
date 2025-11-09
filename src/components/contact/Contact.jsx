import React from 'react';
import ContactForm from './ContactForm';

export default function Contact(){
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In <span>Touch</span></h2>
        <p className="subtitle">We'd Love to Hear From You</p>
        <ContactForm />
      </div>
    </section>
  );
}
