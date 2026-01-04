import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ConfirmationHeader from '../components/ConfirmationHeader';
import TicketDetailsCard from '../components/TicketDetailsCard';
import QRCodeSection from '../components/QRCodeSection';
import TrustIndicators from '../components/TrustIndicators';
import '../styles/BookingConfirmedPage.css';
import api from '../services/api';

const BookingConfirmedPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  
  const [confirmationData, setConfirmationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchConfirmationDetails();
  }, [bookingId]);

  const fetchConfirmationDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.get(`/confirmations/${bookingId}`);
      
      if (response.data.success) {
        setConfirmationData(response.data);
      } else {
        setError('Failed to load booking confirmation');
      }
    } catch (err) {
      setError('Unable to load confirmation details');
      console.error('Error fetching confirmation:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadTicket = async () => {
    setDownloading(true);
    
    try {
      const response = await api.get(`/confirmations/${bookingId}/download`);
      
      if (response.data.success) {
        const ticketData = response.data.ticketData;
        
        const ticketContent = `
          ====================================
          EVENT TICKET - BOOKING CONFIRMED
          ====================================
          
          Ticket ID: ${ticketData.ticketId}
          Event: ${ticketData.booking.event.title}
          Date: ${new Date(ticketData.booking.event.date).toLocaleDateString()}
          Time: ${ticketData.booking.event.time}
          Venue: ${ticketData.booking.event.venue}, ${ticketData.booking.event.city}
          Tickets: ${ticketData.booking.tickets}
          Total Paid: ₹${ticketData.booking.totalAmount}
          
          Download Date: ${new Date(ticketData.downloadDate).toLocaleString()}
          Booking ID: ${ticketData.booking._id}
          Transaction ID: ${ticketData.booking.transactionId}
          
          ====================================
          IMPORTANT INFORMATION
          ====================================
          • Present QR code at venue entrance
          • Keep digital or printed copy
          • Show ID along with ticket if required
          • For support: support@eventticketbooking.com
          
          Thank you for your booking!
        `;
        
        const blob = new Blob([ticketContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ticket-${ticketData.ticketId}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        alert('Ticket downloaded successfully!');
      }
    } catch (err) {
      alert('Failed to download ticket. Please try again.');
      console.error('Download error:', err);
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="booking-confirmed-page">
        <Navbar />
        <div className="loading-container">
          <div className="loading-skeleton">
            <div className="skeleton-header"></div>
            <div className="skeleton-card">
              <div className="skeleton-left"></div>
              <div className="skeleton-right"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !confirmationData) {
    return (
      <div className="booking-confirmed-page">
        <Navbar />
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Confirmation Not Found</h2>
          <p className="error-message">
            {error || 'Unable to find booking confirmation details.'}
          </p>
          <div className="error-actions">
            <button 
              className="action-button"
              onClick={() => navigate('/bookings')}
            >
              View My Bookings
            </button>
            <button 
              className="action-button secondary"
              onClick={() => navigate('/')}
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-confirmed-page">
      <Navbar />
      
      <div className="breadcrumb">
        <div className="breadcrumb-container">
          <span className="breadcrumb-link" onClick={() => navigate('/')}>Home</span>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-link" onClick={() => navigate('/bookings')}>My Booking</span>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Booking Confirmed</span>
        </div>
      </div>
      
      <ConfirmationHeader />
      
      <div className="container">
        <div className="confirmation-card">
          <div className="card-left">
            <TicketDetailsCard 
              booking={confirmationData.booking}
              ticketDetails={confirmationData.ticketDetails}
              seatNumbers={confirmationData.seatNumbers}
            />
          </div>
          
          <div className="card-right">
            <QRCodeSection 
              qrCode={confirmationData.qrCode}
              booking={confirmationData.booking}
              onDownload={handleDownloadTicket}
              isLoading={downloading}
            />
          </div>
        </div>
        
        <div className="action-buttons">
          <button 
            className="action-btn view-bookings-btn"
            onClick={() => navigate('/bookings')}
          >
            <span className="btn-icon">📋</span>
            View My Bookings
          </button>
          <button 
            className="action-btn go-home-btn"
            onClick={() => navigate('/')}
          >
            <span className="btn-icon">🏠</span>
            Go to Home
          </button>
        </div>
        
        <TrustIndicators />
        
        <div className="support-footer">
          <div className="support-message">
            <span className="support-icon">📞</span>
            <div className="support-content">
              <h4 className="support-title">Need help?</h4>
              <p className="support-text">
                Contact our support team anytime at{' '}
                <a href="mailto:support@eventticketbooking.com" className="support-email">
                  support@eventticketbooking.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmedPage;