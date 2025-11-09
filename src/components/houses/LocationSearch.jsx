import React, { useState, useEffect, useRef } from 'react';

export default function LocationSearch({
  properties = [],
  onSelect,
  placeholder = 'Search by city, neighborhood, or landmark...',
  value = ''   // new prop: current selected locationFilter
}) {
  const [input, setInput] = useState(value || '');
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const ref = useRef(null);

  // sync when parent passes a value (e.g. recent search clicked)
  useEffect(() => {
    setInput(value || '');
  }, [value]);

  // build location pool from properties
  const locationPool = React.useMemo(() => {
    const setLoc = new Set();
    properties.forEach(p => {
      if (p.location) {
        p.location.split(',').map(s => s.trim()).forEach(tok => tok && setLoc.add(tok));
      }
    });
    return Array.from(setLoc);
  }, [properties]);

  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  useEffect(() => {
    if (!input.trim()) { setSuggestions([]); return; }
    const q = input.trim().toLowerCase();
    const prefix = [], contains = [];
    for (const loc of locationPool) {
      const low = loc.toLowerCase();
      if (low.startsWith(q)) prefix.push(loc);
      else if (low.includes(q)) contains.push(loc);
    }
    setSuggestions([...prefix, ...contains].slice(0, 8));
  }, [input, locationPool]);

  function handleSelect(loc) {
    setInput(loc);
    setOpen(false);
    if (onSelect) onSelect(loc); // notify parent immediately
  }

  function handleSubmit(e) {
    e.preventDefault();
    const val = input.trim();
    if (!val) return;
    if (onSelect) onSelect(val);
    setOpen(false);
  }

  return (
    <div className="location-search" ref={ref} style={{ position: 'relative' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          aria-label="Search by location"
          className="location-input"
          placeholder={placeholder}
          value={input}
          onChange={(e) => { setInput(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          style={{ flex: 1 }}
        />
        <button className="btn btn-primary" type="submit">Search</button>
      </form>

      {open && suggestions.length > 0 && (
        <ul className="loc-suggestions" role="listbox">
          {suggestions.map((s) => (
            <li key={s} role="option" onClick={() => handleSelect(s)} className="loc-suggestion-item">
              <strong>{s}</strong>
              <span className="loc-suggestion-meta"> — {properties.filter(p => p.location && p.location.includes(s)).length} properties</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

