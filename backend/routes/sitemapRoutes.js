const express = require('express');
const router = express.Router();
require('dotenv').config();
const { getSitemap, getSitemapStatus } = require('../utils/sitemapGenerator');

// Serves the cached/persisted sitemap.xml (updated daily at midnight via cron)
router.get('/sitemap.xml', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const { xml } = await getSitemap(forceRefresh);
    res.header('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  } catch (error) {
    console.error('Error serving sitemap:', error);
    res.status(500).send('Error generating sitemap');
  }
});

// Diagnostic endpoint for sitemap generation status & cron schedule
router.get('/sitemap-status', (req, res) => {
  res.json(getSitemapStatus());
});

// Serves robots.txt matching frontend/public/robots.txt
router.get('/robots.txt', (req, res) => {
  const envFrontend = process.env.FRONTEND_URL;
  const fallback = envFrontend && !/localhost|127\.0\.0\.1/i.test(envFrontend) ? envFrontend : 'https://drmeghapundir.in';
  const baseUrl = (process.env.SITEMAP_BASE_URL || fallback).replace(/\/$/, '');
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin/',
    'Disallow: /editor',
    'Disallow: /editor/',
    'Disallow: /staff',
    'Disallow: /patient-portal',
    'Disallow: /video-room',
    'Disallow: /api/',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    `# LLMs: ${baseUrl}/llms.txt`,
  ].join('\n');

  res.header('Content-Type', 'text/plain; charset=utf-8');
  res.send(robotsTxt);
});

module.exports = router;
