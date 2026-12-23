export function formatInrPrice(rawPrice, intent = 'Buy') {
  if (typeof rawPrice === 'string') return rawPrice;
  const num = Number(rawPrice);
  if (!Number.isFinite(num) || num <= 0) return 'Price on Request';
  if (intent.toLowerCase() === 'rent') {
    return `₹${num.toLocaleString('en-IN')} / mo`;
  }
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
  }
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(1).replace(/\.0$/, '')} Lakh`;
  }
  return `₹${num.toLocaleString('en-IN')}`;
}

function titleCase(str) {
  if (!str) return '';
  return String(str)
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function normalizeProperty(p) {
  if (!p) return null;
  const rawIntent = p.intent || p.listingPurpose || 'Buy';
  const intent = titleCase(rawIntent);
  const type = titleCase(p.type || p.propertyType || 'Property');
  const firstImgObj = Array.isArray(p.images) ? p.images.find((i) => i?.isPrimary) || p.images[0] : null;
  const image =
    p.image ||
    (typeof firstImgObj === 'string' ? firstImgObj : firstImgObj?.url) ||
    '/images/apartment-complex.jpg';

  const specsParts = p.specs
    ? [p.specs]
    : [
        p.bedrooms ? `${p.bedrooms} BHK` : null,
        p.areaSqft ? `${Number(p.areaSqft).toLocaleString('en-IN')} sq.ft` : null,
        p.possessionStatus ? titleCase(p.possessionStatus) : null,
      ].filter(Boolean);

  return {
    id: p.id,
    title: p.title || 'Verified Property',
    intent,
    type,
    state: p.state || 'India',
    city: p.city || 'India',
    locality: p.locality ? `${p.locality}${p.city && !String(p.locality).includes(p.city) ? `, ${p.city}` : ''}` : p.city || 'India',
    price: formatInrPrice(p.price, intent),
    rera: p.rera || (p.reraId ? `RERA ${p.reraId}` : 'Verified'),
    specs: specsParts.join(' · ') || 'Ready to Move',
    image,
    phone: p.phone || p.contactPhone || '',
  };
}

export function normalizePro(pro) {
  if (!pro) return null;
  const portfolioImg = Array.isArray(pro.portfolioPreview) ? pro.portfolioPreview[0]?.imageUrl : null;
  const area =
    pro.area ||
    (Array.isArray(pro.localities) && pro.localities.length > 0 ? pro.localities.slice(0, 3).join(', ') : pro.city || 'Local Area');

  return {
    id: pro.id,
    name: pro.name || pro.displayName || 'Verified Professional',
    trade: pro.trade || pro.categoryName || 'Property Specialist',
    city: pro.city || 'India',
    state: pro.state || 'India',
    area,
    rating: pro.rating || pro.ratingAvg || 4.8,
    reviews: pro.reviews ?? pro.reviewCount ?? 12,
    experience: pro.experience || (pro.experienceYears ? `${pro.experienceYears} yrs exp` : 'Experienced'),
    image: pro.image || pro.profilePhotoUrl || portfolioImg || '/images/service-pro.jpg',
    phone: pro.phone || '',
  };
}
