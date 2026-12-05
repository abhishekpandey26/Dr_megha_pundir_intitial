const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const path = require('path');
const multer = require('multer'); // Added multer for error handling
const { generateSitemap } = require('./utils/sitemapGenerator');
const { startSitemapCron } = require('./utils/sitemapCron');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
// Allow configured FRONTEND_URL, production domain (with/without www), ALLOWED_ORIGINS, and local dev ports
const normalizeOrigin = (url) => url.trim().replace(/\/$/, '').toLowerCase();
const addOriginVariants = (set, url) => {
  if (!url) return;
  const clean = normalizeOrigin(url);
  set.add(clean);
  if (clean.includes('://www.')) {
    set.add(clean.replace('://www.', '://'));
  } else if (clean.startsWith('https://')) {
    set.add(clean.replace('https://', 'https://www.'));
  } else if (clean.startsWith('http://')) {
    set.add(clean.replace('http://', 'http://www.'));
  }
};

const allowedOrigins = new Set();
addOriginVariants(allowedOrigins, 'https://drmeghapundir.in');
if (process.env.FRONTEND_URL) {
  addOriginVariants(allowedOrigins, process.env.FRONTEND_URL);
}
if (process.env.ALLOWED_ORIGINS) {
  process.env.ALLOWED_ORIGINS.split(',').forEach((o) => addOriginVariants(allowedOrigins, o));
}
const loggedUnknownOrigins = new Set();

app.use(cors({
  origin: (origin, callback) => {
    // Allow server-to-server / curl / same-origin requests with no Origin header
    if (!origin) return callback(null, true);

    const normalized = normalizeOrigin(origin);

    // Allow local development ports
    if (normalized.startsWith('http://localhost:') || normalized.startsWith('http://127.0.0.1:')) {
      return callback(null, true);
    }

    if (allowedOrigins.has(normalized)) {
      return callback(null, true);
    }

    // Log unknown origin once per process to avoid flooding PM2 error logs
    if (!loggedUnknownOrigins.has(normalized)) {
      loggedUnknownOrigins.add(normalized);
      console.warn(`[CORS] Warning: Allowed unconfigured origin: ${origin}`);
    }
    callback(null, true);
  }
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/dermelixir';
mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB Cinematic Hub');
    try {
      const result = await generateSitemap();
      console.log(`🗺️  Initial sitemap generated (${result.urlCount} URLs)`);
    } catch (err) {
      console.warn('⚠️  Initial sitemap generation failed:', err.message);
    }
  })
  .catch((err) => console.error('❌ Connection Error:', err));

// Start daily midnight sitemap cron job
startSitemapCron();

// Routes
app.use('/api/instagram-posts', require('./routes/instagramRoutes'));
app.use('/api/config', require('./routes/configRoutes'));
app.use('/api/availability', require('./routes/availabilityRoutes'));
app.use('/api/slots', require('./routes/slotRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/reels', require('./routes/reelRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/beforeafter', require('./routes/beforeAfterRoutes'));
app.use('/api/skinleads', require('./routes/skinLeadRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));
app.use('/api/testimonials', require('./routes/testimonialRoutes'));

// Sitemap and Robots.txt routes (mounted on both /api and / to support reverse-proxy setups)
const sitemapRoutes = require('./routes/sitemapRoutes');
app.use('/api', sitemapRoutes);
app.use('/', sitemapRoutes);

// Global error handler to prevent HTML [object Object] responses
app.use((err, req, res, next) => {
  console.error('Global Error Handler:', err);
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server navigating at http://localhost:${PORT}`);
});
