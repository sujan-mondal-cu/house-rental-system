import React from 'react';
export default function StatsGrid(){
  return (
    <div className="stats-grid" style={{display:'flex',gap:12}}>
      <div className="stat-item"><h3>10+</h3><p>Years of Excellence</p></div>
      <div className="stat-item"><h3>500+</h3><p>Properties Listed</p></div>
    </div>
  );
}
