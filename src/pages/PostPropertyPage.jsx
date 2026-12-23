import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Upload, X } from 'lucide-react';
import { INDIA_STATES_AND_CITIES } from '../data/indiaLocations';

const RESIDENTIAL_TYPES = [
  'Flat / Apartment',
  'Independent House',
  'Independent / Builder Floor',
  'Villa / Cottage',
  'Studio Apartment / 1 RK',
  'Penthouse',
  'Duplex',
  'Residential Plot / Land',
  'Farmhouse / Orchard',
  'Homestay / Eco-Stay',
  'Hill / Valley View Plot',
  'Agricultural / Farm Land',
];

const COMMERCIAL_TYPES = [
  'Shop / Showroom',
  'Office Space',
  'Commercial Plot / Land',
  'Hotel / Resort / Guest House',
  'Warehouse / Godown',
  'Industrial Building / Shed',
  'Co-working Space',
];

const AMENITIES_LIST = [
  'Car Parking',
  'Power Backup',
  '24x7 Water Supply',
  'Lift',
  'Gated Security',
  'Garden / Lawn',
  'Scenic / Mountain View',
  'Modular Kitchen',
  'Wi-Fi / Fiber Ready',
  'Corner / Main Road Touch',
  'Borewell / Submersible',
  'Solar Water Heater',
];

export default function PostPropertyPage() {
  const [posterRole, setPosterRole] = useState('Owner');
  const [intent, setIntent] = useState('Buy');
  const [category, setCategory] = useState('Residential');
  const [type, setType] = useState('Flat / Apartment');

  const [stateName, setStateName] = useState('Delhi NCR');
  const [city, setCity] = useState('New Delhi');
  const [locality, setLocality] = useState('');
  const [pincode, setPincode] = useState('');

  const [title, setTitle] = useState('');
  const [bhk, setBhk] = useState('3 BHK');
  const [bathrooms, setBathrooms] = useState('2');
  const [balconies, setBalconies] = useState('1');
  const [area, setArea] = useState('');
  const [areaUnit, setAreaUnit] = useState('sq.ft');
  const [furnishing, setFurnishing] = useState('Semi-Furnished');
  const [availability, setAvailability] = useState('Ready to Move');
  const [facing, setFacing] = useState('East');
  const [floorInfo, setFloorInfo] = useState('');
  const [ownership, setOwnership] = useState('Freehold');

  const [price, setPrice] = useState('');
  const [negotiable, setNegotiable] = useState(true);
  const [amenities, setAmenities] = useState(['Car Parking', '24x7 Water Supply']);
  const [description, setDescription] = useState('');

  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [photos, setPhotos] = useState([]);
  const fileInputRef = useRef(null);

  const [submitting, setSubmitting] = useState(false);
  const [createdProp, setCreatedProp] = useState(null);
  const [error, setError] = useState('');

  const stateObj =
    INDIA_STATES_AND_CITIES.find((s) => s.state === stateName) ||
    INDIA_STATES_AND_CITIES[0];

  const handleStateChange = (newState) => {
    setStateName(newState);
    const match = INDIA_STATES_AND_CITIES.find((s) => s.state === newState);
    if (match && match.cities.length > 0) {
      setCity(match.cities[0]);
    }
  };

  const handleCategoryChange = (newCat) => {
    setCategory(newCat);
    setType(newCat === 'Residential' ? RESIDENTIAL_TYPES[0] : COMMERCIAL_TYPES[0]);
  };

  const toggleAmenity = (item) => {
    setAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handlePhotoFiles = (fileList) => {
    const files = Array.from(fileList || []).slice(0, 6 - photos.length);
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => [...prev.slice(0, 5), { name: file.name, dataUrl: reader.result }]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const specsParts = [
        category === 'Residential' && !type.includes('Plot') ? bhk : null,
        area ? `${area} ${areaUnit}` : null,
        furnishing,
        availability,
      ].filter(Boolean);

      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          type,
          category,
          intent,
          posterRole,
          state: stateName,
          city,
          locality: locality ? `${locality}, ${city}` : city,
          pincode,
          bhk,
          bathrooms,
          balconies,
          area,
          areaUnit,
          furnishing,
          availability,
          facing,
          floorInfo,
          ownership,
          price,
          negotiable,
          amenities,
          description,
          contactName,
          phone,
          email,
          images: photos.map((p) => p.dataUrl),
          specs: specsParts.join(' · '),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not publish property');
      setCreatedProp(data.property);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const typeOptions = category === 'Residential' ? RESIDENTIAL_TYPES : COMMERCIAL_TYPES;

  return (
    <div style={{ padding: '40px 0 64px', background: 'var(--bg-subtle)', minHeight: '75vh' }}>
      <div className="container" style={{ maxWidth: '820px' }}>
        <h1 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '6px' }}>
          Post Your Property Free
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          List residential homes, plots, hill cottages, homestays, or commercial spaces across India.
        </p>

        <div
          style={{
            background: '#fff',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            padding: '28px',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {createdProp ? (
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
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '6px' }}>
                Property Published Live!
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                <strong>{createdProp.title}</strong> in <strong>{createdProp.locality}</strong> is now live on Zaidaat.
              </p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <Link
                  to={createdProp.intent === 'Rent' ? '/rent' : '/buy'}
                  className="btn btn-primary"
                  style={{ padding: '10px 20px' }}
                >
                  View Live Listing
                </Link>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '10px 18px' }}
                  onClick={() => {
                    setCreatedProp(null);
                    setTitle('');
                    setPrice('');
                    setLocality('');
                    setArea('');
                    setDescription('');
                    setPhotos([]);
                  }}
                >
                  Post Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {error && (
                <div style={{ background: '#FEF2F2', color: '#B91C1C', padding: '10px 12px', borderRadius: '8px', fontSize: '0.86rem' }}>
                  {error}
                </div>
              )}

              {/* Section 1: Basic Classification */}
              <div>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border)' }}>
                  1. Listing Type &amp; Category
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      You are
                    </label>
                    <select className="clean-select" value={posterRole} onChange={(e) => setPosterRole(e.target.value)}>
                      <option value="Owner">Property Owner</option>
                      <option value="Builder">Builder / Developer</option>
                      <option value="Broker">Advisor / Agent</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Listing For
                    </label>
                    <select className="clean-select" value={intent} onChange={(e) => setIntent(e.target.value)}>
                      <option value="Buy">Sell (For Sale)</option>
                      <option value="Rent">Rent / Lease</option>
                      <option value="PG / Homestay">PG / Homestay</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Category
                    </label>
                    <select className="clean-select" value={category} onChange={(e) => handleCategoryChange(e.target.value)}>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Property Type
                    </label>
                    <select className="clean-select" value={type} onChange={(e) => setType(e.target.value)}>
                      {typeOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Location */}
              <div>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border)' }}>
                  2. Property Location
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      State / UT
                    </label>
                    <select className="clean-select" value={stateName} onChange={(e) => handleStateChange(e.target.value)}>
                      {INDIA_STATES_AND_CITIES.map((s) => (
                        <option key={s.state} value={s.state}>{s.state}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      City / Town
                    </label>
                    <select className="clean-select" value={city} onChange={(e) => setCity(e.target.value)}>
                      {stateObj.cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Locality / Landmark
                    </label>
                    <input
                      required
                      type="text"
                      className="clean-input"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      placeholder="Sector, Road, or Colony"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      PIN Code (Optional)
                    </label>
                    <input
                      type="text"
                      className="clean-input"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="6-digit PIN"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Specifications & Dimensions */}
              <div>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border)' }}>
                  3. Property Specifications
                </h2>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                    Property Title
                  </label>
                  <input
                    required
                    type="text"
                    className="clean-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. 3 BHK Park-Facing Apartment or 200 Sq.Yd Corner Plot"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Configuration
                    </label>
                    <select className="clean-select" value={bhk} onChange={(e) => setBhk(e.target.value)}>
                      {['1 RK / Studio', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK', 'Plot / Open Space'].map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Bathrooms
                    </label>
                    <select className="clean-select" value={bathrooms} onChange={(e) => setBathrooms(e.target.value)}>
                      {['1', '2', '3', '4+', 'None (Plot)'].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Balconies
                    </label>
                    <select className="clean-select" value={balconies} onChange={(e) => setBalconies(e.target.value)}>
                      {['0', '1', '2', '3+'].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Area Size
                    </label>
                    <input
                      required
                      type="text"
                      className="clean-input"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. 1650"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Area Unit
                    </label>
                    <select className="clean-select" value={areaUnit} onChange={(e) => setAreaUnit(e.target.value)}>
                      <option value="sq.ft">sq.ft</option>
                      <option value="sq.yd (Gaj)">sq.yd (Gaj)</option>
                      <option value="sq.m">sq.m</option>
                      <option value="Nali">Nali</option>
                      <option value="Bigha">Bigha</option>
                      <option value="Acre">Acre</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Furnishing
                    </label>
                    <select className="clean-select" value={furnishing} onChange={(e) => setFurnishing(e.target.value)}>
                      <option value="Unfurnished">Unfurnished</option>
                      <option value="Semi-Furnished">Semi-Furnished</option>
                      <option value="Fully Furnished">Fully Furnished</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Possession
                    </label>
                    <select className="clean-select" value={availability} onChange={(e) => setAvailability(e.target.value)}>
                      <option value="Ready to Move">Ready to Move</option>
                      <option value="Under Construction">Under Construction</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Facing
                    </label>
                    <select className="clean-select" value={facing} onChange={(e) => setFacing(e.target.value)}>
                      {['East', 'North', 'North-East', 'West', 'South', 'Corner / Two-Side Open'].map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Ownership / Approval
                    </label>
                    <select className="clean-select" value={ownership} onChange={(e) => setOwnership(e.target.value)}>
                      <option value="Freehold">Freehold</option>
                      <option value="Leasehold">Leasehold</option>
                      <option value="RERA Approved">RERA Approved</option>
                      <option value="Power of Attorney">Power of Attorney</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Floor Details (Optional)
                    </label>
                    <input
                      type="text"
                      className="clean-input"
                      value={floorInfo}
                      onChange={(e) => setFloorInfo(e.target.value)}
                      placeholder="e.g. 2nd of 4 floors"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Amenities */}
              <div>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border)' }}>
                  4. Amenities &amp; Features
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {AMENITIES_LIST.map((item) => {
                    const selected = amenities.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleAmenity(item)}
                        style={{
                          padding: '7px 12px',
                          borderRadius: '8px',
                          border: selected ? '1px solid var(--brand)' : '1px solid var(--border)',
                          background: selected ? 'var(--brand-soft)' : '#fff',
                          color: selected ? 'var(--brand)' : 'var(--text-main)',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {selected ? `✓ ${item}` : item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 5: Price & Description */}
              <div>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border)' }}>
                  5. Pricing &amp; Description
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '14px', alignItems: 'end', marginBottom: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Expected {intent === 'Rent' ? 'Monthly Rent' : 'Price'}
                    </label>
                    <input
                      required
                      type="text"
                      className="clean-input"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder={intent === 'Rent' ? 'e.g. ₹28,000 / mo' : 'e.g. ₹85 Lakh'}
                    />
                  </div>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', fontWeight: 600, height: '42px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={negotiable}
                      onChange={(e) => setNegotiable(e.target.checked)}
                    />
                    Price Negotiable
                  </label>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                    Description (Optional)
                  </label>
                  <textarea
                    rows={3}
                    className="clean-input"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Mention nearby schools, hospitals, road width, or scenic views..."
                    style={{ resize: 'vertical' }}
                  />
                </div>
              </div>

              {/* Section 5.5: Property Photos Upload */}
              <div>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border)' }}>
                  6. Property Photos (Up to 6)
                </h2>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handlePhotoFiles(e.dataTransfer.files);
                  }}
                  style={{
                    border: '2px dashed var(--border)',
                    borderRadius: '10px',
                    padding: '24px 16px',
                    textAlign: 'center',
                    background: 'var(--bg-subtle)',
                    cursor: 'pointer',
                  }}
                >
                  <Upload size={22} color="#D9480F" style={{ margin: '0 auto 8px' }} />
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                    Click to upload or drag &amp; drop photos
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '2px' }}>
                    JPG, PNG, or WebP (max 6 photos, 5 MB each)
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    multiple
                    style={{ display: 'none' }}
                    onChange={(e) => handlePhotoFiles(e.target.files)}
                  />
                </div>

                {photos.length > 0 && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
                      gap: '10px',
                      marginTop: '12px',
                    }}
                  >
                    {photos.map((photo, idx) => (
                      <div
                        key={`${photo.name}-${idx}`}
                        style={{
                          position: 'relative',
                          height: '86px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <img
                          src={photo.dataUrl}
                          alt={photo.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        {idx === 0 && (
                          <span
                            style={{
                              position: 'absolute',
                              bottom: '4px',
                              left: '4px',
                              background: 'rgba(17, 24, 39, 0.85)',
                              color: '#fff',
                              fontSize: '0.68rem',
                              fontWeight: 700,
                              padding: '2px 6px',
                              borderRadius: '4px',
                            }}
                          >
                            Cover
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => removePhoto(idx)}
                          aria-label="Remove photo"
                          style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            width: '22px',
                            height: '22px',
                            borderRadius: '9999px',
                            border: 'none',
                            background: 'rgba(17, 24, 39, 0.8)',
                            color: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Section 6: Contact Details */}
              <div>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border)' }}>
                  7. Contact Details
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Contact Name
                    </label>
                    <input
                      required
                      type="text"
                      className="clean-input"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Phone / WhatsApp
                    </label>
                    <input
                      required
                      type="tel"
                      className="clean-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '5px' }}>
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      className="clean-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                style={{ padding: '13px 22px', fontSize: '0.96rem' }}
              >
                {submitting ? 'Publishing...' : 'Publish Property Free'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
