import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsBand from './components/StatsBand';
import MissionPillars from './components/MissionPillars';
import MeetDoctor from './components/MeetDoctor';
import ServicesPricing from './components/ServicesPricing';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BookingSection from './components/BookingSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

import { TRANSLATIONS } from './translations';

export default function App() {
  const [lang, setLang] = useState('en');

  // Translation dictionary for current language
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    // Dynamic page title update based on current language
    if (lang === 'hi') {
      document.title = "स्माइलक्राफ्ट डेंटल स्टूडियो | भीलवाड़ा में डेंटल सर्जन";
    } else {
      document.title = "Smilecraft Dental Studio | Dentist in Bhilwara";
    }
  }, [lang]);

  return (
    <div className="min-h-screen w-full bg-[#F7F8F6] text-[#1B2422] font-body selection:bg-[#CFE8E0] selection:text-[#0F3D3E]">
      {/* Sticky Header with Navigation & Language Switcher */}
      <Header lang={lang} setLang={setLang} t={t} />

      {/* Main Content Area */}
      <main className="pt-[76px]">
        {/* 1. Hero Section */}
        <Hero t={t} />

        {/* 2. Stats Band */}
        <StatsBand t={t} />

        {/* 3. Mission / Philosophy Pillars */}
        <MissionPillars t={t} />

        {/* 4. Meet the Doctor */}
        <MeetDoctor t={t} />

        {/* 5. Services & Upfront Pricing */}
        <ServicesPricing t={t} />

        {/* 6. Why Choose Us */}
        <WhyChooseUs t={t} />

        {/* 7. Gallery / Clinic Suites */}
        <Gallery t={t} />

        {/* 8. Patient Reviews & Google Reviews Modal Drawer */}
        <Testimonials t={t} />

        {/* 9. FAQ Accordion */}
        <FAQ t={t} />

        {/* 10. Interactive 4-Step Booking Section */}
        <BookingSection t={t} lang={lang} />

        {/* 11. Location & Live Map Embed */}
        <LocationSection t={t} />
      </main>

      {/* Footer */}
      <Footer t={t} />

      {/* Fixed WhatsApp Quick Chat Button */}
      <FloatingWhatsApp />
    </div>
  );
}
