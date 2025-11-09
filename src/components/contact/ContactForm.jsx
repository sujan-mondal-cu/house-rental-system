import React, { useState } from 'react';
import FormField from './FormField';

export default function ContactForm(){
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' });
  const change = (f) => (e) => setForm(s => ({ ...s, [f]: e.target.value }));

  function submit(e){
    e.preventDefault();
    console.log('contact form', form);
    alert('Thank you! We will contact you soon.');
    setForm({ name:'', email:'', phone:'', subject:'', message:'' });
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <FormField label="Full Name"><input required value={form.name} onChange={change('name')} /></FormField>
        <FormField label="Email Address"><input required type="email" value={form.email} onChange={change('email')} /></FormField>
      </div>
      <div className="form-row">
        <FormField label="Phone Number"><input required type="tel" value={form.phone} onChange={change('phone')} /></FormField>
        <FormField label="Subject"><input required value={form.subject} onChange={change('subject')} /></FormField>
      </div>
      <FormField label="Message"><textarea required rows={5} value={form.message} onChange={change('message')} /></FormField>
      <button className="btn btn-primary btn-large" type="submit">Send Message</button>
    </form>
  );
}
