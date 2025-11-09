import React from 'react';
export default function MobileHamburger({ open, onToggle }) {
  return (
    <div className={`hamburger ${open? 'active' : ''}`} onClick={onToggle} aria-label="Toggle menu" role="button">
      <span></span><span></span><span></span>
    </div>
  );
}
