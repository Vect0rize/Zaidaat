import React from 'react';

export function PropertySkeleton() {
  return (
    <div
      className="market-card"
      style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
    >
      <div className="skeleton" style={{ height: '205px', borderRadius: 0 }} />
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="skeleton" style={{ height: '24px', width: '42%' }} />
        <div className="skeleton" style={{ height: '18px', width: '82%' }} />
        <div className="skeleton" style={{ height: '14px', width: '64%' }} />
        <div className="skeleton" style={{ height: '14px', width: '74%' }} />
        <div style={{ display: 'flex', gap: '8px', paddingTop: '10px' }}>
          <div className="skeleton" style={{ height: '38px', flex: 1, borderRadius: '10px' }} />
          <div className="skeleton" style={{ height: '38px', width: '82px', borderRadius: '10px' }} />
        </div>
      </div>
    </div>
  );
}

export function ProSkeleton() {
  return (
    <div
      className="market-card"
      style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}
    >
      <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
        <div className="skeleton" style={{ width: '54px', height: '54px', borderRadius: '10px', flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="skeleton" style={{ height: '16px', width: '70%' }} />
          <div className="skeleton" style={{ height: '14px', width: '85%' }} />
          <div className="skeleton" style={{ height: '12px', width: '45%' }} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
        <div className="skeleton" style={{ height: '38px', flex: 1, borderRadius: '10px' }} />
        <div className="skeleton" style={{ height: '38px', flex: 1.4, borderRadius: '10px' }} />
      </div>
    </div>
  );
}

export function QuoteSkeleton() {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div className="skeleton" style={{ height: '14px', width: '40%' }} />
        <div className="skeleton" style={{ height: '14px', width: '25%' }} />
      </div>
      <div className="skeleton" style={{ height: '16px', width: '88%' }} />
    </div>
  );
}
