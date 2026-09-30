const express = require('express');
const router = express.Router();
const multer = require('multer');
const BeforeAfterItem = require('../models/BeforeAfterItem');
const { cloudinary, createCloudinaryStorage } = require('../utils/cloudinary');

// ---------------------------------------------------------------------------
// Multer / Cloudinary setup for direct image uploads (Android Admin App)
// Follows the SAME pattern as galleryRoutes.js — reuses createCloudinaryStorage
// ---------------------------------------------------------------------------
const storage = createCloudinaryStorage('dermelixir_beforeafter');
const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } }); // 50 MB — matches Gallery limit

// GET all items
router.get('/', async (req, res) => {
  try {
    const items = await BeforeAfterItem.find().sort({ createdAt: -1 });

    // If no real items exist yet, return in-memory demo fallback (NOT saved to DB).
    // The moment the admin uploads one real item, these demos disappear automatically.
    if (items.length === 0) {
      const defaults = [
        {
          _id: 'seed-1',
          title: 'Severe Vulgaris Resolution',
          treatment: 'Acne Therapy',
          beforeUrl: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=600',
          afterUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600'
        },
        {
          _id: 'seed-2',
          title: 'Epidermal Pigment Smoothing',
          treatment: 'Laser Resurfacing',
          beforeUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600',
          afterUrl: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=600'
        },
        {
          _id: 'seed-3',
          title: 'Follicular Density Restored',
          treatment: 'Hair Restoration',
          beforeUrl: 'https://images.unsplash.com/photo-1527891751199-7225231a68dd?auto=format&fit=crop&q=80&w=600',
          afterUrl: 'https://images.unsplash.com/photo-1566275529824-cca6d00a250f?auto=format&fit=crop&q=80&w=600'
        }
      ];
      return res.json(defaults); // Return but do NOT insert into DB
    }

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------------------------------------------------------------------
// NEW: POST /api/beforeafter/upload
// Multipart image upload for Android Admin App.
// Accepts: beforeImage (file) + afterImage (file) + title + treatment (text).
// Existing POST /api/beforeafter (JSON URL-based) is NOT changed.
// ---------------------------------------------------------------------------
router.post(
  '/upload',
  upload.fields([
    { name: 'beforeImage', maxCount: 1 },
    { name: 'afterImage', maxCount: 1 }
  ]),
  async (req, res) => {
    const { title, treatment } = req.body;

    // --- Field validation ---
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    if (!treatment) {
      return res.status(400).json({ error: 'Treatment is required' });
    }
    if (!req.files || !req.files['beforeImage'] || req.files['beforeImage'].length === 0) {
      return res.status(400).json({ error: 'Before image is required' });
    }
    if (!req.files || !req.files['afterImage'] || req.files['afterImage'].length === 0) {
      return res.status(400).json({ error: 'After image is required' });
    }

    // multer-storage-cloudinary uploads both files before this handler runs.
    // req.files['beforeImage'][0].path  → Cloudinary secure_url
    // req.files['afterImage'][0].path   → Cloudinary secure_url
    const beforeUrl = req.files['beforeImage'][0].path;
    const afterUrl  = req.files['afterImage'][0].path;

    try {
      const newItem = await BeforeAfterItem.create({ title, treatment, beforeUrl, afterUrl });
      return res.status(201).json({
        message: 'Before & After added successfully',
        beforeAfter: newItem
      });
    } catch (err) {
      // DB creation failed — clean up both Cloudinary uploads to avoid orphaned files.
      // cloudinary.uploader.destroy expects the public_id (not the full URL).
      try {
        const beforePublicId = req.files['beforeImage'][0].filename;
        const afterPublicId  = req.files['afterImage'][0].filename;
        if (beforePublicId) await cloudinary.uploader.destroy(beforePublicId);
        if (afterPublicId)  await cloudinary.uploader.destroy(afterPublicId);
      } catch (_cleanupErr) {
        // Cleanup best-effort — log but don't mask original error
        console.error('Cloudinary cleanup failed after DB error:', _cleanupErr.message);
      }
      return res.status(500).json({ error: err.message });
    }
  }
);

// POST a new item (Admin) — JSON URL-based — UNCHANGED
router.post('/', async (req, res) => {
  const { title, treatment, beforeUrl, afterUrl } = req.body;
  
  if (!title || !treatment || !beforeUrl || !afterUrl) {
    return res.status(400).json({ error: 'Please provide all fields: title, treatment, beforeUrl, afterUrl' });
  }

  try {
    const newItem = await BeforeAfterItem.create({ title, treatment, beforeUrl, afterUrl });
    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE an item (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await BeforeAfterItem.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Transformation item not found' });
    }
    res.json({ message: 'Transformation record deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ONE-TIME CLEANUP: DELETE /api/beforeafter/cleanup-seeds
// Removes the 3 demo seed items that were permanently inserted into MongoDB
// before the seeding logic was fixed to in-memory-only.
// Safe to call multiple times. Can be removed after first successful run.
router.delete('/cleanup-seeds', async (req, res) => {
  try {
    const seedTitles = [
      'Severe Vulgaris Resolution',
      'Epidermal Pigment Smoothing',
      'Follicular Density Restored'
    ];
    const result = await BeforeAfterItem.deleteMany({ title: { $in: seedTitles } });
    res.json({
      message: `Seed cleanup complete. ${result.deletedCount} seed item(s) removed.`,
      deletedCount: result.deletedCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
