import React from 'react';

export default function SearchBar({ value, onChange, onClear }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <i className="fas fa-search search-icon" />
        <input
          className="search-input"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Search by name, location, or type..."
        />
        {value && <button className="clear-search" onClick={onClear}><i className="fas fa-times" /></button>}
      </div>
    </div>
  );
}
