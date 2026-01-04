import React from 'react';
import '../styles/ConfirmationHeader.css';

const ConfirmationHeader = () => {
  return (
    <div className="confirmation-header">
      <div className="header-background">
        <div className="sparkles"></div>
        <div className="clouds"></div>
        <div className="celebration-dots"></div>
      </div>
      <div className="header-content">
        <div className="success-icon">
          <div className="checkmark-circle">
            <span className="checkmark">✓</span>
          </div>
        </div>
        <h1 className="header-title">Booking Confirmed!</h1>
        <p className="header-subtitle">
          Your ticket has been successfully booked. Details have been sent to your email and phone.
        </p>
      </div>
    </div>
  );
};

export default ConfirmationHeader;