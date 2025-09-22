import React, { useState, useEffect } from 'react';

const slides = [
  {
    quote:
      '"An unforgettable experience! The food was divine, and the ambiance was perfect. Kuber Classic is a true gem in Firozpur."',
    author: 'Rohan Sharma',
  },
  {
    quote:
      '"The best family restaurant in the city. The staff made us feel so welcome, and every dish was a masterpiece. We\'ll be back soon!"',
    author: 'The Gupta Family',
  },
  {
    quote:
      '"From the starters to the dessert, everything was exceptional. A perfect place for a special occasion. Highly recommended."',
    author: 'Priya Kaur',
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-[#fdfcf8]">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center text-primary-gold mb-16">
          What Our Guests Say
        </h2>

        <div className="max-w-3xl mx-auto relative">
          <div className="overflow-hidden">
            <div
              className="flex testimonial-track transition-transform duration-500"
              style={{ transform: `translateX(-${idx * 100}%)` }}
            >
              {slides.map((s, i) => (
                <div key={i} className="min-w-full p-4">
                  <div className="bg-white p-8 rounded-lg shadow-xl text-center">
                    <svg
                      className="w-12 h-12 text-primary-gold mx-auto mb-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 2a6 6 0 00-6 6v3.586l-1.707 1.707A1 1 0 003.586 15h12.828a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM5 8a5 5 0 0110 0v3.586l.293.293a1 1 0 00.707-1.707L15 9.586V8a5 5 0 00-10 0zM3 16a1 1 0 01-1-1v-1h18v1a1 1 0 01-1 1H3z" />
                    </svg>
                    <p className="text-gray-600 italic">{s.quote}</p>
                    <p className="font-semibold text-accent-maroon mt-4">
                      - {s.author}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prev Button */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 -ml-10">
            <button
              onClick={() =>
                setIdx((i) => (i - 1 + slides.length) % slides.length)
              }
              className="w-10 h-10 bg-white rounded-full shadow"
            >
              ‹
            </button>
          </div>

          {/* Next Button */}
          <div className="absolute top-1/2 -translate-y-1/2 right-0 -mr-10">
            <button
              onClick={() => setIdx((i) => (i + 1) % slides.length)}
              className="w-10 h-10 bg-white rounded-full shadow"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


import Testimonials from './components/Testimonials';
