import React from 'react';
import { LangProvider } from './i18n';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LangProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        {/* Order: who I am -> proof (work) -> background & skills -> contact */}
        <main className="flex-1">
          <Hero />
          <ProjectsSection />
          <ExperienceTimeline />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}
