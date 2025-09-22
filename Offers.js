import React from 'react';

export default function Offers() {
  return (
    <section id="offers" className="py-20 md:py-24 bg-[#fdfcf8]">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center text-primary-gold mb-12">
          Our Special Offers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Offer 1 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=2080&auto=format&fit=crop"
              className="w-full h-56 object-cover"
              alt="Special Offer"
            />
            <div className="p-6">
              <h3 className="text-xl font-serif font-bold text-accent-maroon">
                Corporate Lunch Combo
              </h3>
              <p className="mt-2 text-gray-600">
                Enjoy a special fixed-price menu for your weekday lunch. Perfect
                for business meetings. 20% Off.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-primary-gold font-semibold"
              >
                Learn More →
              </a>
            </div>
          </div>

          {/* Offer 2 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1974&auto=format&fit=crop"
              className="w-full h-56 object-cover"
              alt="Family Feast"
            />
            <div className="p-6">
              <h3 className="text-xl font-serif font-bold text-accent-maroon">
                Weekend Family Feast
              </h3>
              <p className="mt-2 text-gray-600">
                A curated menu for the entire family to enjoy together. Includes
                starters, main course, and desserts.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-primary-gold font-semibold"
              >
                View Menu →
              </a>
            </div>
          </div>

          {/* Offer 3 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img
              src="https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=1972&auto=format&fit=crop"
              className="w-full h-56 object-cover"
              alt="Happy Hours"
            />
            <div className="p-6">
              <h3 className="text-xl font-serif font-bold text-accent-maroon">
                Happy Hours
              </h3>
              <p className="mt-2 text-gray-600">
                Get one-plus-one on select beverages from 4 PM to 7 PM, Monday
                to Friday.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-primary-gold font-semibold"
              >
                See Details →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


import Offers from './components/Offers';
