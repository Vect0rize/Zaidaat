import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { INITIAL_PROPERTIES, INITIAL_PROS } from '../src/data/zaidaatData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const DB_PATH = path.join(DB_DIR, 'db.json');

function ensureDb() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const seed = {
      properties: INITIAL_PROPERTIES,
      pros: INITIAL_PROS,
      bookings: [],
      quotes: [
        {
          id: 'qt-1',
          name: 'Rohit Rawat',
          phone: '+91 98370 44120',
          city: 'Dehradun',
          category: 'Painters & Waterproofing',
          details: '2 BHK interior repainting + terrace damp proofing in Vasant Vihar',
          budget: '₹35,000',
          createdAt: new Date().toISOString(),
        },
        {
          id: 'qt-2',
          name: 'Ananya Verma',
          phone: '+91 98180 77210',
          city: 'Noida',
          category: 'Modular Kitchens',
          details: 'L-shaped acrylic modular kitchen with chimney setup in Sector 75',
          budget: '₹1,40,000',
          createdAt: new Date().toISOString(),
        },
      ],
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), 'utf-8');
  }
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

function saveBase64Images(images) {
  if (!Array.isArray(images)) return [];
  ensureDb();
  const savedUrls = [];
  images.slice(0, 6).forEach((dataUrl, idx) => {
    if (typeof dataUrl !== 'string') return;
    const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i);
    if (!match) return;
    const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 5 * 1024 * 1024) return;
    const filename = `prop-${Date.now()}-${idx}.${ext}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, filename), buffer);
    savedUrls.push(`/uploads/${filename}`);
  });
  return savedUrls;
}

app.get('/api/health', (_req, res) => {
  const db = readDb();
  res.json({
    ok: true,
    counts: {
      properties: db.properties.length,
      pros: db.pros.length,
      bookings: db.bookings.length,
      quotes: db.quotes.length,
    },
  });
});

app.get('/api/properties', (req, res) => {
  const { intent, city, state, type, q } = req.query;
  const db = readDb();
  const results = db.properties.filter((p) => {
    if (intent && intent !== 'All' && p.intent.toLowerCase() !== String(intent).toLowerCase()) {
      return false;
    }
    if (city && city !== 'All India' && p.city.toLowerCase() !== String(city).toLowerCase()) {
      return false;
    }
    if (state && state !== 'All States' && p.state?.toLowerCase() !== String(state).toLowerCase()) {
      return false;
    }
    if (type && type !== 'All' && p.type.toLowerCase() !== String(type).toLowerCase()) {
      return false;
    }
    if (q && String(q).trim()) {
      const needle = String(q).toLowerCase();
      return (
        p.title.toLowerCase().includes(needle) ||
        p.locality.toLowerCase().includes(needle) ||
        p.city.toLowerCase().includes(needle) ||
        p.type.toLowerCase().includes(needle)
      );
    }
    return true;
  });
  res.json({ properties: results });
});

app.post('/api/properties', (req, res) => {
  const {
    title,
    type,
    category,
    intent,
    posterRole,
    state,
    city,
    locality,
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
    specs,
    phone,
    email,
    images,
  } = req.body || {};
  if (!title || !city || !price || !phone) {
    return res.status(400).json({ error: 'Title, city, price, and phone are required.' });
  }
  const db = readDb();
  const uploadedUrls = saveBase64Images(images);
  const isHillOrPlot = String(type).includes('Villa') || String(type).includes('Plot') || String(type).includes('Land');
  const isCommercialOrCottage = String(type).includes('Cottage') || String(type).includes('Commercial') || String(type).includes('Shop') || String(type).includes('Office') || String(type).includes('Hotel');
  const fallbackImg = isHillOrPlot
    ? '/images/hero-villa.jpg'
    : isCommercialOrCottage
      ? '/images/interior-kitchen.jpg'
      : '/images/apartment-complex.jpg';
  const newProp = {
    id: `prop-${Date.now()}`,
    title: String(title).trim(),
    type: type || 'Flat',
    category: category || 'Residential',
    intent: intent || 'Buy',
    posterRole: posterRole || 'Owner',
    state: state || 'India',
    city: String(city).trim(),
    locality: locality ? String(locality).trim() : String(city).trim(),
    pincode: pincode ? String(pincode).trim() : '',
    bhk: bhk || '',
    bathrooms: bathrooms || '',
    balconies: balconies || '',
    area: area || '',
    areaUnit: areaUnit || 'sq.ft',
    furnishing: furnishing || '',
    availability: availability || 'Ready to Move',
    facing: facing || '',
    floorInfo: floorInfo || '',
    ownership: ownership || 'Freehold',
    price: String(price).trim(),
    negotiable: Boolean(negotiable),
    amenities: Array.isArray(amenities) ? amenities : [],
    description: description ? String(description).trim() : '',
    contactName: contactName ? String(contactName).trim() : '',
    email: email ? String(email).trim() : '',
    priceNote: intent === 'Rent' ? 'Direct Listing' : ownership || 'Verified Listing',
    specs: specs ? String(specs).trim() : 'Ready to Move',
    image: uploadedUrls[0] || fallbackImg,
    images: uploadedUrls.length > 0 ? uploadedUrls : [fallbackImg],
    rera: ownership || 'Owner Verified',
    phone: String(phone).trim(),
    createdAt: new Date().toISOString(),
  };
  db.properties.unshift(newProp);
  writeDb(db);
  res.status(201).json({ property: newProp });
});

app.get('/api/pros', (req, res) => {
  const { city, q } = req.query;
  const db = readDb();
  const results = db.pros.filter((pro) => {
    if (city && city !== 'All India' && pro.city.toLowerCase() !== String(city).toLowerCase()) {
      return false;
    }
    if (q && String(q).trim()) {
      const needle = String(q).toLowerCase();
      return (
        pro.name.toLowerCase().includes(needle) ||
        pro.trade.toLowerCase().includes(needle) ||
        pro.city.toLowerCase().includes(needle) ||
        pro.area.toLowerCase().includes(needle)
      );
    }
    return true;
  });
  res.json({ pros: results });
});

app.get('/api/bookings', (_req, res) => {
  const db = readDb();
  res.json({ bookings: db.bookings });
});

app.post('/api/bookings', (req, res) => {
  const { name, phone, city, slot, serviceOrProperty, notes } = req.body || {};
  if (!name || !phone || !city) {
    return res.status(400).json({ error: 'Name, phone, and city are required.' });
  }
  const db = readDb();
  const booking = {
    id: `bk-${Date.now()}`,
    name: String(name).trim(),
    phone: String(phone).trim(),
    city: String(city).trim(),
    slot: slot || 'Tomorrow · 10:00 AM – 1:00 PM',
    serviceOrProperty: serviceOrProperty || 'General Inquiry',
    notes: notes ? String(notes).trim() : '',
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  };
  db.bookings.unshift(booking);
  writeDb(db);
  res.status(201).json({ booking });
});

app.get('/api/quotes', (_req, res) => {
  const db = readDb();
  res.json({ quotes: db.quotes });
});

app.post('/api/quotes', (req, res) => {
  const { name, phone, city, category, details, budget } = req.body || {};
  if (!name || !phone || !city || !details) {
    return res.status(400).json({ error: 'Name, phone, city, and project details are required.' });
  }
  const db = readDb();
  const quote = {
    id: `qt-${Date.now()}`,
    name: String(name).trim(),
    phone: String(phone).trim(),
    city: String(city).trim(),
    category: category || 'General Property Work',
    details: String(details).trim(),
    budget: budget ? String(budget).trim() : 'Open Budget',
    createdAt: new Date().toISOString(),
  };
  db.quotes.unshift(quote);
  writeDb(db);
  res.status(201).json({ quote });
});

app.listen(PORT, '127.0.0.1', () => {
  ensureDb();
  console.log(`Zaidaat API server running at http://127.0.0.1:${PORT}`);
});
