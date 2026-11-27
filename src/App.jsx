import React from 'react';
import { PortfolioProvider } from './context/PortfolioContext';
import { useLenisScroll } from './hooks/useLenisScroll';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './sections/Hero/HeroSection';
import { AboutSection } from './sections/About/AboutSection';

function PortfolioShell() {
  useLenisScroll();

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f5f3ee] text-neutral-950">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}