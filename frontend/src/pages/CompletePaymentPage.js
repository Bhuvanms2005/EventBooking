import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PaymentGatewayCard from '../components/PaymentGatewayCard';
import PaymentSummaryCard from '../components/PaymentSummaryCard';
import '../styles/CompletePaymentPage.css';
import api from '../services/api';

const CompletePaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  
  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPaymentDetails();
  }, [bookingId]);

  const fetchPaymentDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.get(`/payments/${bookingId}`);
      
      if (response.data.success) {
        setPaymentData(response.data);
      } else {
        setError('Failed to load payment details');
      }
    } catch (err) {
      setError('Unable to load payment information');
      console.error('Error fetching payment:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentConfirm = async (paymentMethod, paymentDetails) => {
    if (processing) return;
    
    setProcessing(true);
    
    try {
      if (paymentMethod === 'card') {
        const validationResponse = await api.post('/payments/validate', paymentDetails.cardDetails);
        
        if (!validationResponse.data.success) {
          alert(validationResponse.data.error);
          setProcessing(false);
          return;
        }
      }

      const paymentResponse = await api.post('/payments/confirm', {
        bookingId,
        paymentMethod,
        paymentDetails
      });

      if (paymentResponse.data.success) {
        alert('Payment completed successfully! Your tickets are confirmed.');
        navigate('/bookings');
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Payment failed. Please try again.');
      console.error('Payment error:', err);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="complete-payment-page">
        <Navbar />
        <div className="loading-container">
          <div className="loading-skeleton">
            <div className="skeleton-header"></div>
            <div className="skeleton-content">
              <div className="skeleton-payment"></div>
              <div className="skeleton-summary"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !paymentData) {
    return (
      <div className="complete-payment-page">
        <Navbar />
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Payment Error</h2>
          <p className="error-message">
            {error || 'Unable to load payment details. Please try again.'}
          </p>
          <button 
            className="error-button"
            onClick={() => navigate('/events')}
          >
            Browse Events
          </button>
        </div>
      </div>
    );
  }

  if (paymentData.booking.paymentStatus === 'completed') {
    return (
      <div className="complete-payment-page">
        <Navbar />
        <div className="already-paid-container">
          <div className="success-icon">✅</div>
          <h2 className="success-title">Payment Already Completed</h2>
          <p className="success-message">
            Your payment for this booking has already been processed successfully.
          </p>
          <div className="success-actions">
            <button 
              className="action-button primary"
              onClick={() => navigate('/bookings')}
            >
              View My Bookings
            </button>
            <button 
              className="action-button secondary"
              onClick={() => navigate('/events')}
            >
              Browse More Events
            </button>
          </div>
        </div>
      </div>
    );
  }

  const trustFeatures = [
    { icon: '📅', title: 'Easy Booking', subtitle: 'Quick & Simple' },
    { icon: '🔒', title: 'Secure Payments', subtitle: '100% Safe' },
    { icon: '📱', title: 'Instant Alerts', subtitle: 'Email & SMS Alerts' },
    { icon: '🛟', title: '24/7 Support', subtitle: 'We\'re Here to Help' }
  ];

  return (
    <div className="complete-payment-page">
      <Navbar />
      
      <div className="breadcrumb">
        <div className="breadcrumb-container">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">›</span>
          <Link to="/events" className="breadcrumb-link">Events</Link>
          <span className="breadcrumb-separator">›</span>
          <Link to={`/event/${paymentData.booking.event._id}`} className="breadcrumb-link">
            {paymentData.booking.event.title}
          </Link>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">Payment</span>
        </div>
      </div>
      
      <div className="page-header">
        <div className="header-background">
          <div className="sparkle-effect"></div>
          <div className="cloud-effect"></div>
        </div>
        <div className="container">
          <h1 className="page-title">Complete Your Payment</h1>
          <p className="page-subtitle">Securely complete your payment for the event.</p>
        </div>
      </div>
      
      <div className="container">
        <div className="content-grid">
          <main className="main-content">
            <PaymentGatewayCard
              booking={paymentData.booking}
              paymentMethods={paymentData.paymentMethods}
              banks={paymentData.banks}
              wallets={paymentData.wallets}
              onPaymentConfirm={handlePaymentConfirm}
              isLoading={processing}
            />
          </main>
          
          <aside className="sidebar">
            <PaymentSummaryCard booking={paymentData.booking} />
          </aside>
        </div>
        
        <div className="trust-section">
          <div className="trust-features">
            {trustFeatures.map((feature, index) => (
              <div key={index} className="trust-feature">
                <span className="feature-icon-large">{feature.icon}</span>
                <div className="feature-content">
                  <span className="feature-title">{feature.title}</span>
                  <span className="feature-subtitle">{feature.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="payment-info">
          <div className="info-card">
            <h4 className="info-title">Important Information</h4>
            <ul className="info-list">
              <li className="info-item">All payments are processed through secure payment gateways</li>
              <li className="info-item">You will receive instant email and SMS confirmation</li>
              <li className="info-item">Tickets are non-refundable but transferable</li>
              <li className="info-item">For any issues, contact support@eventticketbooking.com</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletePaymentPage;