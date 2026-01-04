import React from 'react';
import '../styles/PaymentSummaryCard.css';

const PaymentSummaryCard = ({ booking }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const ticketPrice = booking.totalAmount / booking.tickets - booking.serviceFee / booking.tickets;

  return (
    <div className="payment-summary-card">
      <h3 className="summary-title">Booking Summary</h3>
      
      <div className="summary-content">
        <div className="summary-section">
          <h4 className="section-title">Event Details</h4>
          <div className="summary-item">
            <span className="item-label">Event</span>
            <span className="item-value">{booking.event.title}</span>
          </div>
          <div className="summary-item">
            <span className="item-label">Date</span>
            <span className="item-value">{formatDate(booking.event.date)} • {booking.event.time}</span>
          </div>
          <div className="summary-item">
            <span className="item-label">Venue</span>
            <span className="item-value">{booking.event.venue}, {booking.event.city}</span>
          </div>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-section">
          <h4 className="section-title">Ticket Details</h4>
          <div className="summary-item">
            <span className="item-label">Tickets</span>
            <span className="item-value">{booking.tickets} × {formatPrice(ticketPrice)}</span>
          </div>
          <div className="summary-item">
            <span className="item-label">Service Fee</span>
            <span className="item-value">{formatPrice(booking.serviceFee)}</span>
          </div>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-total">
          <div className="total-item">
            <span className="total-label">Total Amount</span>
            <span className="total-value">{formatPrice(booking.totalAmount)}</span>
          </div>
          <div className="tax-note">(Inclusive of all taxes)</div>
        </div>
      </div>

      <div className="security-indicator">
        <div className="security-badge">
          <span className="security-check">✅</span>
          <div className="security-text">
            <span className="security-title">100% Secure Payments</span>
            <span className="security-subtitle">All payments are secured and encrypted</span>
          </div>
        </div>
      </div>

      <div className="payment-tips">
        <h4 className="tips-title">Payment Tips</h4>
        <ul className="tips-list">
          <li className="tip-item">Ensure stable internet connection</li>
          <li className="tip-item">Do not refresh the page during payment</li>
          <li className="tip-item">Save payment confirmation for reference</li>
          <li className="tip-item">Contact support if payment fails</li>
        </ul>
      </div>
    </div>
  );
};

export default PaymentSummaryCard;