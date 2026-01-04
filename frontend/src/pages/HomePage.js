import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import FeatureCard from '../components/FeatureCard';
import '../styles/HomePage.css';
import api from '../services/api';

const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [searchCity, setSearchCity] = useState('');
  const [searchDate, setSearchDate] = useState('');

  useEffect(() => {
    fetchUpcomingEvents();
  }, []);

  const fetchUpcomingEvents = async () => {
    try {
      const response = await api.get('/events/upcoming');
      setEvents(response.data);
    } catch (err) {
      console.error('Error loading events');
    }
  };

  const handleSearch = async () => {
    try {
      const params = {};
      if (searchCity) params.city = searchCity;
      if (searchDate) params.date = searchDate;
      
      const response = await api.get('/events/search', { params });
      setEvents(response.data);
    } catch (err) {
      console.error('Search error');
    }
  };

  const features = [
    { title: 'Easy Booking', description: 'Quick & Simple Reservations', icon: '📅' },
    { title: 'Secure Payments', description: 'Safe & Reliable Transactions', icon: '🔒' },
    { title: 'Instant Alerts', description: 'Email & SMS Notifications', icon: '📱' },
    { title: '24/7 Support', description: 'We\'re There to Help', icon: '🛟' }
  ];

  return (
    <div className="home-page">
      <Navbar />
      
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            Discover & Book <span className="highlight">Amazing Events</span>!
          </h1>
          <p className="hero-subtitle">
            Explore concerts, festivals, workshops, and more.<br />
            Book your tickets in just a few clicks!
          </p>
          
          <div className="search-container">
            <div className="search-box">
              <div className="search-header">
                <input 
                  type="text" 
                  placeholder="Search Events..."
                  className="search-input"
                />
              </div>
              
              <div className="search-filters">
                <div className="filter-group">
                  <label>Select City</label>
                  <select 
                    value={searchCity} 
                    onChange={(e) => setSearchCity(e.target.value)}
                    className="filter-select"
                  >
                    <option value="">All Cities</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Pune">Pune</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Ahmedabad">Ahmedabad</option>
                    <option value="Jaipur">Jaipur</option>
                    <option value="Kochi">Kochi</option>
                  </select>
                </div>
                
                <div className="filter-group">
                  <label>Select Date</label>
                  <input 
                    type="date" 
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                    className="filter-select"
                  />
                </div>
                
                <button onClick={handleSearch} className="search-btn">
                  <span className="search-icon">🔍</span>
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="wave-container">
          <svg 
            className="wave" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
          >
            <path 
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              className="shape-fill"
            ></path>
          </svg>
        </div>
      </section>

      <section className="events-section">
        <div className="section-header">
          <div className="line"></div>
          <h2>Upcoming Events</h2>
          <div className="line"></div>
        </div>
        
        <div className="events-grid">
          {events.length > 0 ? (
            events.map(event => (
              <EventCard key={event._id || event.title} event={event} />
            ))
          ) : (
            <div className="no-events">
              <p>No upcoming events found</p>
            </div>
          )}
        </div>
      </section>

      <section className="features-section">
        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
