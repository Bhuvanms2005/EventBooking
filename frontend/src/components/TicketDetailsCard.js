import React from 'react';
import '../styles/TicketDetailsCard.css';

const TicketDetailsCard = ({ booking, ticketDetails, seatNumbers }) => {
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
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatBookingDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="ticket-details-card">
      <div className="ticket-header">
        <div className="event-image-thumbnail">
          <img src={booking.event.image} alt={booking.event.title} />
        </div>
        <div className="event-title-section">
          <h3 className="event-title">{booking.event.title}</h3>
          <span className="event-category">{booking.event.category}</span>
        </div>
      </div>

      <div className="ticket-details-grid">
        <div className="detail-section">
          <h4 className="section-title">Ticket Information</h4>
          <div className="detail-item">
            <span className="detail-icon">🎫</span>
            <div className="detail-content">
              <span className="detail-label">Ticket ID</span>
              <span className="detail-value">{ticketDetails.transactionId}</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">📅</span>
            <div className="detail-content">
              <span className="detail-label">Booking Date</span>
              <span className="detail-value">{formatBookingDate(ticketDetails.bookingDate)}</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">📍</span>
            <div className="detail-content">
              <span className="detail-label">Venue</span>
              <span className="detail-value">{booking.event.venue}, {booking.event.city}</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">🪑</span>
            <div className="detail-content">
              <span className="detail-label">Seat Numbers</span>
              <div className="seat-numbers">
                {seatNumbers.map((seat, index) => (
                  <span key={index} className="seat-badge">{seat}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h4 className="section-title">Event Details</h4>
          <div className="detail-item">
            <span className="detail-icon">📅</span>
            <div className="detail-content">
              <span className="detail-label">Date & Time</span>
              <span className="detail-value">{formatDate(booking.event.date)} • {booking.event.time}</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">💳</span>
            <div className="detail-content">
              <span className="detail-label">Payment Method</span>
              <span className="detail-value capitalize">{booking.paymentMethod}</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">✅</span>
            <div className="detail-content">
              <span className="detail-label">Payment Status</span>
              <span className="detail-value status-confirmed">Confirmed</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">👤</span>
            <div className="detail-content">
              <span className="detail-label">Booked For</span>
              <span className="detail-value">{booking.userName}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pricing-summary">
        <h4 className="summary-title">Pricing Summary</h4>
        <div className="price-breakdown">
          <div className="price-item">
            <span className="price-label">{booking.tickets} Tickets × {formatPrice(booking.event.price)}</span>
            <span className="price-value">{formatPrice(booking.event.price * booking.tickets)}</span>
          </div>
          <div className="price-item">
            <span className="price-label">Service Fee</span>
            <span className="price-value">{formatPrice(booking.serviceFee)}</span>
          </div>
          <div className="price-divider"></div>
          <div className="price-total">
            <span className="total-label">Total Paid</span>
            <span className="total-value">{formatPrice(booking.totalAmount)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetailsCard;