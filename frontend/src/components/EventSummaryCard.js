import React from 'react';
import '../styles/EventSummaryCard.css';

const EventSummaryCard = ({ event, onBookNow }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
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

  const features = [
    { icon: '📅', text: 'Easy Booking' },
    { icon: '🔒', text: 'Secure Payments' },
    { icon: '✅', text: 'Instant Confirmation' },
    { icon: '🛟', text: '24/7 Support' }
  ];

  return (
    <div className="event-summary-card">
      <h3 className="summary-title">Event Summary</h3>
      
      <div className="summary-details">
        <div className="summary-item">
          <span className="summary-icon">📅</span>
          <div className="summary-text">
            <span className="summary-label">Date</span>
            <span className="summary-value">{formatDate(event.date)} • {event.time}</span>
          </div>
        </div>
        
        <div className="summary-item">
          <span className="summary-icon">📍</span>
          <div className="summary-text">
            <span className="summary-label">Venue</span>
            <span className="summary-value">{event.venue}, {event.city}</span>
          </div>
        </div>
        
        <div className="summary-item">
          <span className="summary-icon">💰</span>
          <div className="summary-text">
            <span className="summary-label">Ticket Price</span>
            <span className="summary-value">{formatPrice(event.price)} per ticket</span>
          </div>
        </div>
        
        <div className="summary-item">
          <span className="summary-icon">🎟️</span>
          <div className="summary-text">
            <span className="summary-label">Seats Available</span>
            <span className={`summary-value ${event.availableTickets < 20 ? 'low' : event.availableTickets < 50 ? 'medium' : 'high'}`}>
              {event.availableTickets} seats left
            </span>
          </div>
        </div>
      </div>
      
      <button 
        className="book-now-btn"
        onClick={onBookNow}
        disabled={event.availableTickets === 0}
      >
        <span className="btn-text">
          {event.availableTickets === 0 ? 'Sold Out' : 'Book Now'}
        </span>
        <span className="btn-icon">→</span>
      </button>
      
      <div className="summary-features">
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <span className="feature-icon">{feature.icon}</span>
            <span className="feature-text">{feature.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventSummaryCard;