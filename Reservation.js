const mongoose = require('mongoose');

const ReservationSchema = new mongoose.Schema({
  name: { type: String, trim: true },
  mobile: { type: String, required: true, match: /^[0-9]{10}$/ },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  guests: { type: String },
  duration: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Reservation', ReservationSchema);
