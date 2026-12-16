import { useRef } from 'react';
import { Search, X } from 'lucide-react';
import '../styles/SearchBar.css';

function SearchBar({ value, onChange, onClear, resultsCount, totalCount }) {
  const inputRef = useRef(null);

  const handleClearClick = () => {
    onClear();
    inputRef.current?.focus();
  };

  const hasSearch = value.trim().length > 0;

  return (
    <div className="search-bar-wrapper">
      <div className="search-input-box">
        <label htmlFor="product-search" className="sr-only">
          Search for products
        </label>
        <Search
          size={18}
          strokeWidth={2}
          className="search-icon"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id="product-search"
          type="text"
          className="search-input"
          placeholder="Search for products..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete="off"
        />
        {value.length > 0 && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={handleClearClick}
            aria-label="Clear search"
          >
            <X size={16} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="search-results-meta" aria-live="polite">
        {hasSearch
          ? `Found ${resultsCount} of ${totalCount} ${
              totalCount === 1 ? 'product' : 'products'
            }`
          : `Showing ${resultsCount} of ${totalCount} ${
              totalCount === 1 ? 'product' : 'products'
            }`}
      </p>
    </div>
  );
}

export default SearchBar;
