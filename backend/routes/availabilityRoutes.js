const express = require('express');
const router = express.Router();
const DoctorAvailability = require('../models/DoctorAvailability');

// GET all availability overrides
router.get('/', async (req, res) => {
  try {
    const availabilities = await DoctorAvailability.find().sort({ date: 1 });
    res.json(availabilities);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET availability for a specific date
router.get('/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const availability = await DoctorAvailability.findOne({ date });
    if (!availability) {
      return res.status(404).json({ message: 'No special availability for this date' });
    }
    res.json(availability);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create/update availability for a date
router.post('/', async (req, res) => {
  try {
    const { date, startTime, endTime } = req.body;
    if (!date || !startTime || !endTime) {
      return res.status(400).json({ error: 'Date, start time, and end time are required' });
    }

    // Upsert logic: if date exists, update it; otherwise create new
    const updated = await DoctorAvailability.findOneAndUpdate(
      { date },
      { startTime, endTime },
      { new: true, upsert: true }
    );

    res.json({ message: 'Availability saved successfully', availability: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update availability
router.put('/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const { startTime, endTime } = req.body;
    
    if (!startTime || !endTime) {
      return res.status(400).json({ error: 'Start time and end time are required' });
    }

    const updated = await DoctorAvailability.findOneAndUpdate(
      { date },
      { startTime, endTime },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Availability not found for this date' });
    }

    res.json({ message: 'Availability updated successfully', availability: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE availability
router.delete('/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const deleted = await DoctorAvailability.findOneAndDelete({ date });
    
    if (!deleted) {
      return res.status(404).json({ message: 'Availability not found for this date' });
    }

    res.json({ message: 'Availability deleted successfully. Default timing restored.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
