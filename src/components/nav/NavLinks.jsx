import React from 'react';

export default function NavLinks({ active, onNavigate }) {
  const links = [
    {id:'home', label:'Home'},
    {id:'about', label:'About'},
    {id:'houses', label:'Houses For Rent'},
    {id:'testimonials', label:'Testimonials'},
    {id:'contact', label:'Contact'}
  ];
  return (
    <div className="nav-menu">
      {links.map(l => (
        <a key={l.id} href={'#'+l.id} className={`nav-link ${active===l.id ? 'active' : ''}`}
           onClick={e => { e.preventDefault(); onNavigate(l.id); }}>
          {l.label}
        </a>
      ))}
    </div>
  );
}
