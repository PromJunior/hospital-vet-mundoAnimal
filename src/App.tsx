/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CursorStyle } from './types';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EmergencyBanner from './components/EmergencyBanner';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import LocationScheduleSection from './components/LocationScheduleSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AppointmentModal from './components/AppointmentModal';

export default function App() {
  const [cursorStyle, setCursorStyle] = useState<CursorStyle>('glow');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string>('');
  const [bookingUrgency, setBookingUrgency] = useState<'normal' | 'alta' | 'emergencia'>('normal');

  const handleOpenBooking = (urgency: 'normal' | 'alta' | 'emergencia' = 'normal', serviceTitle = '') => {
    setBookingUrgency(urgency);
    setBookingService(serviceTitle);
    setIsBookingOpen(true);
  };

  const handleSelectService = (serviceTitle: string) => {
    handleOpenBooking('normal', serviceTitle);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-teal-500 selection:text-slate-950 font-sans relative overflow-x-hidden">
      
      {/* Custom Interactive Cursor */}
      <CustomCursor 
        cursorStyle={cursorStyle} 
        onStyleChange={setCursorStyle} 
      />

      {/* Modern Header / Navigation Bar */}
      <Navbar
        cursorStyle={cursorStyle}
        onCursorStyleChange={setCursorStyle}
        onOpenBooking={() => handleOpenBooking('normal')}
      />

      {/* Main Content Sections */}
      <main>
        {/* Dynamic Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking('normal')}
          onOpenEmergency={() => handleOpenBooking('emergencia')}
        />

        {/* Emergency Triage & Rapid Care Strip */}
        <EmergencyBanner
          onOpenBooking={(urgency) => handleOpenBooking(urgency)}
        />

        {/* Specialized Veterinary Services */}
        <ServicesSection
          onSelectServiceForBooking={handleSelectService}
        />

        {/* About the Hospital & Facilities */}
        <AboutSection />

        {/* Visual Gallery with Lightbox */}
        <GallerySection />

        {/* Google Maps Testimonials & Reviews */}
        <ReviewsSection />

        {/* Interactive Location, GPS & Schedule */}
        <LocationScheduleSection />

        {/* Frequent Questions & Answers */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking('normal')} />

      {/* Floating Action Button for WhatsApp & Scroll-to-top */}
      <FloatingWhatsApp />

      {/* Interactive Consultation / Appointment Booking Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={bookingService}
        initialUrgency={bookingUrgency}
      />
    </div>
  );
}
