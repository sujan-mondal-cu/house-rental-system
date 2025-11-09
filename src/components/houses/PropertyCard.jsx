import React from 'react';
import PropertyBadge from './PropertyBadge';

export default function PropertyCard({ property }) {
  return (
    <div className="property-card">
      <div className="property-image">
        <img src={property.image} alt={property.name} />
        <PropertyBadge text={property.type} />
      </div>
      <div className="property-info">
        <h3>{property.name}</h3>
        <div className="property-location"><i className="fas fa-map-marker-alt" /> <span>{property.location}</span></div>
        <p className="property-price">{property.price}</p>
      </div>
    </div>
  );
}
