import React from 'react';
import '../styles/EventInfoCard.css';

const EventInfoCard = ({ event }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="event-info-card">
      <div className="event-image">
        <img src={event.image} alt={event.title} loading="lazy" />
      </div>
      
      <div className="event-details">
        <h3 className="event-title">{event.title}</h3>
        
        <div className="event-info-grid">
          <div className="info-item">
            <span className="info-icon">📅</span>
            <div className="info-content">
              <span className="info-label">Date & Time</span>
              <span className="info-value">{formatDate(event.date)} • {event.time}</span>
            </div>
          </div>
          
          <div className="info-item">
            <span className="info-icon">📍</span>
            <div className="info-content">
              <span className="info-label">Venue</span>
              <span className="info-value">{event.venue}, {event.city}</span>
            </div>
          </div>
          
          <div className="info-item">
            <span className="info-icon">💰</span>
            <div className="info-content">
              <span className="info-label">Ticket Price</span>
              <span className="info-value">{formatPrice(event.price)} per ticket</span>
            </div>
          </div>
          
          <div className="info-item">
            <span className="info-icon">🎟️</span>
            <div className="info-content">
              <span className="info-label">Seats Available</span>
              <span className={`info-value ${event.availableTickets < 10 ? 'low' : event.availableTickets < 30 ? 'medium' : 'high'}`}>
                {event.availableTickets} seats remaining
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventInfoCard;