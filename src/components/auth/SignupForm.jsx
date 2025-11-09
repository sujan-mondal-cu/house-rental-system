import React, { useState } from 'react';

export default function SignupForm({ onSubmit }) {
  const [data, setData] = useState({ name:'', email:'', phone:'', password:'', userType:'' });
  function change(f){ return e => setData(d => ({ ...d, [f]: e.target.value })); }
  function submit(e){ e.preventDefault(); onSubmit(data); }

  return (
    <form onSubmit={submit} className="auth-form-inner">
      <div className="form-group"><label>Full Name</label><input required value={data.name} onChange={change('name')} /></div>
      <div className="form-group"><label>Email</label><input required value={data.email} onChange={change('email')} type="email" /></div>
      <div className="form-group"><label>Phone</label><input required value={data.phone} onChange={change('phone')} type="tel" /></div>
      <div className="form-group"><label>Password</label><input required value={data.password} onChange={change('password')} type="password" /></div>
      <div className="form-group"><label>I am a</label>
        <select required value={data.userType} onChange={change('userType')}>
          <option value="">Select user type</option>
          <option value="renter">Renter</option>
          <option value="landlord">Landlord</option>
        </select>
      </div>
      <button className="btn btn-primary" type="submit">Sign Up</button>
    </form>
  );
}
