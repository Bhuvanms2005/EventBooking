import React from 'react';
import '../styles/BookingSummary.css';

const BookingSummary = ({ event, tickets, serviceFee, onTicketsChange, isLoading }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const ticketPrice = event.price || 0;
  const subtotal = ticketPrice * tickets;
  const total = subtotal + serviceFee;

  const handleIncrease = () => {
    if (tickets < event.availableTickets && tickets < 10) {
      onTicketsChange(tickets + 1);
    }
  };

  const handleDecrease = () => {
    if (tickets > 1) {
      onTicketsChange(tickets - 1);
    }
  };

  return (
    <div className="booking-summary-card">
      <h3 className="summary-title">Booking Summary</h3>
      
      <div className="summary-details">
        <div className="summary-item">
          <span className="summary-label">Event Date</span>
          <span className="summary-value">
            {new Date(event.date).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })}
          </span>
        </div>
        
        <div className="summary-item">
          <span className="summary-label">Venue</span>
          <span className="summary-value">{event.venue}, {event.city}</span>
        </div>
        
        <div className="summary-item">
          <span className="summary-label">Price per ticket</span>
          <span className="summary-value">{formatPrice(ticketPrice)}</span>
        </div>
        
        <div className="summary-item quantity-selector">
          <span className="summary-label">Tickets</span>
          <div className="quantity-controls">
            <button 
              className="quantity-btn"
              onClick={handleDecrease}
              disabled={tickets <= 1 || isLoading}
              type="button"
            >
              −
            </button>
            <span className="quantity-value">{tickets}</span>
            <button 
              className="quantity-btn"
              onClick={handleIncrease}
              disabled={tickets >= event.availableTickets || tickets >= 10 || isLoading}
              type="button"
            >
              +
            </button>
          </div>
        </div>
        
        <div className="summary-divider"></div>
        
        <div className="summary-item">
          <span className="summary-label">Subtotal</span>
          <span className="summary-value">{formatPrice(subtotal)}</span>
        </div>
        
        <div className="summary-item">
          <span className="summary-label">Service Fee</span>
          <span className="summary-value">{formatPrice(serviceFee)}</span>
        </div>
        
        <div className="summary-item total">
          <span className="total-label">Total Amount</span>
          <span className="total-value">{formatPrice(total)}</span>
        </div>
      </div>
      
      <div className="booking-note">
        <span className="note-icon">💡</span>
        <span className="note-text">You can securely pay later!</span>
      </div>
    </div>
  );
};

export default BookingSummary;