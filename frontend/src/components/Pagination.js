import React from 'react';
import '../styles/Pagination.css';

const Pagination = ({ currentPage, totalPages, totalEvents, onPageChange, isLoading }) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * 6 + 1;
  const endItem = Math.min(currentPage * 6, totalEvents);

  return (
    <div className="pagination">
      <div className="pagination-info">
        Showing {startItem} - {endItem} of {totalEvents} Events
      </div>
      
      <div className="pagination-controls">
        <button 
          className={`pagination-btn prev ${currentPage === 1 ? 'disabled' : ''}`}
          onClick={handlePrevious}
          disabled={currentPage === 1 || isLoading}
        >
          ← Previous
        </button>
        
        <div className="page-numbers">
          {[...Array(totalPages)].map((_, index) => {
            const page = index + 1;
            if (
              page === 1 ||
              page === totalPages ||
              (page >= currentPage - 1 && page <= currentPage + 1)
            ) {
              return (
                <button
                  key={page}
                  className={`page-number ${currentPage === page ? 'active' : ''}`}
                  onClick={() => onPageChange(page)}
                  disabled={isLoading}
                >
                  {page}
                </button>
              );
            }
            if (page === currentPage - 2 || page === currentPage + 2) {
              return <span key={page} className="page-dots">...</span>;
            }
            return null;
          })}
        </div>
        
        <button 
          className={`pagination-btn next ${currentPage === totalPages ? 'disabled' : ''}`}
          onClick={handleNext}
          disabled={currentPage === totalPages || isLoading}
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Pagination;