import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Breadcrumb from '../components/Breadcrumb';
import EventSummaryCard from '../components/EventSummaryCard';
import RecommendedEvents from '../components/RecommendedEvents';
import '../styles/EventDetailsPage.css';
import api from '../services/api';

const EventDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [event, setEvent] = useState(null);
  const [relatedEvents, setRelatedEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRelatedLoading, setIsRelatedLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  useEffect(() => {
    if (event) {
      fetchRelatedEvents();
    }
  }, [event]);

  const fetchEventDetails = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await api.get(`/events/${id}`);
      
      if (response.data.success) {
        setEvent(response.data.event);
      } else {
        setError('Event not found');
      }
    } catch (err) {
      setError('Failed to load event details');
      console.error('Error fetching event:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRelatedEvents = async () => {
    setIsRelatedLoading(true);
    
    try {
      const params = {
        id: event._id,
        city: event.city,
        category: event.category
      };
      
      const response = await api.get('/events/related', { params });
      
      if (response.data.success) {
        setRelatedEvents(response.data.events);
      }
    } catch (err) {
      console.error('Error fetching related events:', err);
    } finally {
      setIsRelatedLoading(false);
    }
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

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleBookNow = () => {
    if (event.availableTickets > 0) {
      navigate(`/booking/${event._id}`);
    }
  };

  if (isLoading) {
    return (
      <div className="event-details-page">
        <Navbar />
        <Breadcrumb />
        <div className="loading-container">
          <div className="loading-skeleton">
            <div className="skeleton-hero"></div>
            <div className="skeleton-content">
              <div className="skeleton-title"></div>
              <div className="skeleton-text"></div>
              <div className="skeleton-text short"></div>
              <div className="skeleton-card"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="event-details-page">
        <Navbar />
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Event Not Found</h2>
          <p className="error-message">{error || 'The event you are looking for does not exist.'}</p>
          <button 
            className="error-button"
            onClick={() => navigate('/events')}
          >
            Browse All Events
          </button>
        </div>
      </div>
    );
  }

  const features = [
    'Live performance by top artists / keynote sessions by industry experts',
    'Professional sound & lighting setup / state-of-the-art facilities',
    'Multiple ticket categories with different benefits',
    'Exciting atmosphere with large enthusiastic audience'
  ];

  return (
    <div className="event-details-page">
      <Navbar />
      <Breadcrumb eventTitle={event.title} />
      
      <div className="event-header">
        <div className="container">
          <h1 className="event-title">{event.title}</h1>
          <p className="event-subtitle">Experience the best of {event.category.toLowerCase()} in {event.city}</p>
        </div>
      </div>

      <div className="container">
        <div className="content-grid">
          <main className="main-content">
            <div className="event-image-container">
              <img 
                src={event.image} 
                alt={event.title}
                className="event-main-image"
                loading="eager"
              />
              <div className="image-overlay">
                <span className="event-category">{event.category}</span>
              </div>
            </div>

            <div className="event-overview-card">
              <h3 className="overview-title">Event Overview</h3>
              
              <div className="overview-grid">
                <div className="overview-item">
                  <span className="overview-icon">📅</span>
                  <div className="overview-content">
                    <span className="overview-label">Date & Time</span>
                    <span className="overview-value">{formatDate(event.date)} • {event.time}</span>
                  </div>
                </div>
                
                <div className="overview-item">
                  <span className="overview-icon">📍</span>
                  <div className="overview-content">
                    <span className="overview-label">Venue</span>
                    <span className="overview-value">{event.venue}, {event.city}</span>
                  </div>
                </div>
                
                <div className="overview-item">
                  <span className="overview-icon">🏷️</span>
                  <div className="overview-content">
                    <span className="overview-label">Category</span>
                    <span className="overview-value">{event.category}</span>
                  </div>
                </div>
                
                <div className="overview-item">
                  <span className="overview-icon">🎟️</span>
                  <div className="overview-content">
                    <span className="overview-label">Available Seats</span>
                    <span className={`overview-value ${event.availableTickets < 20 ? 'low' : event.availableTickets < 50 ? 'medium' : 'high'}`}>
                      {event.availableTickets} seats remaining
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="event-description-card">
              <h3 className="description-title">About The Event</h3>
              <p className="description-text">
                {event.description || `Join us for an incredible ${event.category.toLowerCase()} experience in ${event.city}. This event promises to deliver unforgettable moments with ${event.category === 'Concert' ? 'amazing music and performances' : event.category === 'Conference' ? 'insightful sessions and networking opportunities' : 'exciting activities and entertainment'}.`}
              </p>
              
              <div className="description-features">
                <h4 className="features-title">Event Highlights</h4>
                <ul className="features-list">
                  {features.map((feature, index) => (
                    <li key={index} className="feature-item">
                      <span className="feature-bullet">•</span>
                      <span className="feature-text">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pricing-card">
              <h3 className="pricing-title">Ticket Pricing</h3>
              <div className="pricing-item">
                <span className="pricing-label">Standard Ticket</span>
                <span className="pricing-value">{formatPrice(event.price)} per person</span>
              </div>
              <div className="pricing-note">
                *All prices include GST. Additional charges may apply for premium seating.
              </div>
            </div>
          </main>

          <aside className="sidebar">
            <EventSummaryCard event={event} onBookNow={handleBookNow} />
            
            <div className="additional-info-card">
              <h4 className="info-title">Event Information</h4>
              <ul className="info-list">
                <li className="info-item">
                  <span className="info-icon">🎵</span>
                  <span className="info-text">Live music performance</span>
                </li>
                <li className="info-item">
                  <span className="info-icon">🔊</span>
                  <span className="info-text">Premium sound system</span>
                </li>
                <li className="info-item">
                  <span className="info-icon">💡</span>
                  <span className="info-text">Professional lighting</span>
                </li>
                <li className="info-item">
                  <span className="info-icon">🍽️</span>
                  <span className="info-text">Food & beverages available</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <RecommendedEvents 
          events={relatedEvents} 
          isLoading={isRelatedLoading}
        />
      </div>
    </div>
  );
};

export default EventDetailsPage;