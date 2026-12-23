import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import CityPicker from '../components/CityPicker';
import { QuoteSkeleton } from '../components/SkeletonCard';
import { SERVICE_CATEGORIES } from '../data/zaidaatData';

export default function GetQuotesPage({ selectedCity }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(selectedCity === 'All India' ? 'New Delhi' : selectedCity);
  const [category, setCategory] = useState(SERVICE_CATEGORIES[0].name);
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedQuote, setSubmittedQuote] = useState(null);
  const [quotes, setQuotes] = useState([]);
  const [loadingQuotes, setLoadingQuotes] = useState(true);

  const loadQuotes = () => {
    setLoadingQuotes(true);
    fetch('/api/quotes')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.quotes)) {
          setQuotes(data.quotes);
        } else {
          setQuotes([
            {
              id: 'qt-1',
              city: 'Dehradun',
              category: 'Painters & Waterproofing',
              details: '2 BHK interior repainting + terrace damp proofing',
              budget: 'Open Budget',
            },
            {
              id: 'qt-2',
              city: 'Noida',
              category: 'Modular Kitchens',
              details: 'L-shaped acrylic modular kitchen with chimney setup',
              budget: 'Open Budget',
            },
          ]);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingQuotes(false));
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, city, category, budget, details }),
      });
      const data = await res.json().catch(() => ({}));
      const savedQuote = data.quote || {
        id: `qt-${Date.now()}`,
        name,
        phone,
        city,
        category,
        budget: budget || 'Open Budget',
        details,
      };
      setSubmittedQuote(savedQuote);
      setQuotes((prev) => [savedQuote, ...prev]);
      setDetails('');
      setBudget('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ padding: '40px 0 64px', background: 'var(--bg-subtle)', minHeight: '75vh' }}>
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px',
          alignItems: 'start',
        }}
      >
        {/* Form */}
        <div
          style={{
            background: '#fff',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            padding: '26px',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '6px' }}>
            Get Free Quotes
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '20px' }}>
            Tell us your property or renovation work once. Verified local pros will send estimates.
          </p>

          {submittedQuote ? (
            <div style={{ textAlign: 'center', padding: '18px 8px' }}>
              <CheckCircle2 size={34} color="#0F766E" style={{ margin: '0 auto 10px' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>
                Request Posted ({submittedQuote.id})
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
                Pros in <strong>{submittedQuote.city}</strong> for{' '}
                <strong>{submittedQuote.category}</strong> will contact {submittedQuote.phone}.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: '10px 18px' }}
                onClick={() => setSubmittedQuote(null)}
              >
                Post Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Meera Bisht"
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border)' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Phone
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border)' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    City
                  </label>
                  <CityPicker
                    value={city}
                    onChange={setCity}
                    includeAllIndia={false}
                    minWidth="100%"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Service Needed
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border)' }}
                  >
                    {SERVICE_CATEGORIES.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Estimated Budget (Optional)
                </label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. ₹40,000"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Work Details
                </label>
                <textarea
                  required
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe area size, locality, and timeline..."
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border)', resize: 'none' }}
                />
              </div>

              <button type="submit" disabled={submitting} className="btn btn-primary" style={{ padding: '12px 18px' }}>
                {submitting ? 'Submitting...' : 'Submit & Get Free Quotes'}
              </button>
            </form>
          )}
        </div>

        {/* Live Requests Feed */}
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '12px' }}>
            Recent Homeowner Requests
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {loadingQuotes
              ? [1, 2, 3].map((n) => <QuoteSkeleton key={n} />)
              : quotes.map((qt) => (
              <div
                key={qt.id}
                style={{
                  background: '#fff',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '16px',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)' }}>
                    {qt.category}
                  </span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-light)' }}>
                    {qt.city} · {qt.budget}
                  </span>
                </div>
                <p style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  {qt.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
