import React, { useState, useEffect, useRef } from 'react';
import { MapPin, ChevronDown, Search, Check } from 'lucide-react';
import { INDIA_STATES_AND_CITIES } from '../data/indiaLocations';

const QUICK_CITIES = [
  'All India',
  'New Delhi',
  'Mumbai',
  'Bengaluru',
  'Dehradun',
  'Pune',
  'Hyderabad',
  'Jaipur',
];

export default function CityPicker({
  value,
  onChange,
  includeAllIndia = true,
  background = '#ffffff',
  minWidth = '185px',
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => searchRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [open]);

  const filteredGroups = INDIA_STATES_AND_CITIES.map((group) => ({
    ...group,
    cities: group.cities.filter(
      (c) =>
        !query.trim() ||
        c.toLowerCase().includes(query.toLowerCase()) ||
        group.state.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter((g) => g.cities.length > 0);

  const selectCity = (cityName) => {
    onChange(cityName);
    setOpen(false);
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', minWidth }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={{
          width: '100%',
          height: '42px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '0 12px',
          borderRadius: '8px',
          border: open ? '1px solid var(--brand)' : '1px solid var(--border)',
          background,
          boxShadow: open ? '0 0 0 3px rgba(217, 72, 15, 0.12)' : 'none',
          color: 'var(--text-main)',
          fontSize: '0.9rem',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          <MapPin size={15} color="#D9480F" style={{ flexShrink: 0 }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</span>
        </span>
        <ChevronDown
          size={15}
          color="#6B7280"
          style={{
            flexShrink: 0,
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.15s ease',
          }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            width: '340px',
            maxWidth: '90vw',
            background: '#FFFFFF',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 80,
            overflow: 'hidden',
          }}
        >
          {/* Sticky Search Header */}
          <div style={{ padding: '12px', borderBottom: '1px solid var(--border)', background: '#FFFFFF' }}>
            <div className="field-group" style={{ height: '38px', background: 'var(--bg-subtle)' }}>
              <Search size={14} color="#6B7280" style={{ flexShrink: 0 }} />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city or state..."
              />
            </div>

            {!query.trim() && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '10px' }}>
                {QUICK_CITIES.filter((c) => includeAllIndia || c !== 'All India').map((city) => {
                  const active = value === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => selectCity(city)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: active ? '1px solid var(--brand)' : '1px solid var(--border)',
                        background: active ? 'var(--brand-soft)' : 'var(--bg-subtle)',
                        color: active ? 'var(--brand)' : 'var(--text-main)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Scrollable States & Cities */}
          <div style={{ maxHeight: '270px', overflowY: 'auto', padding: '10px 12px' }}>
            {filteredGroups.length === 0 ? (
              <div style={{ padding: '18px 8px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-light)' }}>
                No matching city or state found.
              </div>
            ) : (
              filteredGroups.map((group) => (
                <div key={group.state} style={{ marginBottom: '12px' }}>
                  <div
                    style={{
                      fontSize: '0.71rem',
                      fontWeight: 700,
                      color: 'var(--text-light)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '5px',
                      paddingLeft: '4px',
                    }}
                  >
                    {group.state}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {group.cities.map((c) => {
                      const active = value === c;
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => selectCity(c)}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '7px 8px',
                            borderRadius: '6px',
                            border: 'none',
                            background: active ? 'var(--brand-soft)' : 'transparent',
                            color: active ? 'var(--brand)' : 'var(--text-main)',
                            fontSize: '0.86rem',
                            fontWeight: active ? 600 : 500,
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                          onMouseEnter={(e) => {
                            if (!active) e.currentTarget.style.background = 'var(--bg-subtle)';
                          }}
                          onMouseLeave={(e) => {
                            if (!active) e.currentTarget.style.background = 'transparent';
                          }}
                        >
                          <span>{c}</span>
                          {active && <Check size={14} color="#D9480F" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
