import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Story from './components/Story';
import ReservationForm from './components/reservationform';
import QuoteEstimator from './components/QuoteEstimator';
import Offers from './components/Offers';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="text-gray-700">
      <Header />
      <main className="pt-20">
        <Hero />
        <Story />
        <ReservationForm />
        <QuoteEstimator />
        <Offers />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

import App from './App';
