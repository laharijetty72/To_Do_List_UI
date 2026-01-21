import React from 'react';

const FilterTabs = ({ activeFilter, onFilterChange, stats }) => {
    return (
        <div className="filter-tabs">
            <button
                className={`filter-tab ${activeFilter === 'pending' ? 'active' : ''}`}
                onClick={() => onFilterChange('pending')}
            >
                Pending
                <span className="count">{stats.pending}</span>
            </button>
            <button
                className={`filter-tab ${activeFilter === 'completed' ? 'active' : ''}`}
                onClick={() => onFilterChange('completed')}
            >
                Completed
                <span className="count">{stats.completed}</span>
            </button>
        </div>
    );
};

export default FilterTabs;
