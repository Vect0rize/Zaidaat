import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import CityPicker from './CityPicker';

export default function Hero({ selectedCity, onSelectCity }) {
  const [activeTab, setActiveTab] = useState('Buy');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const tabs = [
    { id: 'Buy', label: 'Buy' },
    { id: 'Rent', label: 'Rent' },
    { id: 'Services', label: 'Book a Service' },
  ];

  const placeholders = {
    Buy: 'Search locality, 3 BHK flat, plot, or villa...',
    Rent: 'Search furnished home, flat, or shop for rent...',
    Services: 'What do you need? e.g. Painter, Plumber, Solar, Borewell...',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCity && selectedCity !== 'All India') params.set('city', selectedCity);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    const qs = params.toString() ? `?${params.toString()}` : '';

    if (activeTab === 'Services') {
      navigate(`/services${qs}`);
    } else if (activeTab === 'Rent') {
      navigate(`/rent${qs}`);
    } else {
      navigate(`/buy${qs}`);
    }
  };

  return (
    <section
      style={{
        padding: '44px 0 36px',
        background: 'var(--bg-subtle)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 'clamp(1.95rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.16,
              letterSpacing: '-0.025em',
              color: 'var(--text-main)',
              marginBottom: '12px',
            }}
          >
            Buy or rent property, and hire trusted home pros across India.
          </h1>

          <p
            style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              marginBottom: '24px',
              maxWidth: '510px',
            }}
          >
            Properties across all 28 Indian states &amp; 8 Union Territories — plus
            verified contractors, plumbers, electricians, and home specialists.
          </p>

          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid var(--border)',
              borderRadius: '14px',
              padding: '10px',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: '4px',
                paddingBottom: '8px',
                borderBottom: '1px solid var(--border)',
                marginBottom: '10px',
              }}
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '8px',
                      border: 'none',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: isActive ? 'var(--text-main)' : 'transparent',
                      color: isActive ? '#FFFFFF' : 'var(--text-muted)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                alignItems: 'center',
              }}
            >
              <CityPicker
                value={selectedCity}
                onChange={onSelectCity}
                includeAllIndia
                background="var(--bg-subtle)"
                minWidth="185px"
              />

              <div className="field-group" style={{ flex: 1, minWidth: '180px', background: 'var(--bg-subtle)' }}>
                <Search size={15} color="#6B7280" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={placeholders[activeTab]}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ padding: '11px 20px', fontSize: '0.9rem', height: '42px' }}
              >
                Search
              </button>
            </form>
          </div>
        </div>

        <div
          style={{
            borderRadius: '16px',
            overflow: 'hidden',
            height: '340px',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <img
            src="/images/hero-villa.jpg"
            alt="Residential villa property"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>
    </section>
  );
}
