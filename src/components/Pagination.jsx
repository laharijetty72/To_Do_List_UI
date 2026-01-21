import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const canGoPrevious = currentPage > 1;
    const canGoNext = currentPage < totalPages;

    return (
        <div className="pagination">
            <button
                className="btn-icon"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={!canGoPrevious}
                title="Previous page"
            >
                ←
            </button>

            <div className="pagination-info">
                Page <span className="current-page">{currentPage}</span> of {totalPages}
            </div>

            <button
                className="btn-icon"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={!canGoNext}
                title="Next page"
            >
                →
            </button>
        </div>
    );
};

export default Pagination;
