import React, { useState } from 'react';
import {
  Code2,
  Sparkles,
  Server,
  ShieldAlert,
  Palette,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Boxes,
  Zap,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/companyData';
import { Language, ServiceItem } from '../types';

interface ServicesSectionProps {
  lang: Language;
  onOpenConsultation: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onOpenConsultation,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelId: 'Semua Solusi', labelEn: 'All Solutions' },
    { id: 'engineering', labelId: 'Software & SaaS', labelEn: 'Software & SaaS' },
    { id: 'ai', labelId: 'AI & Machine Learning', labelEn: 'AI & Machine Learning' },
    { id: 'cloud', labelId: 'Cloud & DevOps', labelEn: 'Cloud & DevOps' },
    { id: 'security', labelId: 'Keamanan Siber', labelEn: 'Cybersecurity' },
    { id: 'design', labelId: 'UI/UX Design', labelEn: 'UI/UX Design' },
    { id: 'data', labelId: 'Big Data & BI', labelEn: 'Big Data & BI' },
  ];

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === activeCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'Server':
        return <Server className="w-6 h-6" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6" />;
      case 'Palette':
        return <Palette className="w-6 h-6" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6" />;
      default:
        return <Boxes className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-900/50 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Boxes className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'LAYANAN & SOLUSI TEKNOLOGI' : 'SERVICES & SOLUTIONS'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Solusi End-to-End untuk <span className="text-indigo-400">Keunggulan Bisnis</span> Anda
              </>
            ) : (
              <>
                End-to-End Solutions for <span className="text-indigo-400">Digital Supremacy</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            {lang === 'id'
              ? 'Dari rekayasa arsitektur awal hingga pemeliharaan 24/7. Kami mendampingi korporasi Anda membangun produk digital mission-critical dengan metodologi agile modern.'
              : 'From blueprint conceptualization to 24/7 high-availability operations. We partner with enterprises to ship mission-critical digital products.'}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`btn-service-cat-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 scale-105'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {lang === 'id' ? cat.labelId : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="rounded-3xl bg-slate-950 border border-slate-800/90 p-7 flex flex-col justify-between hover:border-indigo-500/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-indigo-950/30"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  {getServiceIcon(service.iconName)}
                </div>

                <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                  {lang === 'id' ? service.titleId : service.titleEn}
                </h3>

                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {lang === 'id' ? service.shortDescId : service.shortDescEn}
                </p>

                {/* Features List */}
                <div className="space-y-2 mb-6">
                  {(lang === 'id' ? service.featuresId : service.featuresEn).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div className="mb-6">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block mb-2">
                    Tech Stack:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-indigo-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Deliverables & Action */}
              <div className="pt-4 border-t border-slate-800/80">
                <button
                  id={`btn-consult-service-${service.id}`}
                  onClick={() =>
                    onOpenConsultation(
                      `Layanan: ${lang === 'id' ? service.titleId : service.titleEn}`
                    )
                  }
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-indigo-600 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
                >
                  <span>{lang === 'id' ? 'Konsultasikan Layanan' : 'Consult on Service'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Service Methodology / SLA Guarantee Strip */}
        <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="space-y-1">
            <span className="text-xs font-mono text-cyan-400 font-bold">01 • FAST DISCOVERY SPRINT</span>
            <h4 className="text-sm font-bold text-white">
              {lang === 'id' ? 'Blueprint Arsitektur 5 Hari' : '5-Day Architecture Blueprint'}
            </h4>
            <p className="text-xs text-slate-400">
              {lang === 'id'
                ? 'Analisis kebutuhan sistem, pemilihan tech stack, dan kalkulasi estimasi ROI sebelum mulai development.'
                : 'Thorough system requirements, stack selection, and estimated ROI calculation before kickoff.'}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono text-indigo-400 font-bold">02 • DEDICATED SENIOR SQUAD</span>
            <h4 className="text-sm font-bold text-white">
              {lang === 'id' ? 'Insinyur Berpengalaman Tinggi' : 'Elite Veteran Engineers'}
            </h4>
            <p className="text-xs text-slate-400">
              {lang === 'id'
                ? 'Tim insinyur tier-1 tanpa perantara freelance. Standar clean code dan CI/CD otomatis.'
                : 'Tier-1 dedicated in-house squads. Clean architecture and automated CI/CD standard.'}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono text-emerald-400 font-bold">03 • 24/7 SLA & 100% IP</span>
            <h4 className="text-sm font-bold text-white">
              {lang === 'id' ? 'Garansi SLA & Kepemilikan Hak Cipta' : 'SLA Guarantee & Full IP Handover'}
            </h4>
            <p className="text-xs text-slate-400">
              {lang === 'id'
                ? 'Seluruh hak cipta source code dan arsitektur diserahkan utuh kepada klien dengan dukungan maintenance 24/7.'
                : 'Complete source code and architecture ownership transferred with 24/7 production SLAs.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
