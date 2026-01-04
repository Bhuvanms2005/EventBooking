import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const isConfirmedPage = location.pathname.includes('/confirmed/');

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">🎫</span>
          <span className="logo-text">EventTicketBooking</span>
        </div>
        
        <div className="nav-menu">
          <Link to="/" className={`nav-link ${isActive('/') && !isConfirmedPage ? 'active' : ''}`}>Home</Link>
          <Link to="/events" className={`nav-link ${isActive('/events') ? 'active' : ''}`}>Events</Link>
          <Link to="/bookings" className={`nav-link ${isConfirmedPage ? 'active' : ''}`}>My Bookings</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/logout" className="nav-link login-btn">Logout</Link>
        </div>
        
        <button className="mobile-menu-btn">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;