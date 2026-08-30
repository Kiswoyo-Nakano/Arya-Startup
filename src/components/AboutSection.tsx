import React, { useState } from 'react';
import {
  Building2,
  Award,
  Target,
  Compass,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Users,
  Globe2,
  Calendar,
  Sparkles,
  ArrowRight,
  BadgeCheck,
} from 'lucide-react';
import { COMPANY_INFO, COMPANY_MILESTONES } from '../data/companyData';
import { Language } from '../types';

interface AboutSectionProps {
  lang: Language;
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  lang,
  onOpenConsultation,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'values' | 'milestones'>('overview');

  const coreValues = [
    {
      icon: Zap,
      titleId: 'Rekayasa Presisi & Zero-Downtime',
      titleEn: 'Precision Engineering & High Reliability',
      descId: 'Kami mengutamakan arsitektur tahan banting dengan uji beban ekstrem, clean code, dan ketersediaan 99.98%+ SLA.',
      descEn: 'Prioritizing resilient architectures with extreme stress testing, clean modular code, and 99.98%+ SLA availability.',
    },
    {
      icon: ShieldCheck,
      titleId: 'Keamanan Data & Standar ISO',
      titleEn: 'Enterprise Security & ISO Compliance',
      descId: 'Kepatuhan standar ISO 27001:2022, enkripsi zero-knowledge, dan kepatuhan penuh regulasi UU Perlindungan Data Pribadi (PDP).',
      descEn: 'Full compliance with ISO 27001:2022, zero-knowledge encryption, and strict data privacy regulations.',
    },
    {
      icon: Sparkles,
      titleId: 'AI Terapan Berdampak ROI Nyata',
      titleEn: 'Applied AI with Measurable ROI',
      descId: 'Bukan sekadar eksperimen AI, kami mengintegrasikan model otonom yang langsung memotong biaya dan melipatgandakan produktivitas.',
      descEn: 'Moving beyond AI hype by deploying autonomous models that measurably reduce operational costs and accelerate growth.',
    },
    {
      icon: Users,
      titleId: 'Kemitraan Jangka Panjang',
      titleEn: 'Long-Term Strategic Co-Innovation',
      descId: 'Kami memposisikan diri sebagai mitra teknologi strategis, mendampingi transformasi dari tahap perancangan hingga ekspansi global.',
      descEn: 'Acting as an invested technology partner, guiding systems from initial discovery through to massive global rollout.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Building2 className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Tentang Arya Startup' : 'About Arya Startup'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Membangun Fondasi Digital{' '}
                <span className="text-indigo-600">Terpercaya & Berkelanjutan</span>
              </>
            ) : (
              <>
                Building Resilient & Scalable{' '}
                <span className="text-indigo-600">Digital Foundations</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {lang === 'id'
              ? 'Didirikan pada tahun 2021 oleh tim insinyur senior dan arsitek sistem, PT Arya Teknologi Nusantara berkembang menjadi perusahaan rekayasa teknologi terdepan dengan 140+ talenta ahli dan portofolio di berbagai industri strategis.'
              : 'Founded in 2021 by veteran system architects, PT Arya Teknologi Nusantara has grown into a premier technology engineering firm with 140+ specialized engineers powering critical industries across APAC.'}
          </p>
        </div>

        {/* Vision & Mission Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Vision */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-50/70 to-slate-50 border border-indigo-100 shadow-xs relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-5 shadow-xs">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              {lang === 'id' ? 'Visi Perusahaan' : 'Our Corporate Vision'}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Menjadi lokomotif inovasi teknologi terdepan dari Asia Tenggara yang diakui secara global dalam menghadirkan solusi perangkat lunak mission-critical dan orkestrasi kecerdasan buatan terpercaya.'
                : 'To become Southeast Asia’s most trusted global technology powerhouse delivering mission-critical software architectures and state-of-the-art enterprise AI systems.'}
            </p>
          </div>

          {/* Mission */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-50/70 to-slate-50 border border-blue-100 shadow-xs relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 shadow-xs">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              {lang === 'id' ? 'Misi Perusahaan' : 'Our Mission'}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  {lang === 'id'
                    ? 'Merancang dan membangun arsitektur digital berkecepatan tinggi dengan tingkat keandalan 99.98%+.'
                    : 'Engineer resilient, ultra-low latency digital platforms guaranteeing 99.98%+ uptime SLA.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  {lang === 'id'
                    ? 'Mempercepat adopsi kecerdasan buatan (AI) yang aman, etis, dan memberikan ROI terukur bagi mitra bisnis.'
                    : 'Democratize applied AI adoption with zero-trust security and quantifiable business return.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  {lang === 'id'
                    ? 'Mengembangkan talenta rekayasa teknologi kelas dunia dengan budaya inovasi tanpa henti.'
                    : 'Cultivate premier software engineering talent driven by continuous curiosity and craft.'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              {lang === 'id' ? 'Nilai Utama & Pilar Keunggulan' : 'Core Values & Engineering Pillars'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              {lang === 'id'
                ? 'Prinsip kerja yang memandu setiap baris kode dan keputusan arsitektur kami.'
                : 'The fundamental engineering philosophies guiding every system we architect.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-indigo-200 hover:shadow-sm transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mb-2">
                    {lang === 'id' ? val.titleId : val.titleEn}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'id' ? val.descId : val.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Company Journey / Milestones */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? 'Perjalanan Kami' : 'Growth Milestones'}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                {lang === 'id' ? 'Kilas Jejak Transformasi (2021 - 2026)' : 'Our Journey from 2021 to 2026'}
              </h3>
            </div>
            <div className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3.5 py-1.5 rounded-full w-fit">
              Series A Funded • 140+ Team
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {COMPANY_MILESTONES.slice(0, 4).map((m, idx) => (
              <div key={idx} className="relative space-y-2 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <div className="text-xl font-extrabold text-indigo-600 font-display">
                  {m.year}
                </div>
                <h4 className="text-sm font-bold text-slate-900">
                  {lang === 'id' ? m.titleId : m.titleEn}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {lang === 'id' ? m.descId : m.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Compliances Bar */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600">
              <BadgeCheck className="w-4 h-4" />
              <span>{lang === 'id' ? 'Sertifikasi & Kepatuhan Resmi' : 'Accreditations & Compliance'}</span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-slate-900">
              {lang === 'id'
                ? 'Teruji dengan Standar Keamanan & Kualitas Internasional'
                : 'Audited Against Stringent Global Security Standards'}
            </h4>
            <p className="text-xs text-slate-500 max-w-xl">
              {lang === 'id'
                ? 'Seluruh proses rekayasa sistem kami telah lulus audit ketat dan tersertifikasi resmi oleh badan akreditasi global.'
                : 'All engineering methodologies and datacenter operations are audited and certified by global compliance bodies.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {COMPANY_INFO.certifications.map((cert, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs"
              >
                ✓ {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
