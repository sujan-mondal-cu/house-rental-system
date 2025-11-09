import React, { useState } from 'react';

export default function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function submit(e){
    e.preventDefault();
    onSubmit({ email, password });
  }

  return (
    <form onSubmit={submit} className="auth-form-inner">
      <div className="form-group"><label>Email</label><input required value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Enter your email" /></div>
      <div className="form-group"><label>Password</label><input required value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Enter password" /></div>
      <button className="btn btn-primary" type="submit">Login</button>
    </form>
  );
}
