const Appointment = require('../models/Appointment');
const SlotLock = require('../models/SlotLock');
const ClinicConfig = require('../models/ClinicConfig');
const DoctorAvailability = require('../models/DoctorAvailability');
const { generateSlots } = require('../utils/slotGenerator');

const getAvailableSlots = async (req, res) => {
  try {
    const { date } = req.query; // Expects "YYYY-MM-DD"
    if (!date) return res.status(400).json({ message: 'Date required' });

    // 1. Get Clinic Config
    let config = await ClinicConfig.findOne();
    if (!config) {
      // Create default if not exists
      config = await ClinicConfig.create({});
    }

    // 2. Check for Date-wise Doctor Availability Override
    const specialAvailability = await DoctorAvailability.findOne({ date });
    
    let startHour = config.startHour;
    let endHour = config.endHour;

    if (specialAvailability) {
      startHour = specialAvailability.startTime;
      endHour = specialAvailability.endTime;
    }

    // 3. Generate all possible slots
    const allSlots = generateSlots(startHour, endHour, config.slotDuration);

    // 4. Find already booked appointments for this date
    const booked = await Appointment.find({ date, status: { $ne: 'CANCELLED' } });
    const bookedSet = new Set(booked.map(a => a.startTime));

    // 5. Find active temporary locks
    const locked = await SlotLock.find({ date });
    const lockedSet = new Set(locked.map(l => l.startTime));

    // 6. Build response
    const finalSlots = allSlots.map(time => ({
      time,
      status: bookedSet.has(time) ? 'BOOKED' : lockedSet.has(time) ? 'LOCKED' : 'AVAILABLE'
    }));

    res.json({
      date,
      isBlocked: config.blockedDates.includes(date),
      slots: finalSlots
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAvailableSlots };
