import React from 'react';
import '../styles/FilterSidebar.css';

const FilterSidebar = ({ filters, onFilterChange, categories, onApplyFilters, isLoading }) => {
  const indianCities = [
    'All', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 
    'Chennai', 'Kolkata', 'Pune', 'Jaipur', 'Ahmedabad'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      [name]: value
    });
  };

  const handleCategoryChange = (category) => {
    onFilterChange({
      ...filters,
      category
    });
  };

  const handleCityChange = (city) => {
    onFilterChange({
      ...filters,
      city
    });
  };

  const handleClearFilters = () => {
    onFilterChange({
      search: '',
      city: 'All',
      category: 'All',
      startDate: '',
      endDate: ''
    });
  };

  return (
    <div className="filter-sidebar">
      <div className="filter-header">
        <h3 className="filter-title">Filter By</h3>
        <button 
          className="clear-filters-btn"
          onClick={handleClearFilters}
          disabled={isLoading}
        >
          Clear All
        </button>
      </div>

      <div className="filter-section">
        <h4 className="filter-section-title">Category</h4>
        <div className="filter-options">
          <label className={`filter-option ${filters.category === 'All' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="category"
              value="All"
              checked={filters.category === 'All'}
              onChange={() => handleCategoryChange('All')}
              className="filter-radio"
            />
            <span className="filter-option-text">All Categories</span>
          </label>
          {categories.map(category => (
            <label 
              key={category} 
              className={`filter-option ${filters.category === category ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="category"
                value={category}
                checked={filters.category === category}
                onChange={() => handleCategoryChange(category)}
                className="filter-radio"
              />
              <span className="filter-option-text">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-section-title">City</h4>
        <div className="filter-options">
          {indianCities.map(city => (
            <label 
              key={city} 
              className={`filter-option ${filters.city === city ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="city"
                value={city}
                checked={filters.city === city}
                onChange={() => handleCityChange(city)}
                className="filter-radio"
              />
              <span className="filter-option-text">{city}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-section-title">Date Range</h4>
        <div className="date-range">
          <div className="date-input-group">
            <label className="date-label">From</label>
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleInputChange}
              className="date-input"
              disabled={isLoading}
            />
          </div>
          <div className="date-input-group">
            <label className="date-label">To</label>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleInputChange}
              className="date-input"
              disabled={isLoading}
            />
          </div>
        </div>
      </div>

      <button 
        className="apply-filters-btn"
        onClick={onApplyFilters}
        disabled={isLoading}
      >
        {isLoading ? 'Applying...' : 'Apply Filters'}
      </button>
    </div>
  );
};

export default FilterSidebar;