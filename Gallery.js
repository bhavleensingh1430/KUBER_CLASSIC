import React from 'react';

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center text-primary-gold mb-12">
          Our Gallery
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
          <div className="overflow-hidden rounded-lg md:col-span-2">
            <img
              className="h-full w-full object-cover transform hover:scale-110 transition-transform duration-300"
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
              alt="Restaurant Ambiance"
            />
          </div>

          <div className="overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1578474846511-04ba529f0b88?q=80&w=1974&auto=format&fit=crop"
              className="h-full w-full object-cover transform hover:scale-110 transition-transform duration-300"
              alt="Food Plating"
            />
          </div>

          <div className="overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
              className="h-full w-full object-cover transform hover:scale-110 transition-transform duration-300"
              alt="Interior"
            />
          </div>

          <div className="overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop"
              className="h-full w-full object-cover transform hover:scale-110 transition-transform duration-300"
              alt="Dining Setup"
            />
          </div>

          <div className="overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop"
              className="h-full w-full object-cover transform hover:scale-110 transition-transform duration-300"
              alt="Bar Area"
            />
          </div>

          <div className="overflow-hidden rounded-lg md:col-span-2">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
              className="h-full w-full object-cover transform hover:scale-110 transition-transform duration-300"
              alt="Delicious Food"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import Gallery from './components/Gallery';
