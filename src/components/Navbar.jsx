import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, ChevronDown, Menu, X, Search } from 'lucide-react';
import { INDIA_STATES_AND_CITIES } from '../data/indiaLocations';

export default function Navbar({ selectedCity, onSelectCity }) {
  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const [cityFilter, setCityFilter] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCityMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredStates = INDIA_STATES_AND_CITIES.map((group) => ({
    ...group,
    cities: group.cities.filter(
      (c) =>
        !cityFilter.trim() ||
        c.toLowerCase().includes(cityFilter.toLowerCase()) ||
        group.state.toLowerCase().includes(cityFilter.toLowerCase())
    ),
  })).filter((g) => g.cities.length > 0);

  const navLinkStyle = ({ isActive }) => ({
    fontSize: '0.9rem',
    fontWeight: isActive ? 700 : 500,
    color: isActive ? 'var(--brand)' : 'var(--text-muted)',
  });

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--border)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
      }}
    >
      <div
        className="container"
        style={{
          height: '68px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        {/* Brand + Pan-India Location Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <Link
            to="/"
            style={{
              fontWeight: 800,
              fontSize: '1.35rem',
              letterSpacing: '-0.03em',
              color: 'var(--text-main)',
            }}
          >
            ZAI<span style={{ color: 'var(--brand)' }}>DAAT</span>
          </Link>

          <div ref={dropdownRef} style={{ position: 'relative' }} className="desktop-only">
            <button
              type="button"
              onClick={() => setCityMenuOpen((o) => !o)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '8px',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-main)',
                cursor: 'pointer',
              }}
            >
              <MapPin size={14} color="#D9480F" />
              <span>{selectedCity}</span>
              <ChevronDown size={14} color="#6B7280" />
            </button>

            {cityMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  left: 0,
                  width: '360px',
                  maxHeight: '420px',
                  overflowY: 'auto',
                  background: '#FFFFFF',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  boxShadow: 'var(--shadow-lg)',
                  padding: '14px',
                  zIndex: 60,
                }}
              >
                <div className="field-group" style={{ marginBottom: '10px', background: 'var(--bg-subtle)' }}>
                  <Search size={14} color="#6B7280" />
                  <input
                    type="text"
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    placeholder="Search any state or city in India..."
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectCity('All India');
                    setCityMenuOpen(false);
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    background: selectedCity === 'All India' ? 'var(--text-main)' : '#fff',
                    color: selectedCity === 'All India' ? '#fff' : 'var(--brand)',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    marginBottom: '12px',
                  }}
                >
                  All India (28 States &amp; 8 UTs)
                </button>

                {filteredStates.map((group) => (
                  <div key={group.state} style={{ marginBottom: '12px' }}>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--text-light)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        marginBottom: '6px',
                      }}
                    >
                      {group.state}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {group.cities.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => {
                            onSelectCity(c);
                            setCityMenuOpen(false);
                          }}
                          style={{
                            padding: '4px 9px',
                            borderRadius: '6px',
                            border: '1px solid var(--border)',
                            background: selectedCity === c ? 'var(--text-main)' : '#fff',
                            color: selectedCity === c ? '#fff' : 'var(--text-main)',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                          }}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pan-India Navigation Links */}
        <nav
          className="desktop-only"
          style={{ display: 'flex', alignItems: 'center', gap: '24px' }}
        >
          <NavLink to="/buy" style={navLinkStyle}>
            Buy
          </NavLink>
          <NavLink to="/rent" style={navLinkStyle}>
            Rent
          </NavLink>
          <NavLink to="/services" style={navLinkStyle}>
            Home Services
          </NavLink>
          <NavLink to="/pros" style={navLinkStyle}>
            Local Pros
          </NavLink>
          <NavLink to="/get-quotes" style={navLinkStyle}>
            Get Quotes
          </NavLink>
        </nav>

        {/* Primary CTA */}
        <div className="desktop-only">
          <Link
            to="/post-property"
            className="btn btn-primary"
            style={{ padding: '9px 16px', fontSize: '0.86rem' }}
          >
            Post Property Free
          </Link>
        </div>

        <button
          type="button"
          className="mobile-only"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle Menu"
          style={{
            background: '#fff',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '7px',
            cursor: 'pointer',
          }}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          className="mobile-only"
          style={{
            background: '#fff',
            borderTop: '1px solid var(--border)',
            padding: '16px 20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <Link to="/buy" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>
            Buy Property
          </Link>
          <Link to="/rent" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>
            Rent Home
          </Link>
          <Link to="/services" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>
            Home Services
          </Link>
          <Link to="/pros" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>
            Local Pros
          </Link>
          <Link to="/get-quotes" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600 }}>
            Get Free Quotes
          </Link>
          <Link
            to="/post-property"
            onClick={() => setMobileMenuOpen(false)}
            className="btn btn-primary"
            style={{ padding: '10px 16px' }}
          >
            Post Property Free
          </Link>
        </div>
      )}
    </header>
  );
}
