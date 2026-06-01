import React from 'react';
import { useLenis } from '@/hooks/useLenis';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Sections
import HeroSection from '@/sections/HeroSection';
import ManifestoSection from '@/sections/ManifestoSection';
import ServicesSection from '@/sections/ServicesSection';
import ProjectsSection from '@/sections/ProjectsSection';
import StatsSection from '@/sections/StatsSection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import ContactSection from '@/sections/ContactSection';

const App: React.FC = () => {
  const { lenisRef } = useLenis();

  return (
    <div className="relative min-h-screen bg-apex-bg overflow-x-hidden">
      {/* Premium Ambient Glow Lights */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-apex-accent/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-apex-accent/4 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-[450px] h-[450px] bg-apex-accent/6 rounded-full blur-[130px] pointer-events-none" />

      {/* Navigation */}
      <Navbar lenisRef={lenisRef} />

      {/* Main Content */}
      <main className="relative" style={{ zIndex: 1 }}>
        <HeroSection lenisRef={lenisRef} />
        <ManifestoSection />
        <ServicesSection />
        <ProjectsSection />
        <StatsSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
};

export default App;
