import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Breadcrumb.css';

const Breadcrumb = ({ eventTitle }) => {
  return (
    <div className="breadcrumb">
      <div className="breadcrumb-container">
        <Link to="/" className="breadcrumb-link">Home</Link>
        <span className="breadcrumb-separator">›</span>
        <Link to="/events" className="breadcrumb-link">Events</Link>
        <span className="breadcrumb-separator">›</span>
        <span className="breadcrumb-current">{eventTitle || 'Event Details'}</span>
      </div>
    </div>
  );
};

export default Breadcrumb;