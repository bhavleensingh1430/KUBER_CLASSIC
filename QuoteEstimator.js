import React, { useState } from 'react';

export default function QuoteEstimator() {
  const [guests, setGuests] = useState('');
  const [hours, setHours] = useState('');
  const [eventType, setEventType] = useState('Birthday');
  const [mealType, setMealType] = useState('Veg');
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const g = parseInt(guests, 10);
    const h = parseInt(hours, 10);

    if (isNaN(g) || isNaN(h) || g <= 0 || h <= 0) {
      setResult(null);
      alert('Please enter valid guests and duration.');
      return;
    }

    let rate = 0;
    switch (mealType) {
      case 'Veg': rate = 800; break;
      case 'Non-Veg': rate = 900; break;
      case 'Mixed': rate = 1000; break;
      default: rate = 800;
    }

    let total = g * rate;
    let discount = false;

    if (eventType === 'Corporate Dinner' && total > 25000) {
      total = total * 0.9; // 10% discount
      discount = true;
    }

    setResult({ total, discount });
  };

  return (
    <section id="quote" className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-serif font-bold text-center mb-8">Event Quote Estimator</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Number of Guests</label>
            <input
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              type="number"
              min="1"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
              placeholder="e.g., 50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Event Duration (Hours)</label>
            <input
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              type="number"
              min="1"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
              placeholder="e.g., 3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Event Type</label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
            >
              <option>Birthday</option>
              <option>Wedding</option>
              <option>Corporate Dinner</option>
              <option>Anniversary</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Meal Type</label>
            <select
              value={mealType}
              onChange={(e) => setMealType(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
            >
              <option>Veg</option>
              <option>Non-Veg</option>
              <option>Mixed</option>
            </select>
          </div>

          <div className="md:col-span-2 text-center mt-4">
            <button
              type="submit"
              className="w-full md:w-auto bg-primary-gold text-white px-6 py-3 rounded-md"
            >
              Estimate Cost
            </button>
          </div>
        </form>

        <div
          id="quote-result"
          className={`mt-8 text-center transition-opacity ${result ? 'opacity-100' : 'opacity-0'}`}
        >
          {result && (
            <>
              <p className="text-lg text-gray-600">Thank you for planning with Kuber Classic!</p>
              <p className="text-gray-800 mt-2">Your estimated event cost is:</p>
              <p className="text-4xl font-serif font-bold text-primary-gold mt-2">
                {result.total.toLocaleString('en-IN', {
                  style: 'currency',
                  currency: 'INR',
                  minimumFractionDigits: 0,
                })}
              </p>
              {result.discount && (
                <p className="text-sm text-green-600 mt-2">(A 10% corporate discount has been applied!)</p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}


import QuoteEstimator from './components/QuoteEstimator';
