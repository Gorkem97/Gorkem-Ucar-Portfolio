import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ProjectsSection } from './components/ProjectsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF5EB] text-[#1E232A] flex flex-col selection:bg-[#F5AF38]/30 selection:text-[#1F5A63]">
      <Navbar />

      {/* Order: who I am -> proof (work) -> background -> tools -> extras -> contact */}
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <ExperienceTimeline />
        <SkillsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
