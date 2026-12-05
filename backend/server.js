import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Load initial data into memory so bookmarks & newsletter work without mutating git-tracked files
let products = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'products.json'), 'utf-8')
);
const testimonials = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'testimonials.json'), 'utf-8')
);
const subscribers = [];

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'coffea-mock-api',
    totalProducts: products.length,
    totalTestimonials: testimonials.length,
  });
});

// GET /api/products?type=coffee|dessert&category=&q=&bookmarked=true
app.get('/api/products', (req, res) => {
  const { type, category, q, bookmarked } = req.query;
  let results = [...products];

  if (type && typeof type === 'string' && type.trim() !== '') {
    const t = type.trim().toLowerCase();
    results = results.filter((item) => item.type.toLowerCase() === t);
  }

  if (category && typeof category === 'string' && category.trim() !== '') {
    const c = category.trim().toLowerCase();
    results = results.filter((item) => item.category.toLowerCase() === c);
  }

  if (q && typeof q === 'string' && q.trim() !== '') {
    const keyword = q.trim().toLowerCase();
    results = results.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword)
    );
  }

  if (bookmarked === 'true') {
    results = results.filter((item) => item.isBookmarked);
  }

  res.json({ count: results.length, data: results });
});

// PATCH /api/products/:id/bookmark
app.patch('/api/products/:id/bookmark', (req, res) => {
  const index = products.findIndex((item) => item.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Produk tidak ditemukan' });
  }

  products[index] = {
    ...products[index],
    isBookmarked: !products[index].isBookmarked,
  };

  return res.json({
    message: products[index].isBookmarked
      ? 'Ditambahkan ke favorit'
      : 'Dihapus dari favorit',
    data: products[index],
  });
});

// GET /api/testimonials
app.get('/api/testimonials', (_req, res) => {
  res.json({ count: testimonials.length, data: testimonials });
});

// POST /api/newsletter
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body || {};
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Masukkan alamat email yang valid.' });
  }
  const normalized = email.trim().toLowerCase();
  if (!subscribers.includes(normalized)) {
    subscribers.push(normalized);
  }
  return res.status(201).json({
    message: 'Terima kasih! Kode diskon 15% telah dikirim ke email kamu.',
    email: normalized,
  });
});

app.listen(PORT, () => {
  console.log(`Coffea Mock API running at http://localhost:${PORT}`);
});
