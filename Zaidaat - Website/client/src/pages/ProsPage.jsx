import React, { useEffect, useState } from 'react';
import { Phone, Star, CheckCircle2, Search } from 'lucide-react';
import CityPicker from '../components/CityPicker';
import { ProSkeleton } from '../components/SkeletonCard';
import { INITIAL_PROS } from '../data/zaidaatData';

export default function ProsPage({ selectedCity, onSelectCity, onOpenModal }) {
  const [query, setQuery] = useState('');
  const [pros, setPros] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (selectedCity && selectedCity !== 'All India') params.set('city', selectedCity);
    if (query.trim()) params.set('q', query.trim());

    fetch(`/api/pros?${params.toString()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.pros) && data.pros.length > 0) {
          setPros(data.pros);
        } else {
          const fallback = INITIAL_PROS.filter((pro) => {
            if (selectedCity && selectedCity !== 'All India' && pro.city.toLowerCase() !== selectedCity.toLowerCase()) return false;
            if (query.trim()) {
              const needle = query.toLowerCase();
              return pro.name.toLowerCase().includes(needle) || pro.trade.toLowerCase().includes(needle) || pro.city.toLowerCase().includes(needle);
            }
            return true;
          });
          setPros(fallback);
        }
      })
      .catch(() => setPros(INITIAL_PROS))
      .finally(() => setLoading(false));
  }, [selectedCity, query]);

  return (
    <div style={{ padding: '36px 0 64px', background: 'var(--bg-subtle)', minHeight: '75vh' }}>
      <div className="container">
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Verified Local Professionals
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
            Call directly or request a quote from contractors, architects, electricians, and painters.
          </p>
        </div>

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
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="field-group" style={{ flex: 1, minWidth: '200px', background: 'var(--bg-subtle)' }}>
            <Search size={15} color="#6B7280" style={{ flexShrink: 0 }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search contractor, architect, painter, borewell..."
            />
          </div>

          <CityPicker
            value={selectedCity}
            onChange={onSelectCity}
            includeAllIndia
            minWidth="195px"
          />
        </div>

        {loading ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '20px',
            }}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <ProSkeleton key={n} />
            ))}
          </div>
        ) : pros.length === 0 ? (
          <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '14px', padding: '40px 20px', textAlign: 'center' }}>
            <p style={{ fontWeight: 600, marginBottom: '12px' }}>No pros matched that filter.</p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '10px 18px' }}
              onClick={() => {
                onSelectCity('All India');
                setQuery('');
              }}
            >
              Show All Pros
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '20px',
            }}
          >
            {pros.map((pro) => (
              <div
                key={pro.id}
                className="market-card"
                style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <img
                    src={pro.image}
                    alt={pro.name}
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '10px',
                      objectFit: 'cover',
                      border: '1px solid var(--border)',
                    }}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <h3 style={{ fontSize: '0.98rem', fontWeight: 700 }}>{pro.name}</h3>
                      <CheckCircle2 size={14} color="#0F766E" />
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {pro.trade} · {pro.city}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '3px', fontSize: '0.8rem', fontWeight: 600 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={12} fill="#F59E0B" color="#F59E0B" />
                        {pro.rating} ({pro.reviews})
                      </span>
                      <span style={{ color: 'var(--teal)' }}>· Verified Pro</span>
                    </div>
                  </div>
                </div>

                <div style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>
                  Covers: {pro.area} · {pro.experience}
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                  <a href={`tel:${pro.phone.replace(/\s+/g, '')}`} className="btn btn-outline" style={{ flex: 1, padding: '9px 12px', fontSize: '0.85rem' }}>
                    <Phone size={14} />
                    <span>Call</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ flex: 1.4, padding: '9px 14px', fontSize: '0.85rem' }}
                    onClick={() =>
                      onOpenModal({
                        mode: 'quote',
                        title: `Get Quote from ${pro.name}`,
                        subtitle: `${pro.trade} in ${pro.city}`,
                      })
                    }
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
