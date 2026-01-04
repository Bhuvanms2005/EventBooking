import React from 'react';
import '../styles/EventCard.css';

const EventCard = ({ event }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).toUpperCase();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getSeatsStatus = (available, total) => {
    const percentage = (available / total) * 100;
    if (percentage < 20) return { text: 'Almost Full', class: 'low' };
    if (percentage < 50) return { text: 'Limited Seats', class: 'medium' };
    return { text: 'Available', class: 'high' };
  };

  const seatsStatus = getSeatsStatus(event.availableTickets, event.totalTickets);

  return (
    <div className="event-card">
      <div className="event-image-container">
        <img 
          src={event.image} 
          alt={event.title}
          className="event-image"
          loading="lazy"
        />
        <div className="event-category">
          {event.category}
        </div>
      </div>
      
      <div className="event-content">
        <h3 className="event-title">{event.title}</h3>
        
        <div className="event-date">{formatDate(event.date)} • {event.time}</div>
        
        <div className="event-details">
          <div className="event-location">
            <span className="location-icon">📍</span>
            <span className="location-text">{event.city} • {event.venue}</span>
          </div>
          
          <div className="event-price-section">
            <span className="event-price">{formatPrice(event.price)}</span>
            <span className="price-label">per ticket</span>
          </div>
        </div>
        
        <div className="event-footer">
          <div className={`seats-status ${seatsStatus.class}`}>
            <span className="seats-icon">🎟️</span>
            <span className="seats-text">{event.availableTickets} seats left • {seatsStatus.text}</span>
          </div>
          
          <button className="book-now-btn">
            <span className="btn-text">Book Now</span>
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;