import React from 'react';
import Header from './components/Header/Header';
import Hero from './sections/Hero/Hero';
import Portfolio from './sections/Portfolio/Portfolio';
import Services from './sections/Services/Services';
import Reviews from './sections/Reviews/Reviews';
import About from './sections/About/About';
import FAQ from './sections/FAQ/FAQ';
import Appointment from './sections/Appointment/Appointment';
import Location from './sections/Location/Location';
import Footer from './sections/Footer/Footer';
import MobileStickyCTA from './components/MobileStickyCTA/MobileStickyCTA';
import { LanguageProvider } from './context/LanguageContext';
import { useScrollReveal } from './utils/useScrollReveal';

function AppContent() {
  useScrollReveal();

  return (
    <div className="app-root">
      <Header />
      <main id="main-content">
        <Hero />
        <Portfolio />
        <Services />
        <Reviews />
        <About />
        <FAQ />
        <Appointment />
        <Location />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
