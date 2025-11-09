import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-wrapper">
        <div className="logo">
          <Link to="/">🏠 Estate</Link>
        </div>

        <div className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
          <NavLink to="/houses" className="nav-link">Houses For Rent</NavLink>
          <NavLink to="/testimonials" className="nav-link">Testimonials</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="btn-login">Login</Link>
          <Link to="/login" className="btn-signup">Sign Up</Link>
        </div>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}
