import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/RecommendedEvents.css';

const RecommendedEvents = ({ events, isLoading }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (isLoading) {
    return (
      <div className="recommended-events">
        <h2 className="section-title">You Might Also Like</h2>
        <div className="recommended-grid loading">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="event-card-skeleton">
              <div className="skeleton-image"></div>
              <div className="skeleton-content">
                <div className="skeleton-line"></div>
                <div className="skeleton-line short"></div>
                <div className="skeleton-button"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (events.length === 0) return null;

  return (
    <section className="recommended-events">
      <h2 className="section-title">You Might Also Like</h2>
      
      <div className="recommended-grid">
        {events.map(event => (
          <div key={event._id} className="recommended-card">
            <div className="event-image">
              <img src={event.image} alt={event.title} loading="lazy" />
              <div className="event-date-badge">
                <span className="date-day">{formatDate(event.date)}</span>
              </div>
            </div>
            
            <div className="event-content">
              <h3 className="event-title">{event.title}</h3>
              
              <div className="event-details">
                <span className="event-location">📍 {event.city}</span>
                <span className="event-price">{formatPrice(event.price)}</span>
              </div>
              
              <div className="event-footer">
                <span className="seats-left">
                  {event.availableTickets} seats left
                </span>
                
                <Link to={`/event/${event._id}`} className="view-details-btn">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecommendedEvents;