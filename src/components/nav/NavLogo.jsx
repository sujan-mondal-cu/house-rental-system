import React from 'react';
export default function NavLogo({ onClick }) {
  return (
    <div className="logo" onClick={onClick} role="button" aria-label="Go Home">
      <i className="fas fa-home" /> <span>Estate</span>
    </div>
  );
}
