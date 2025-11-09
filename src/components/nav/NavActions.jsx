import React from 'react';
export default function NavActions({ onLoginClick, onSignUpClick }) {
  return (
    <div className="nav-actions">
      <button className="btn-login" onClick={onLoginClick}>Login</button>
      <button className="btn-primary" onClick={onSignUpClick}>Sign up</button>
    </div>
  );
}
