import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart, Phone, Calendar, Star, CheckCircle2, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import ServiceIcon from '../components/ServiceIcon';
import { PropertySkeleton, ProSkeleton } from '../components/SkeletonCard';
import { SERVICE_CATEGORIES, INITIAL_PROPERTIES, INITIAL_PROS } from '../data/zaidaatData';
import { POPULAR_CITY_NAMES } from '../data/indiaLocations';
import { normalizeProperty, normalizePro } from '../utils/normalize';

export default function HomePage({
  selectedCity,
  onSelectCity,
  savedIds,
  onToggleSave,
  onOpenModal,
}) {
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [pros, setPros] = useState(INITIAL_PROS);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    setLoadingData(true);
    const cityParam = selectedCity !== 'All India' ? `?city=${encodeURIComponent(selectedCity)}` : '';
    Promise.all([
      fetch(`/api/properties${cityParam}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          const list = data?.properties || data?.items;
          if (Array.isArray(list) && list.length > 0) {
            setProperties(list.map(normalizeProperty));
          } else {
            setProperties(INITIAL_PROPERTIES.map(normalizeProperty));
          }
        })
        .catch(() => setProperties(INITIAL_PROPERTIES.map(normalizeProperty))),
      fetch(`/api/professionals${cityParam}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          const list = data?.professionals || data?.pros;
          if (Array.isArray(list) && list.length > 0) {
            setPros(list.map(normalizePro));
          } else {
            setPros(INITIAL_PROS.map(normalizePro));
          }
        })
        .catch(() => setPros(INITIAL_PROS.map(normalizePro))),
    ]).finally(() => setLoadingData(false));
  }, [selectedCity]);

  const topServices = SERVICE_CATEGORIES.slice(0, 8);
  const featuredProperties = properties.slice(0, 3).map(normalizeProperty);
  const featuredPros = pros.slice(0, 3).map(normalizePro);

  return (
    <>
      <Hero selectedCity={selectedCity} onSelectCity={onSelectCity} />

      {/* Popular Cities Strip */}
      <section style={{ padding: '20px 0 8px' }}>
        <div className="container">
          <div
            className="no-scrollbar"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              overflowX: 'auto',
              paddingBottom: '4px',
            }}
          >
            <span
              style={{
                fontSize: '0.84rem',
                fontWeight: 600,
                color: 'var(--text-light)',
                whiteSpace: 'nowrap',
                marginRight: '4px',
              }}
            >
              Cities:
            </span>
            {POPULAR_CITY_NAMES.map((city) => {
              const active = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => onSelectCity(city)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: active ? '1px solid var(--text-main)' : '1px solid var(--border)',
                    background: active ? 'var(--text-main)' : '#FFFFFF',
                    color: active ? '#FFFFFF' : 'var(--text-main)',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top 8 Services -> Links to /services */}
      <section style={{ padding: '36px 0 56px' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '16px',
              marginBottom: '22px',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.55rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                Home &amp; property services
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginTop: '2px' }}>
                22+ specialized property &amp; home services across India.
              </p>
            </div>

            <Link to="/services" className="btn btn-outline" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
              View all 22 services <ArrowRight size={14} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '16px',
            }}
          >
            {topServices.map((service) => (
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
                  padding: '18px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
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
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '2px' }}>
                    {service.name}
                  </h3>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {service.shortDesc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties -> Links to /buy */}
      <section
        style={{
          padding: '56px 0',
          background: 'var(--bg-subtle)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '16px',
              marginBottom: '22px',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.55rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                Featured properties · {selectedCity}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginTop: '2px' }}>
                Verified homes, plots, and rentals across India.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <Link to="/buy" className="btn btn-outline" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
                All Buy <ArrowRight size={14} />
              </Link>
              <Link to="/rent" className="btn btn-outline" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
                All Rent <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '20px',
            }}
          >
            {loadingData
              ? [1, 2, 3].map((n) => <PropertySkeleton key={n} />)
              : featuredProperties.map((prop) => {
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
                    <div style={{ fontSize: '1.22rem', fontWeight: 700 }}>{prop.price}</div>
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
                      {prop.phone ? (
                        <a href={`tel:${String(prop.phone).replace(/\s+/g, '')}`} className="btn btn-outline" style={{ padding: '9px 14px', fontSize: '0.85rem' }}>
                          <Phone size={14} />
                          <span>Call</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Local Pros -> Links to /pros */}
      <section style={{ padding: '56px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '16px',
              marginBottom: '22px',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.55rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                Verified local professionals
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginTop: '2px' }}>
                Call directly or request a quote.
              </p>
            </div>
            <Link to="/pros" className="btn btn-outline" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
              Browse all pros <ArrowRight size={14} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '20px',
            }}
          >
            {loadingData
              ? [1, 2, 3].map((n) => <ProSkeleton key={n} />)
              : featuredPros.map((pro) => (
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
                      <span style={{ color: 'var(--text-light)' }}>· {pro.experience}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                  {pro.phone ? (
                    <a href={`tel:${String(pro.phone).replace(/\s+/g, '')}`} className="btn btn-outline" style={{ flex: 1, padding: '9px 12px', fontSize: '0.85rem' }}>
                      <Phone size={14} />
                      <span>Call</span>
                    </a>
                  ) : null}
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
        </div>
      </section>

      {/* Quote Strip -> Links to /get-quotes */}
      <section style={{ padding: '0 0 64px' }}>
        <div className="container">
          <div
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '32px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '4px' }}>
                Need a custom quote for renovation, painting, or construction?
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Share your requirement once and get callbacks from 3–5 verified local pros.
              </p>
            </div>
            <Link to="/get-quotes" className="btn btn-primary" style={{ padding: '12px 22px', fontSize: '0.92rem' }}>
              Get Free Quotes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
