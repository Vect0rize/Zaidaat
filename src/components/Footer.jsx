import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

export default function Footer({ onSelectCity }) {
  return (
    <footer
      style={{
        background: '#111827',
        color: '#D1D5DB',
        padding: '44px 0 24px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
            paddingBottom: '28px',
            borderBottom: '1px solid #374151',
          }}
        >
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
              ZAI<span style={{ color: '#F97316' }}>DAAT</span>
            </div>
            <p style={{ fontSize: '0.86rem', color: '#9CA3AF', marginTop: '8px', maxWidth: '250px' }}>
              Properties across all 28 Indian states &amp; 8 UTs, plus 22+ home and construction services.
            </p>
            <div style={{ marginTop: '12px', fontSize: '0.85rem' }}>
              <a href="mailto:help@zaidaat.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#9CA3AF' }}>
                <Mail size={14} /> help@zaidaat.com
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.92rem', marginBottom: '10px' }}>
              Properties
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.85rem', color: '#9CA3AF' }}>
              <li><Link to="/buy">Buy Properties</Link></li>
              <li><Link to="/rent">Rent Homes &amp; Offices</Link></li>
              <li><Link to="/post-property">Post Property Free</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.92rem', marginBottom: '10px' }}>
              Services &amp; Pros
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.85rem', color: '#9CA3AF' }}>
              <li><Link to="/services">All 22 Home Services</Link></li>
              <li><Link to="/pros">Verified Local Pros</Link></li>
              <li><Link to="/get-quotes">Get Free Quotes</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.92rem', marginBottom: '10px' }}>
              Popular Cities
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.85rem', color: '#9CA3AF' }}>
              {['New Delhi', 'Mumbai', 'Bengaluru', 'Dehradun', 'Jaipur'].map((city) => (
                <li key={city}>
                  <Link to="/buy" onClick={() => onSelectCity(city)}>
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: '18px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.8rem',
            color: '#9CA3AF',
          }}
        >
          <span>© 2026 Zaidaat India</span>
          <span>All 28 States &amp; 8 Union Territories Covered</span>
        </div>
      </div>
    </footer>
  );
}
