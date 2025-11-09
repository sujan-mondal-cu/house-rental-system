import React from 'react';
export default function SliderControls({ onPrev, onNext, showPrev, showNext }) {
  return (
    <div className="slider-controls">
      {showPrev && <button className="slid_nav_btn prev-btn" onClick={onPrev} aria-label="Previous"><i className="fas fa-chevron-left" /></button>}
      {showNext && <button className="slid_nav_btn next-btn" onClick={onNext} aria-label="Next"><i className="fas fa-chevron-right" /></button>}
    </div>
  );
}
