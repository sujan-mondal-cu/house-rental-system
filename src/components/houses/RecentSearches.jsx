import React, { useEffect, useState } from 'react';

/**
 * RecentSearches
 * Props:
 *  - storageKey (string) optional, defaults to 'recent_location_searches'
 *  - onSelect(value) called when a recent item is clicked
 */
export default function RecentSearches({ storageKey = 'recent_location_searches', onSelect }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      setItems(raw ? JSON.parse(raw) : []);
    } catch (e) {
      setItems([]);
    }
  }, [storageKey]);

  function clearAll() {
    localStorage.removeItem(storageKey);
    setItems([]);
  }

  return (
    <div className="recent-searches">
      {items.length === 0 ? (
        <p style={{ margin: 0, color: '#6b7280' }}>No recent searches</p>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong>Recent searches</strong>
            <button className="btn" onClick={clearAll} style={{ fontSize: 12 }}>Clear</button>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {items.map((it, i) => (
              <button key={i} className="chip" onClick={() => onSelect && onSelect(it)}>{it}</button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
