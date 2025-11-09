import React from 'react';
export default function FilterSelect({ types, value, onChange }) {
  return (
    <select className="search-filter" value={value} onChange={e => onChange(e.target.value)}>
      {types.map(t => <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>)}
    </select>
  );
}
