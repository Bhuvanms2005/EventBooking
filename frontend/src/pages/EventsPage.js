import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import FilterSidebar from '../components/FilterSidebar';
import Pagination from '../components/Pagination';
import '../styles/EventsPage.css';
import api from '../services/api';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);
  
  const [filters, setFilters] = useState({
    search: '',
    city: 'All',
    category: 'All',
    startDate: '',
    endDate: '',
    page: 1
  });

  const [pagination, setPagination] = useState({
    totalEvents: 0,
    totalPages: 1
  });

  useEffect(() => {
    fetchEvents();
    fetchCategories();
  }, [filters.page]);

  const fetchEvents = async () => {
    setIsLoading(true);
    try {
      const params = {
        page: filters.page,
        limit: 6
      };
      
      if (filters.search) params.search = filters.search;
      if (filters.city !== 'All') params.city = filters.city;
      if (filters.category !== 'All') params.category = filters.category;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;
      
      const response = await api.get('/events/list', { params });
      
      if (response.data.success) {
        setEvents(response.data.events);
        setPagination({
          totalEvents: response.data.totalEvents,
          totalPages: response.data.totalPages
        });
      }
    } catch (err) {
      console.error('Failed to fetch events');
    } finally {
      setIsLoading(false);
      setIsApplyingFilters(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/events/categories');
      if (response.data.success) {
        setCategories(response.data.categories);
      }
    } catch (err) {
      console.error('Failed to fetch categories');
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleApplyFilters = () => {
    setIsApplyingFilters(true);
    setFilters(prev => ({ ...prev, page: 1 }));
    fetchEvents();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    handleApplyFilters();
  };

  const handleCategoryPillClick = (category) => {
    setFilters(prev => ({ ...prev, category, page: 1 }));
    setIsApplyingFilters(true);
    setTimeout(() => {
      fetchEvents();
    }, 100);
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  const categoryPills = ['All', ...categories];

  return (
    <div className="events-listing-page">
      <Navbar />
      
      <section className="hero-section">
        <div className="hero-background">
          <div className="dots-pattern"></div>
          <div className="stars-pattern"></div>
          <div className="clouds-pattern"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">Events Listing</h1>
          <p className="hero-subtitle">Discover and book amazing events across India</p>
        </div>
      </section>

      <section className="search-section">
        <div className="search-container">
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-group">
              <input
                type="text"
                placeholder="Search events, performers, or venues..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="search-input"
                disabled={isApplyingFilters}
              />
              <button 
                type="submit" 
                className="search-btn"
                disabled={isApplyingFilters}
              >
                <span className="search-icon">🔍</span>
                Search
              </button>
            </div>
            
            <div className="filter-dropdowns">
              <select 
                value={filters.city}
                onChange={(e) => setFilters(prev => ({ ...prev, city: e.target.value }))}
                className="filter-dropdown"
                disabled={isApplyingFilters}
              >
                <option value="All">All Cities</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Chennai">Chennai</option>
                <option value="Kolkata">Kolkata</option>
                <option value="Pune">Pune</option>
                <option value="Jaipur">Jaipur</option>
                <option value="Ahmedabad">Ahmedabad</option>
              </select>
              
              <select 
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                className="filter-dropdown"
                disabled={isApplyingFilters}
              >
                <option value="All">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
                className="filter-dropdown date-input"
                placeholder="Select Date"
                disabled={isApplyingFilters}
              />
              
              <button 
                type="button" 
                className="all-filters-btn"
                onClick={handleApplyFilters}
                disabled={isApplyingFilters}
              >
                <span className="filter-icon">⚙️</span>
                All Filters
              </button>
            </div>
          </form>
          
          <div className="category-pills-container">
            <div className="category-pills">
              {categoryPills.map(cat => (
                <button 
                  key={cat}
                  className={`category-pill ${filters.category === cat ? 'active' : ''}`}
                  onClick={() => handleCategoryPillClick(cat)}
                  disabled={isApplyingFilters}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="main-container">
        <div className="content-grid">
          <aside className="sidebar">
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              categories={categories}
              onApplyFilters={handleApplyFilters}
              isLoading={isApplyingFilters}
            />
          </aside>
          
          <main className="events-main">
            <div className="events-header">
              <h2 className="events-title">All Events</h2>
              <div className="events-count">
                {isLoading ? 'Loading...' : `${pagination.totalEvents} events found`}
              </div>
            </div>
            
            {isLoading ? (
              <div className="loading-skeleton">
                {[...Array(6)].map((_, index) => (
                  <div key={index} className="event-skeleton">
                    <div className="skeleton-image"></div>
                    <div className="skeleton-content">
                      <div className="skeleton-line"></div>
                      <div className="skeleton-line short"></div>
                      <div className="skeleton-line medium"></div>
                      <div className="skeleton-button"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : events.length > 0 ? (
              <>
                <div className="events-grid">
                  {events.map(event => (
                    <EventCard key={event._id} event={event} />
                  ))}
                </div>
                
                <Pagination
                  currentPage={filters.page}
                  totalPages={pagination.totalPages}
                  totalEvents={pagination.totalEvents}
                  onPageChange={handlePageChange}
                  isLoading={isApplyingFilters}
                />
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📅</div>
                <h3 className="empty-state-title">No Events Found</h3>
                <p className="empty-state-message">
                  Try adjusting your search or filters to find more events.
                </p>
                <button 
                  className="empty-state-btn"
                  onClick={() => {
                    setFilters({
                      search: '',
                      city: 'All',
                      category: 'All',
                      startDate: '',
                      endDate: '',
                      page: 1
                    });
                    handleApplyFilters();
                  }}
                  disabled={isApplyingFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;