import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/Pagination.css';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = [];
  
  for (let i = 0; i < totalPages; i++) {
    pages.push(i);
  }

  const visiblePages = pages.filter(page => {
    if (totalPages <= 7) return true;
    if (page === 0 || page === totalPages - 1) return true;
    if (page >= currentPage - 1 && page <= currentPage + 1) return true;
    return false;
  });

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0}
      >
        <ChevronLeft size={20} />
      </button>

      {visiblePages.map((page, index) => {
        if (index > 0 && visiblePages[index - 1] !== page - 1) {
          return (
            <React.Fragment key={`ellipsis-${page}`}>
              <span className="pagination-ellipsis">...</span>
              <button
                className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                onClick={() => onPageChange(page)}
              >
                {page + 1}
              </button>
            </React.Fragment>
          );
        }
        
        return (
          <button
            key={page}
            className={`pagination-number ${currentPage === page ? 'active' : ''}`}
            onClick={() => onPageChange(page)}
          >
            {page + 1}
          </button>
        );
      })}

      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages - 1}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;