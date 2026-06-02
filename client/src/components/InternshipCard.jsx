// client/src/components/InternshipCard.jsx

import React from 'react';
import { Link } from 'react-router-dom';

// InternshipCard component expects an 'internship' object as a prop
const InternshipCard = ({ internship }) => {
  // Destructure internship properties for cleaner code
  const { _id, title, company, stipend, duration, location } = internship;

  return (
    <div className="internship-card">
      {/* 1. Title and Company Details */}
      <div>
        <h3 className="card-title">{title}</h3>
        <p className="card-company">{company}</p>

        {/* 2. Metadata details (Location, Duration, Stipend) */}
        <div className="card-meta">
          <span>📍 {location}</span>
          <span>⏱️ {duration}</span>
          <span>💰 ₹{stipend.toLocaleString()}/month</span>
        </div>
      </div>

      {/* 3. Action button linking to details page */}
      <div style={{ marginTop: '1.5rem' }}>
        <Link to={`/internships/${_id}`} className="btn btn-outline btn-block">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default InternshipCard;
