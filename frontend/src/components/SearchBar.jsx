// components/SearchBar.jsx
import { useState, useEffect } from 'react';
import { debounce } from '../utils/helpers';
import './SearchBar.css';

const SearchBar = ({ 
  onSearch, 
  placeholder = 'Search...', 
  delay = 500,
  initialValue = '' 
}) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);
  const [isSearching, setIsSearching] = useState(false);

  // Create debounced search function
  useEffect(() => {
    const debouncedSearch = debounce((term) => {
      setIsSearching(true);
      onSearch(term);
      setTimeout(() => setIsSearching(false), 300);
    }, delay);

    if (searchTerm || searchTerm === '') {
      debouncedSearch(searchTerm);
    }
  }, [searchTerm, onSearch, delay]);

  const handleClear = () => {
    setSearchTerm('');
  };

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <svg 
          className="search-icon" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
          />
        </svg>
        
        <input
          type="text"
          className="search-input"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        {searchTerm && (
          <button 
            className="search-clear" 
            onClick={handleClear}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
        
        {isSearching && (
          <div className="search-spinner">
            <div className="spinner-small">
              <div className="spinner-circle"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Advanced Search with Filters
export const AdvancedSearchBar = ({ 
  onSearch, 
  filters = [],
  placeholder = 'Search...' 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({});
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = () => {
    onSearch({
      query: searchTerm,
      filters: selectedFilters
    });
  };

  useEffect(() => {
    const debouncedSearch = debounce(() => {
      handleSearch();
    }, 500);

    debouncedSearch();
  }, [searchTerm, selectedFilters]);

  const handleFilterChange = (filterKey, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterKey]: value
    }));
  };

  return (
    <div className="advanced-search-bar">
      <div className="search-input-wrapper">
        <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        
        <input
          type="text"
          className="search-input"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        {filters.length > 0 && (
          <button 
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </button>
        )}
      </div>

      {showFilters && filters.length > 0 && (
        <div className="filters-panel">
          {filters.map((filter) => (
            <div key={filter.key} className="filter-group">
              <label className="filter-label">{filter.label}</label>
              <select
                className="filter-select"
                value={selectedFilters[filter.key] || ''}
                onChange={(e) => handleFilterChange(filter.key, e.target.value)}
              >
                <option value="">All</option>
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;