import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import ServiceIcon from '../components/ServiceIcon';
import { SERVICE_CATEGORIES } from '../data/zaidaatData';

const CATEGORIES = [
  'All',
  'Construction & Finishing',
  'Repair & Maintenance',
  'Interiors & Woodwork',
  'Design & Legal',
  'Home Care & Shifting',
];

export default function ServicesPage({ onOpenModal }) {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const filtered = useMemo(() => {
    return SERVICE_CATEGORIES.filter((s) => {
      const catMatch = activeCategory === 'All' || s.category === activeCategory;
      const qMatch =
        !query.trim() ||
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
        s.popularTasks.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      return catMatch && qMatch;
    });
  }, [activeCategory, query]);

  return (
    <div style={{ padding: '36px 0 64px', minHeight: '75vh' }}>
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
              All 22 Property &amp; Home Services
            </h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
              Book verified technicians, contractors, designers, and legal specialists across India.
            </p>
          </div>
          <Link to="/get-quotes" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.88rem' }}>
            Get Custom Quotes
          </Link>
        </div>

        {/* Search & Category Filter */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '26px' }}>
          <div className="field-group" style={{ maxWidth: '420px' }}>
            <Search size={16} color="#6B7280" style={{ flexShrink: 0 }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search painter, borewell, solar, CCTV, packers..."
            />
          </div>

          <div className="no-scrollbar" style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: active ? '1px solid var(--text-main)' : '1px solid var(--border)',
                    background: active ? 'var(--text-main)' : '#fff',
                    color: active ? '#fff' : 'var(--text-main)',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {filtered.map((service) => (
            <div
              key={service.id}
              className="market-card"
              onClick={() =>
                onOpenModal({
                  mode: 'service',
                  title: `Book ${service.name}`,
                  subtitle: service.shortDesc,
                  prefill: service.popularTasks[0],
                })
              }
              style={{
                padding: '20px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: '#FFFFFF',
                    border: '1px solid var(--border)',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ServiceIcon name={service.icon} size={26} />
                </div>
                <div>
                  <h3 style={{ fontSize: '0.98rem', fontWeight: 700 }}>{service.name}</h3>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--teal)' }}>
                    {service.category}
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{service.shortDesc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
