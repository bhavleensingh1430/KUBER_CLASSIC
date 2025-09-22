import React, { useState, useEffect } from 'react';

export default function ReservationForm() {
  const [form, setForm] = useState({
    mobile: '',
    date: '',
    time: '',
    guests: '1 Person',
    duration: '1 Hour',
  });
  const [times, setTimes] = useState([]);
  const [message, setMessage] = useState(null);

  // Generate time slots (11:00 AM – 10:45 PM, every 15 min)
  useEffect(() => {
    const slots = [];
    const startTime = 11 * 60; // 11:00 in minutes
    const endTime = 22 * 60 + 45; // 22:45
    for (let i = startTime; i <= endTime; i += 15) {
      const hours = Math.floor(i / 60);
      const minutes = i % 60;
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 === 0 ? 12 : hours % 12;
      const displayMinutes = minutes < 10 ? '0' + minutes : minutes;
      slots.push(`${displayHours}:${displayMinutes} ${ampm}`);
    }
    setTimes(slots);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // TODO: Replace with backend API
      console.log('Reservation request:', form);
      setMessage({ type: 'success', text: 'Table available! Your reservation request has been received.' });
      setForm({ mobile: '', date: '', time: '', guests: '1 Person', duration: '1 Hour' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Sorry, something went wrong. Try again.' });
    }
  };

  return (
    <section id="reservation" className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-serif font-bold text-center mb-8">Reserve a Table</h2>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              required
              placeholder="10-digit mobile number"
              pattern="[0-9]{10}"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:outline-none focus:ring-2 focus:ring-primary-gold"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:outline-none focus:ring-2 focus:ring-primary-gold"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Time</label>
            <select
              name="time"
              value={form.time}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:outline-none focus:ring-2 focus:ring-primary-gold"
            >
              <option value="">Select time</option>
              {times.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Guests</label>
            <select
              name="guests"
              value={form.guests}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:outline-none focus:ring-2 focus:ring-primary-gold"
            >
              <option>1 Person</option>
              <option>2 People</option>
              <option>3 People</option>
              <option>4 People</option>
              <option>5 People</option>
              <option>6 People</option>
              <option>7 People</option>
              <option>8 People</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Duration</label>
            <select
              name="duration"
              value={form.duration}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:outline-none focus:ring-2 focus:ring-primary-gold"
            >
              <option>1 Hour</option>
              <option>2 Hours</option>
              <option>3 Hours</option>
              <option>4 Hours</option>
            </select>
          </div>

          <div className="md:col-span-2 text-center mt-4">
            <button
              type="submit"
              className="w-full md:w-auto bg-primary-gold text-white px-6 py-3 rounded-md"
            >
              Find a Table
            </button>
          </div>
        </form>

        {message && (
          <div
            className={`mt-4 text-center font-medium ${
              message.type === 'success'
                ? 'text-green-600'
                : message.type === 'error'
                ? 'text-red-600'
                : 'text-primary-gold'
            }`}
          >
            {message.text}
          </div>
        )}
      </div>
    </section>
  );
}
