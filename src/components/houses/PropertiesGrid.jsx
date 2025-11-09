import React from 'react';
import PropertyCard from './PropertyCard';

export default function PropertiesGrid({ properties = [] }) {
  return (
    <div className="properties-grid">
      {properties.map(p => <PropertyCard property={p} key={p.id} />)}
    </div>
  );
}
