import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HouseFeatures from './components/HouseFeatures';
import Gallery from './components/Gallery';
import LocationMap from './components/LocationMap';
import BookingSection from './components/BookingSection';
import Services from './components/Services';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import { ReservationSummary } from './types';

const App: React.FC = () => {
  const [modalData, setModalData] = useState<ReservationSummary | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookingSubmit = (data: ReservationSummary) => {
    setModalData(data);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalData(null);
  };

  return (
    <div className="antialiased selection:bg-olive-200 selection:text-olive-900">
      <Header />
      
      <main>
        <Hero />
        <HouseFeatures />
        
        <section id="galeria" className="py-16 md:py-24 bg-stone-surface">
          <div className="container mx-auto px-4 max-w-6xl space-y-12">
            <Gallery />
            <LocationMap />
          </div>
        </section>

        <BookingSection onSubmit={handleBookingSubmit} />
        <Services />
        <Reviews />
        <FAQ />
      </main>

      <Footer />

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        data={modalData} 
      />
    </div>
  );
};

export default App;