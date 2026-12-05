const cron = require('node-cron');
const { generateSitemap } = require('./sitemapGenerator');

let sitemapTask = null;

/**
 * Schedules a daily midnight cron job (00:00) to refresh sitemap.xml.
 * Defaults to Asia/Kolkata timezone (override via CRON_TIMEZONE).
 */
function startSitemapCron() {
  if (sitemapTask) return sitemapTask;

  const timezone = process.env.CRON_TIMEZONE || 'Asia/Kolkata';

  sitemapTask = cron.schedule(
    '0 0 * * *',
    async () => {
      try {
        const result = await generateSitemap();
        console.log(`🕒 [Sitemap Cron] Midnight update completed (${result.urlCount} URLs at ${result.lastGeneratedAt})`);
      } catch (err) {
        console.error('❌ [Sitemap Cron] Midnight update failed:', err);
      }
    },
    { timezone }
  );

  console.log(`🕒 [Sitemap Cron] Scheduled daily midnight update (0 0 * * * ${timezone})`);
  return sitemapTask;
}

module.exports = { startSitemapCron };

