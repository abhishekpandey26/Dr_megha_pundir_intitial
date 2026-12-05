const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Blog = require('../models/BlogPost');
const TREATMENT_SLUGS = require('./treatmentSlugs');

const GENERATED_DIR = path.join(__dirname, '..', 'generated');
const SITEMAP_FILE = path.join(GENERATED_DIR, 'sitemap.xml');

let cachedSitemap = {
  xml: null,
  lastGeneratedAt: null,
  urlCount: 0,
};

function getBaseUrl() {
  if (process.env.SITEMAP_BASE_URL) {
    return process.env.SITEMAP_BASE_URL.replace(/\/$/, '');
  }
  const envFrontend = process.env.FRONTEND_URL;
  if (envFrontend && !/localhost|127\.0\.0\.1/i.test(envFrontend)) {
    return envFrontend.replace(/\/$/, '');
  }
  return 'https://drmeghapundir.in';
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Generates sitemap.xml from public routes, treatment pages, and MongoDB blog posts,
 * caches it in memory, and persists it to backend/generated/sitemap.xml.
 */
async function generateSitemap() {
  const baseUrl = getBaseUrl();
  const todayIso = new Date().toISOString();

  const staticPages = [
    { path: '', changefreq: 'daily', priority: '1.0' },
    { path: '/best-dermatologist-in-varanasi-dr-megha-singh-pundir', changefreq: 'weekly', priority: '0.95' },
    { path: '/about-derm-elixir', changefreq: 'weekly', priority: '0.9' },
    { path: '/about-gyandeep-medicare', changefreq: 'weekly', priority: '0.85' },
    { path: '/treatments', changefreq: 'weekly', priority: '0.9' },
    { path: '/faqs', changefreq: 'weekly', priority: '0.9' },
    { path: '/booking', changefreq: 'weekly', priority: '0.85' },
    { path: '/skin-analyzer', changefreq: 'monthly', priority: '0.8' },
    { path: '/gallery', changefreq: 'weekly', priority: '0.75' },
    { path: '/testimonials', changefreq: 'weekly', priority: '0.75' },
  ];

  let blogs = [];
  if (mongoose.connection.readyState === 1) {
    try {
      blogs = await Blog.find({}, 'slug updatedAt').sort({ updatedAt: -1 }).lean();
    } catch (err) {
      console.warn('[Sitemap] Could not query BlogPost collection:', err.message);
    }
  }

  const seenUrls = new Set();
  const entries = [];

  const addEntry = (loc, lastmod, changefreq, priority) => {
    if (seenUrls.has(loc)) return;
    seenUrls.add(loc);
    entries.push({ loc, lastmod, changefreq, priority });
  };

  for (const page of staticPages) {
    addEntry(`${baseUrl}${page.path || '/'}`, todayIso, page.changefreq, page.priority);
  }

  for (const slug of TREATMENT_SLUGS) {
    addEntry(`${baseUrl}/treatments/${slug}`, todayIso, 'monthly', '0.8');
  }

  for (const blog of blogs) {
    if (!blog.slug) continue;
    const lastmod = blog.updatedAt ? new Date(blog.updatedAt).toISOString() : todayIso;
    addEntry(`${baseUrl}/blog/${blog.slug}`, lastmod, 'monthly', '0.7');
  }

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const entry of entries) {
    xml += '  <url>\n';
    xml += `    <loc>${escapeXml(entry.loc)}</loc>\n`;
    xml += `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n`;
    xml += `    <changefreq>${entry.changefreq}</changefreq>\n`;
    xml += `    <priority>${entry.priority}</priority>\n`;
    xml += '  </url>\n';
  }
  xml += '</urlset>\n';

  fs.mkdirSync(GENERATED_DIR, { recursive: true });
  fs.writeFileSync(SITEMAP_FILE, xml, 'utf8');

  cachedSitemap = {
    xml,
    lastGeneratedAt: todayIso,
    urlCount: entries.length,
  };

  return cachedSitemap;
}

/**
 * Returns the cached/persisted sitemap XML, generating it on demand if missing.
 */
async function getSitemap(forceRefresh = false) {
  if (!forceRefresh && cachedSitemap.xml) {
    return cachedSitemap;
  }

  if (!forceRefresh && fs.existsSync(SITEMAP_FILE)) {
    try {
      const xml = fs.readFileSync(SITEMAP_FILE, 'utf8');
      const stats = fs.statSync(SITEMAP_FILE);
      const urlCount = (xml.match(/<url>/g) || []).length;
      cachedSitemap = {
        xml,
        lastGeneratedAt: stats.mtime.toISOString(),
        urlCount,
      };
      return cachedSitemap;
    } catch (err) {
      console.warn('[Sitemap] Failed to read persisted sitemap, regenerating:', err.message);
    }
  }

  return generateSitemap();
}

function getSitemapStatus() {
  return {
    lastGeneratedAt: cachedSitemap.lastGeneratedAt,
    urlCount: cachedSitemap.urlCount,
    fileExists: fs.existsSync(SITEMAP_FILE),
    schedule: '0 0 * * *',
    timezone: process.env.CRON_TIMEZONE || 'Asia/Kolkata',
  };
}

module.exports = {
  generateSitemap,
  getSitemap,
  getSitemapStatus,
  SITEMAP_FILE,
};

