import React, { useState } from 'react';
import '../styles/QRCodeSection.css';

const QRCodeSection = ({ qrCode, booking, onDownload, isLoading }) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await onDownload();
    } catch (err) {
      console.error('Download failed:', err);
    } finally {
      setDownloading(false);
    }
  };

  const formatBookingId = (id) => {
    return `BOOK-${id.slice(-8).toUpperCase()}`;
  };

  return (
    <div className="qr-code-section">
      <div className="qr-code-container">
        <div className="qr-code-header">
          <h3 className="qr-title">Your Digital Ticket</h3>
          <span className="qr-subtitle">Scan at venue for entry</span>
        </div>
        
        <div className="qr-code-wrapper">
          <img 
            src={qrCode} 
            alt="Ticket QR Code" 
            className="qr-code-image"
            loading="lazy"
          />
          <div className="qr-code-overlay">
            <span className="qr-booking-id">{formatBookingId(booking._id)}</span>
          </div>
        </div>
        
        <div className="qr-instructions">
          <h4 className="instructions-title">How to use:</h4>
          <ul className="instructions-list">
            <li className="instruction-item">Present QR code at venue entrance</li>
            <li className="instruction-item">Keep digital or printed copy</li>
            <li className="instruction-item">Show ID along with ticket if required</li>
          </ul>
        </div>
      </div>
      
      <button 
        className="download-ticket-btn"
        onClick={handleDownload}
        disabled={isLoading || downloading}
      >
        {downloading ? (
          <>
            <span className="download-spinner"></span>
            Preparing Download...
          </>
        ) : (
          <>
            <span className="download-icon">📥</span>
            Download Ticket
          </>
        )}
      </button>
      
      <div className="ticket-tips">
        <div className="tip-item">
          <span className="tip-icon">📱</span>
          <span className="tip-text">Save ticket on your phone</span>
        </div>
        <div className="tip-item">
          <span className="tip-icon">📧</span>
          <span className="tip-text">Check your email for receipt</span>
        </div>
        <div className="tip-item">
          <span className="tip-icon">🖨️</span>
          <span className="tip-text">Print if you prefer physical copy</span>
        </div>
      </div>
    </div>
  );
};

export default QRCodeSection;