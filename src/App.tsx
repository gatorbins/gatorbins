import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutAndModel } from './components/AboutAndModel';
import { CategoriesSection } from './components/CategoriesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SizeAndMaterialsSection } from './components/SizeAndMaterialsSection';
import { CoverageAndGuidesSection } from './components/CoverageAndGuidesSection';
import { ProvidersContactTransparencySection } from './components/ProvidersContactTransparencySection';
import { FaqAndCtaSection } from './components/FaqAndCtaSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedYards, setSelectedYards] = useState<number>(20);

  return (
    <div className="min-h-screen bg-white text-[#003544]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#003544] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header onSelectYards={setSelectedYards} />

      <main id="main-content">
        <HeroSection />
        <AboutAndModel />
        <CategoriesSection />
        <HowItWorksSection />
        <SizeAndMaterialsSection
          selectedYards={selectedYards}
          onSelectYards={setSelectedYards}
        />
        <CoverageAndGuidesSection />
        <ProvidersContactTransparencySection />
        <FaqAndCtaSection />
      </main>

      <Footer />
    </div>
  );
}
