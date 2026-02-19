import React, { useState } from "react";
import "./SearchBar.css";

interface SearchBarProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

const QUICK_CITIES = [
  "תל אביב",
  "ירושלים",
  "חיפה",
  "אילת",
  "Be'er Sheva",
  "London",
  "New York",
  "Paris",
];

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading }) => {
  const [query, setQuery] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleChipClick = (city: string): void => {
    setQuery(city);
    onSearch(city);
  };

  return (
    <div className="search-wrapper">
      <form className="search-bar glass-card" onSubmit={handleSubmit}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="חפש עיר בעולם..."
          value={query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setQuery(e.target.value)
          }
          dir="auto"
        />
        <button
          className="btn-primary search-btn"
          type="submit"
          disabled={loading}
        >
          {loading ? <span className="spinner-sm" /> : "חפש"}
        </button>
      </form>
      <div className="quick-cities">
        {QUICK_CITIES.map((city) => (
          <button
            key={city}
            className="city-chip"
            onClick={() => handleChipClick(city)}
            type="button"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
