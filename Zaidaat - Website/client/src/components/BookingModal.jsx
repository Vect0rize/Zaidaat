import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Phone, ChevronDown } from 'lucide-react';
import CityPicker from './CityPicker';

export default function BookingModal({ modalData, selectedCity, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(
    selectedCity === 'All India' ? 'New Delhi' : selectedCity
  );
  const [slot, setSlot] = useState('Tomorrow · 10:00 AM – 1:00 PM');
  const [notes, setNotes] = useState(modalData?.prefill || '');
  const [submitting, setSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);
  const [error, setError] = useState('');

  if (!modalData) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          city,
          slot,
          serviceOrProperty: modalData.title,
          notes,
        }),
      });
      const data = await res.json().catch(() => ({}));
      setBookingResult(
        data.booking || {
          id: `bk-${Date.now()}`,
          name,
          phone,
          city,
          slot,
          serviceOrProperty: modalData.title,
        }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 24, 39, 0.55)',
        backdropFilter: 'blur(3px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: '16px',
          maxWidth: '470px',
          width: '100%',
          padding: '26px',
          position: 'relative',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        {!bookingResult ? (
          <>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px', paddingRight: '30px' }}>
              {modalData.title}
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
              {modalData.subtitle}
            </p>

            {error && (
              <div
                style={{
                  background: '#FEF2F2',
                  color: '#B91C1C',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  fontSize: '0.84rem',
                  marginBottom: '12px',
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  className="clean-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Phone / WhatsApp
                  </label>
                  <div className="field-group">
                    <Phone size={14} color="#6B7280" style={{ flexShrink: 0 }} />
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile"
                    />
                  </div>
                </div>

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
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Preferred Slot
                </label>
                <div className="field-group">
                  <Calendar size={14} color="#0F766E" style={{ flexShrink: 0 }} />
                  <select value={slot} onChange={(e) => setSlot(e.target.value)}>
                    <option>Today · Within 2 Hours</option>
                    <option>Tomorrow · 10:00 AM – 1:00 PM</option>
                    <option>Tomorrow · 2:00 PM – 6:00 PM</option>
                    <option>This Weekend</option>
                  </select>
                  <ChevronDown size={14} color="#6B7280" style={{ flexShrink: 0, pointerEvents: 'none' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Details
                </label>
                <textarea
                  rows={2}
                  className="clean-input"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe what you need..."
                  style={{ resize: 'none' }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                style={{ padding: '12px 18px', fontSize: '0.92rem', marginTop: '4px' }}
              >
                {submitting ? 'Confirming...' : 'Confirm Request'}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '16px 8px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '9999px',
                background: '#ECFDF5',
                color: '#0F766E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 14px',
              }}
            >
              <CheckCircle2 size={28} />
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>
              Request Confirmed ({bookingResult.id})
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: '8px 0 20px' }}>
              Saved for <strong>{bookingResult.name}</strong> in <strong>{bookingResult.city}</strong>{' '}
              ({bookingResult.slot}). We will contact <strong>{bookingResult.phone}</strong> shortly.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '10px 22px' }}
              onClick={onClose}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
