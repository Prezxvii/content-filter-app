import Hero from '@/components/layout/Hero';
import Footer from '@/components/layout/Footer';
import HowItWorksSection from '@/components/HowItWorksSection'; 
import FAQ from '@/components/FAQ'; // <-- Import the new FAQ component
import React from 'react';

/**
 * The default page component (home page).
 * Now includes the Hero, How It Works, FAQ, and Footer sections.
 */
export default function HomePage() {
  return (
    <React.Fragment>
      {/* 1. The Hero section */}
      <Hero />
      
      {/* 2. The How It Works section */}
      <HowItWorksSection />

      {/* 3. The Frequently Asked Questions (FAQ) section */}
      <FAQ />

      {/* 4. The Footer component */}
      <Footer />

    </React.Fragment>
  );
}
