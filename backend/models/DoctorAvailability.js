const mongoose = require('mongoose');

const doctorAvailabilitySchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true }, // Format: "MMM DD" (e.g., "Jun 24") or "YYYY-MM-DD" depending on how booking logic parses it. Since Booking logic uses "YYYY-MM-DD" everywhere as standard date representation, we use that.
  startTime: { type: String, required: true }, // e.g., "14:00" or "02:00 PM"
  endTime: { type: String, required: true },   // e.g., "18:00" or "06:00 PM"
}, { timestamps: true });

module.exports = mongoose.model('DoctorAvailability', doctorAvailabilitySchema);
