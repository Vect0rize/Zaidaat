import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Heart, Phone, Calendar, Search } from 'lucide-react';
import { PropertySkeleton } from '../components/SkeletonCard';
import { INDIA_STATES_AND_CITIES } from '../data/indiaLocations';
import { INITIAL_PROPERTIES } from '../data/zaidaatData';

export default function PropertiesPage({
  defaultIntent = 'All',
  defaultState = 'All States',
  title,
  subtitle,
  selectedCity,
  onSelectCity,
  savedIds,
  onToggleSave,
  onOpenModal,
}) {
  const [searchParams] = useSearchParams();
  const [stateFilter, setStateFilter] = useState(defaultState);
  const [typeFilter, setTypeFilter] = useState('All');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const activeCity = searchParams.get('city') || selectedCity;

  useEffect(() => {
    setStateFilter(defaultState);
  }, [defaultState]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (defaultIntent !== 'All') params.set('intent', defaultIntent);
    if (activeCity && activeCity !== 'All India') params.set('city', activeCity);
    if (stateFilter && stateFilter !== 'All States') params.set('state', stateFilter);
    if (typeFilter !== 'All') params.set('type', typeFilter);
    if (query.trim()) params.set('q', query.trim());

    fetch(`/api/properties?${params.toString()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const list = data?.properties || data?.items;
        if (Array.isArray(list) && list.length > 0) {
          setProperties(list);
        } else {
          const fallback = INITIAL_PROPERTIES.filter((p) => {
            if (defaultIntent !== 'All' && p.intent.toLowerCase() !== defaultIntent.toLowerCase()) return false;
            if (activeCity && activeCity !== 'All India' && p.city.toLowerCase() !== activeCity.toLowerCase()) return false;
            if (stateFilter && stateFilter !== 'All States' && p.state?.toLowerCase() !== stateFilter.toLowerCase()) return false;
            if (typeFilter !== 'All' && !p.type.toLowerCase().includes(typeFilter.toLowerCase())) return false;
            if (query.trim()) {
              const needle = query.toLowerCase();
              return p.title.toLowerCase().includes(needle) || p.locality.toLowerCase().includes(needle) || p.city.toLowerCase().includes(needle);
            }
            return true;
          });
          setProperties(fallback);
        }
      })
      .catch(() => setProperties(INITIAL_PROPERTIES))
      .finally(() => setLoading(false));
  }, [defaultIntent, activeCity, stateFilter, typeFilter, query]);

  return (
    <div style={{ padding: '36px 0 64px', background: 'var(--bg-subtle)', minHeight: '75vh' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '16px',
            marginBottom: '24px',
          }}
        >
          <div>
            <h1 style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
              {title}
            </h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>{subtitle}</p>
          </div>
          <Link to="/post-property" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.88rem' }}>
            + Post Your Property Free
          </Link>
        </div>

        {/* Filter Bar */}
        <div
          style={{
            background: '#fff',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '14px',
            marginBottom: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            alignItems: 'center',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="field-group" style={{ flex: 1, minWidth: '200px', background: 'var(--bg-subtle)' }}>
            <Search size={15} color="#6B7280" style={{ flexShrink: 0 }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search locality, project, or city..."
            />
          </div>

          <select
            className="clean-select"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            style={{ width: 'auto', minWidth: '180px', fontWeight: 600 }}
          >
            <option value="All States">All 28 States &amp; 8 UTs</option>
            {INDIA_STATES_AND_CITIES.map((s) => (
              <option key={s.state} value={s.state}>
                {s.state}
              </option>
            ))}
          </select>

          <select
            className="clean-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            style={{ width: 'auto', minWidth: '170px', fontWeight: 600 }}
          >
            {[
              'All',
              'Flat',
              'Independent House',
              'Builder Floor',
              'Villa',
              'Cottage',
              'Studio',
              'Penthouse',
              'Duplex',
              'Plot',
              'Farmhouse',
              'Homestay',
              'Agricultural',
              'Commercial',
              'Shop',
              'Office',
              'Hotel',
              'Warehouse',
            ].map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All Property Types' : t}
              </option>
            ))}
          </select>

          {(activeCity !== 'All India' || stateFilter !== 'All States' || typeFilter !== 'All' || query) && (
            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: '9px 14px', fontSize: '0.84rem' }}
              onClick={() => {
                onSelectCity('All India');
                setStateFilter('All States');
                setTypeFilter('All');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          )}
        </div>

        {loading ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '20px',
            }}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <PropertySkeleton key={n} />
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div
            style={{
              background: '#fff',
              border: '1px solid var(--border)',
              borderRadius: '14px',
              padding: '48px 20px',
              textAlign: 'center',
            }}
          >
            <p style={{ fontWeight: 600, marginBottom: '12px' }}>
              No properties found for these filters yet.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '10px 18px' }}
              onClick={() => {
                onSelectCity('All India');
                setStateFilter('All States');
                setTypeFilter('All');
                setQuery('');
              }}
            >
              Show All India Properties
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '20px',
            }}
          >
            {properties.map((prop) => {
              const isSaved = savedIds.includes(prop.id);
              return (
                <article
                  key={prop.id}
                  className="market-card"
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ position: 'relative', height: '205px', overflow: 'hidden' }}>
                    <img
                      className="card-photo"
                      src={prop.image}
                      alt={prop.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: 'rgba(17, 24, 39, 0.85)',
                        color: '#fff',
                        fontSize: '0.74rem',
                        fontWeight: 600,
                      }}
                    >
                      {prop.intent} · {prop.type}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(prop.id)}
                      aria-label="Save property"
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        width: '34px',
                        height: '34px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'rgba(255,255,255,0.92)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Heart size={16} color={isSaved ? '#D9480F' : '#4B5563'} fill={isSaved ? '#D9480F' : 'none'} />
                    </button>
                  </div>

                  <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span style={{ fontSize: '1.22rem', fontWeight: 700 }}>{prop.price}</span>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--teal)' }}>
                        {prop.rera}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{prop.title}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      <MapPin size={14} color="#D9480F" />
                      <span>{prop.locality}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>{prop.specs}</div>

                    <div style={{ marginTop: 'auto', paddingTop: '14px', display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className="btn btn-primary"
                        style={{ flex: 1, padding: '9px 12px', fontSize: '0.85rem' }}
                        onClick={() =>
                          onOpenModal({
                            mode: 'visit',
                            title: `Book Site Visit · ${prop.city}`,
                            subtitle: `${prop.title} (${prop.price})`,
                            prefill: `Interested in visiting ${prop.title} in ${prop.locality}`,
                          })
                        }
                      >
                        <Calendar size={14} />
                        <span>Book Visit</span>
                      </button>
                      <a href={`tel:${prop.phone.replace(/\s+/g, '')}`} className="btn btn-outline" style={{ padding: '9px 14px', fontSize: '0.85rem' }}>
                        <Phone size={14} />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
