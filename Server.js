import dotenv from "dotenv";
dotenv.config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const morgan = require('morgan');

const Reservation = require('./models/Reservation');

const app = express();
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

const FRONTEND_URL = process.env.FRONTEND_URL || '*';
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true
}));

// basic rate limiter
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200
}));

// MongoDB connect
mongoose.connect(MONGO_URI);

then(()=> console.log('MongoDB connected')).catch(err=> {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Utils: auth middleware
const authenticate = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No authorization header' });
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Invalid auth format' });

  try {
    const payload = jwt.verify(parts[1], process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

/**
 * Public endpoint: create reservation
 * expected body: { name, mobile, date (YYYY-MM-DD), time ("7:00 PM"), guests, duration }
 */
app.post('/api/reservations', async (req, res) => {
  try {
    const { name = '', mobile, date, time, guests = '', duration = '' } = req.body;

    if (!mobile || !date || !time) {
      return res.status(400).json({ error: 'mobile, date and time are required' });
    }
    if (!/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({ error: 'mobile must be 10 digits' });
    }

    // convert date string to Date object (safe if format YYYY-MM-DD)
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return res.status(400).json({ error: 'Invalid date' });
    }

    const reservation = new Reservation({ name, mobile, date: dateObj, time, guests, duration });
    await reservation.save();
    return res.status(201).json({ message: 'Reservation saved', reservation });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Admin login - returns JWT (body: { password })
app.post('/api/admin/login', async (req, res) => {
  try {
    const { password } = req.body;
    if (!password) return res.status(400).json({ error: 'Password required' });

    const hash = process.env.ADMIN_PASSWORD_HASH;
    if (!hash) return res.status(500).json({ error: 'Admin password not configured' });

    const ok = await bcrypt.compare(password, hash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Protected admin endpoints
app.get('/api/reservations', authenticate, async (req, res) => {
  try {
    const list = await Reservation.find().sort({ createdAt: -1 }).limit(1000);
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/reservations/:id', authenticate, async (req, res) => {
  try {
    const r = await Reservation.findById(req.params.id);
    if (!r) return res.status(404).json({ error: 'Not found' });
    res.json(r);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/reservations/:id', authenticate, async (req, res) => {
  try {
    const r = await Reservation.findByIdAndDelete(req.params.id);
    if (!r) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// health
app.get('/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server listening on', PORT));
