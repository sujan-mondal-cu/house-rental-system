import React, { useMemo, useState } from 'react';
import { properties as allProperties } from '../../data';
import SearchBar from './SearchBar';
import FilterSelect from './FilterSelect';
import PropertiesGrid from './PropertiesGrid';
import SliderControls from './SliderControls';

export default function Houses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [showAll, setShowAll] = useState(false); // ✅ NEW: toggle for "See more"

  // collect property types
  const propertyTypes = useMemo(() => {
    const types = ['all'];
    allProperties.forEach((p) => {
      if (!types.includes(p.type)) types.push(p.type);
    });
    return types;
  }, []);

  // filter by search + type
  const filtered = useMemo(() => {
    return allProperties.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filter === 'all' || p.type === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filter]);

  // slider setup
  const cardsPerView = 3;
  const totalSlides = Math.max(1, Math.ceil(filtered.length / cardsPerView));
  function next() {
    setIndex((i) => Math.min(i + 1, totalSlides - 1));
  }
  function prev() {
    setIndex((i) => Math.max(i - 1, 0));
  }

  // ✅ when showAll=true show everything; else paginate
  const visible = showAll
    ? filtered
    : filtered.slice(index * cardsPerView, index * cardsPerView + cardsPerView);

  const remainingCount = Math.max(0, filtered.length - visible.length);

  return (
    <section id="houses" className="houses">
      <div className="container">
        <h2>
          Houses For <span>Rent</span>
        </h2>

        {/* Search & filter */}
        <div
          className="search-section"
          style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 18 }}
        >
          <SearchBar
            value={searchTerm}
            onChange={(v) => {
              setSearchTerm(v);
              setIndex(0);
              setShowAll(false);
            }}
            onClear={() => {
              setSearchTerm('');
              setIndex(0);
              setShowAll(false);
            }}
          />
          <FilterSelect
            types={propertyTypes}
            value={filter}
            onChange={(v) => {
              setFilter(v);
              setIndex(0);
              setShowAll(false);
            }}
          />
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <p style={{ marginTop: 24 }}>No properties found.</p>
        ) : (
          <>
            {/* Slider row */}
            <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
              {!showAll && (
                <SliderControls
                  onPrev={prev}
                  onNext={next}
                  showPrev={index > 0}
                  showNext={index < totalSlides - 1}
                />
              )}
              <div style={{ flex: 1 }}>
                <PropertiesGrid properties={visible} />
              </div>
            </div>

            {/* ✅ See more / Show less button */}
            {filtered.length > cardsPerView && (
              <div
                style={{
                  marginTop: 16,
                  textAlign: 'center',
                }}
              >
                <button
                  className="btn-see-more"
                  onClick={() => setShowAll((prev) => !prev)}
                  style={{
                    background: 'transparent',
                    border: '1px solid #cbd5e1',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                  }}
                >
                  {showAll
                    ? 'Show less'
                    : `See more${remainingCount ? ` (${remainingCount} more)` : ''}`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
