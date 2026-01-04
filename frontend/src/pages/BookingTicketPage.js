import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import EventInfoCard from '../components/EventInfoCard';
import BookingSummary from '../components/BookingSummary';
import PaymentOptions from '../components/PaymentOptions';
import '../styles/BookTicketPage.css';
import api from '../services/api';

const BookTicketPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  
  const [userDetails, setUserDetails] = useState({
    fullName: '',
    email: '',
    phone: ''
  });
  
  const [tickets, setTickets] = useState(1);
  const [serviceFee] = useState(99);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.get(`/bookings/summary/${id}`);
      
      if (response.data.success) {
        setEvent(response.data.event);
      } else {
        setError('Failed to load event details');
      }
    } catch (err) {
      setError('Unable to load event information');
      console.error('Error fetching event:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUserDetailsChange = (e) => {
    const { name, value } = e.target;
    setUserDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCardDetailsChange = (newCardDetails) => {
    setCardDetails(newCardDetails);
  };

  const validateForm = () => {
    if (!userDetails.fullName.trim()) {
      alert('Please enter your full name');
      return false;
    }
    
    if (!userDetails.email.trim()) {
      alert('Please enter your email address');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userDetails.email)) {
      alert('Please enter a valid email address');
      return false;
    }
    
    if (!userDetails.phone.trim()) {
      alert('Please enter your phone number');
      return false;
    }
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(userDetails.phone.replace(/\D/g, ''))) {
      alert('Please enter a valid 10-digit Indian phone number');
      return false;
    }
    
    if (tickets < 1 || tickets > event.availableTickets) {
      alert('Please select a valid number of tickets');
      return false;
    }
    
    if (paymentMethod === 'card') {
      if (!cardDetails.cardNumber || cardDetails.cardNumber.replace(/\s/g, '').length !== 16) {
        alert('Please enter a valid 16-digit card number');
        return false;
      }
      
      if (!cardDetails.expiryDate || !/^\d{2}\/\d{2}$/.test(cardDetails.expiryDate)) {
        alert('Please enter a valid expiry date (MM/YY)');
        return false;
      }
      
      if (!cardDetails.cvv || cardDetails.cvv.length !== 3) {
        alert('Please enter a valid 3-digit CVV');
        return false;
      }
    }
    
    return true;
  };

  const handleProceedToPayment = async () => {
    if (!validateForm()) return;
    
    setProcessing(true);
    
    try {
      const bookingData = {
        eventId: event._id,
        userName: userDetails.fullName,
        userEmail: userDetails.email,
        userPhone: userDetails.phone,
        tickets: tickets,
        paymentMethod: paymentMethod
      };
      
      const response = await api.post('/bookings', bookingData);
      
      if (response.data.success) {
        const paymentResponse = await api.post('/bookings/payment', {
          bookingId: response.data.booking._id,
          paymentDetails: paymentMethod === 'card' ? cardDetails : { method: 'upi' }
        });
        
        if (paymentResponse.data.success) {
          alert('Payment completed successfully! Your tickets have been booked.');
          navigate('/bookings');
        }
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Payment processing failed. Please try again.');
      console.error('Payment error:', err);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="book-ticket-page">
        <Navbar />
        <div className="loading-container">
          <div className="loading-skeleton">
            <div className="skeleton-header"></div>
            <div className="skeleton-content">
              <div className="skeleton-form"></div>
              <div className="skeleton-summary"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="book-ticket-page">
        <Navbar />
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Event Not Available</h2>
          <p className="error-message">
            {error || 'This event is no longer available for booking.'}
          </p>
          <button 
            className="error-button"
            onClick={() => navigate('/events')}
          >
            Browse Other Events
          </button>
        </div>
      </div>
    );
  }

  if (event.availableTickets === 0) {
    return (
      <div className="book-ticket-page">
        <Navbar />
        <div className="error-container">
          <div className="error-icon">🎟️</div>
          <h2 className="error-title">Sold Out!</h2>
          <p className="error-message">
            This event is completely sold out. Please check other events.
          </p>
          <button 
            className="error-button"
            onClick={() => navigate('/events')}
          >
            Browse Available Events
          </button>
        </div>
      </div>
    );
  }

  const trustFeatures = [
    { icon: '📅', text: 'Easy Booking' },
    { icon: '🔒', text: 'Secure Payments' },
    { icon: '📱', text: 'Instant Alerts' },
    { icon: '🛟', text: '24/7 Support' }
  ];

  return (
    <div className="book-ticket-page">
      <Navbar />
      
      <div className="breadcrumb">
        <div className="breadcrumb-container">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">›</span>
          <Link to="/events" className="breadcrumb-link">Events</Link>
          <span className="breadcrumb-separator">›</span>
          <Link to={`/event/${event._id}`} className="breadcrumb-link">{event.title}</Link>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Book Ticket</span>
        </div>
      </div>
      
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Book Your Ticket</h1>
          <p className="page-subtitle">Securely book your ticket to the event.</p>
        </div>
      </div>
      
      <div className="container">
        <div className="content-grid">
          <main className="main-content">
            <EventInfoCard event={event} />
            
            <div className="user-details-card">
              <h3 className="section-title">Enter Your Details</h3>
              
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">
                    <span className="form-icon">👤</span>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={userDetails.fullName}
                    onChange={handleUserDetailsChange}
                    className="form-input"
                    placeholder="Enter your full name"
                    disabled={processing}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">
                    <span className="form-icon">✉️</span>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={userDetails.email}
                    onChange={handleUserDetailsChange}
                    className="form-input"
                    placeholder="Enter your email"
                    disabled={processing}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">
                    <span className="form-icon">📱</span>
                    Phone Number
                  </label>
                  <div className="phone-input-group">
                    <span className="country-code">+91</span>
                    <input
                      type="tel"
                      name="phone"
                      value={userDetails.phone}
                      onChange={handleUserDetailsChange}
                      className="form-input phone-input"
                      placeholder="Enter your 10-digit number"
                      maxLength="10"
                      disabled={processing}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <PaymentOptions
              paymentMethod={paymentMethod}
              onPaymentMethodChange={setPaymentMethod}
              cardDetails={cardDetails}
              onCardDetailsChange={handleCardDetailsChange}
              isLoading={processing}
            />
            
            <button 
              className="proceed-btn"
              onClick={handleProceedToPayment}
              disabled={processing || event.availableTickets === 0}
            >
              {processing ? (
                <>
                  <span className="spinner"></span>
                  Processing Payment...
                </>
              ) : (
                'Proceed to Payment'
              )}
            </button>
            
            <p className="terms-text">
              By proceeding, you agree to our <a href="/terms" className="terms-link">Terms of Service</a> and <a href="/privacy" className="terms-link">Privacy Policy</a>.
            </p>
          </main>
          
          <aside className="sidebar">
            <BookingSummary
              event={event}
              tickets={tickets}
              serviceFee={serviceFee}
              onTicketsChange={setTickets}
              isLoading={processing}
            />
          </aside>
        </div>
        
        <div className="trust-features">
          {trustFeatures.map((feature, index) => (
            <div key={index} className="feature-item">
              <span className="feature-icon">{feature.icon}</span>
              <span className="feature-text">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookTicketPage;