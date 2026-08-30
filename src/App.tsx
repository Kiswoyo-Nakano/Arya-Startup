import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TeamSection } from './components/TeamSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { Footer } from './components/Footer';
import {
  ConsultationModal,
  CaseStudyModal,
} from './components/Modals';
import { Language, CaseStudy } from './types';
import { MessageCircle, Sparkles, Calendar } from 'lucide-react';

export function App() {
  const [lang, setLang] = useState<Language>('id');

  // Modal states
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [consultModalTopic, setConsultModalTopic] = useState<string | undefined>(undefined);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const handleOpenConsultation = (topic?: string) => {
    setConsultModalTopic(topic);
    setIsConsultModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-600 selection:text-white relative font-sans antialiased overflow-x-hidden">
      {/* 1. Top Navigation Bar */}
      <Navbar
        lang={lang}
        onLanguageToggle={() => setLang(lang === 'id' ? 'en' : 'id')}
      />

      <main>
        {/* Section 1: Beranda (Home) */}
        <HeroSection
          lang={lang}
          onOpenConsultation={(topic) => handleOpenConsultation(topic)}
        />

        {/* Section 2: Tentang Kami (About Us) */}
        <AboutSection
          lang={lang}
          onOpenConsultation={() => handleOpenConsultation('Konsultasi Kemitraan')}
        />

        {/* Section 3: Profil Manajemen (Management Profile) */}
        <TeamSection
          lang={lang}
          onOpenConsultation={() => handleOpenConsultation('Sesi Diskusi Eksekutif')}
        />

        {/* Section 4: Proyek (Projects & Case Studies) */}
        <CaseStudiesSection
          lang={lang}
          onSelectCaseStudy={(study) => setSelectedCaseStudy(study)}
          onOpenConsultation={(topic) => handleOpenConsultation(topic)}
        />

        {/* Section 5: Testimoni (Testimonials & Trust) */}
        <TestimonialsAndFaq
          lang={lang}
          onOpenConsultation={() => handleOpenConsultation('Konsultasi Solusi')}
        />
      </main>

      {/* Modern Enterprise Footer */}
      <Footer
        lang={lang}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Floating Fast Contact Shortcuts */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end">
        <a
          href="https://wa.me/6281316097732?text=Halo%20Arya%20Startup,%20saya%20tertarik%20untuk%20konsultasi%20solusi%20teknologi."
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Business Direct"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-900/20 hover:scale-105 transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline font-semibold">Chat WhatsApp</span>
        </a>

        <button
          onClick={() => handleOpenConsultation()}
          aria-label="Book Discovery Session"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-900/20 hover:scale-105 transition-all"
        >
          <Calendar className="w-4 h-4 text-indigo-200" />
          <span className="hidden sm:inline font-semibold">
            {lang === 'id' ? 'Jadwalkan Konsultasi' : 'Book Discovery'}
          </span>
        </button>
      </div>

      {/* Modals Suite */}
      <ConsultationModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        lang={lang}
        initialTopic={consultModalTopic}
      />

      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        lang={lang}
        onOpenConsultation={(topic) => handleOpenConsultation(topic)}
      />
    </div>
  );
}

export default App;
