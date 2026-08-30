import React, { useState } from 'react';
import {
  FolderGit2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  ExternalLink,
  Layers,
  BarChart3,
  Cpu,
} from 'lucide-react';
import { CASE_STUDIES } from '../data/companyData';
import { Language, CaseStudy } from '../types';

interface CaseStudiesSectionProps {
  lang: Language;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  lang,
  onSelectCaseStudy,
  onOpenConsultation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelId: 'Semua Proyek', labelEn: 'All Projects' },
    { id: 'fintech', labelId: 'Perbankan & FinTech', labelEn: 'Banking & FinTech' },
    { id: 'logistics', labelId: 'Logistik & IoT', labelEn: 'Logistics & IoT' },
    { id: 'health', labelId: 'Kesehatan & Medis', labelEn: 'Healthcare AI' },
    { id: 'ecommerce', labelId: 'Ritel & E-Commerce', labelEn: 'Retail & Commerce' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.category === selectedCategory);

  return (
    <section id="projects" className="py-20 md:py-28 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Portofolio & Rekayasa Proyek' : 'Featured Projects & Portfolio'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Kisah Sukses Transformasi &{' '}
                <span className="text-indigo-600">Proyek Unggulan</span>
              </>
            ) : (
              <>
                Proven Impact &{' '}
                <span className="text-indigo-600">Engineering Case Studies</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {lang === 'id'
              ? 'Jelajahi bagaimana arsitektur perangkat lunak dan solusi AI Arya Startup memecahkan tantangan rumit dan mendongkrak efisiensi bisnis klien kami.'
              : 'Explore how our high-performance software systems and custom AI deployments drive measurable ROI and mission-critical resilience.'}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`filter-project-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/80'
                }`}
              >
                {lang === 'id' ? cat.labelId : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="rounded-3xl bg-slate-50 border border-slate-200 overflow-hidden hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Project Image Header */}
                {project.image && (
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-200">
                    <img
                      src={project.image}
                      alt={project.client}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    
                    {/* Floating Badges */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md text-xs font-bold text-slate-900 shadow-xs">
                        {project.client}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider block mb-1">
                        {lang === 'id' ? project.industryId : project.industryEn}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug line-clamp-2">
                        {lang === 'id' ? project.titleId : project.titleEn}
                      </h3>
                    </div>
                  </div>
                )}

                {/* Card Body */}
                <div className="p-6 sm:p-7 space-y-5">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === 'id' ? project.summaryId : project.summaryEn}
                  </p>

                  {/* Measured Results Metrics */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {project.results.slice(0, 4).map((res, rIdx) => (
                      <div
                        key={rIdx}
                        className="p-3 rounded-xl bg-white border border-slate-200/80 shadow-2xs"
                      >
                        <div className="text-lg sm:text-xl font-extrabold text-indigo-600 font-display">
                          {res.metric}
                        </div>
                        <div className="text-[11px] font-medium text-slate-600 line-clamp-1">
                          {lang === 'id' ? res.labelId : res.labelEn}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-2">
                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-2 tracking-wider">
                      {lang === 'id' ? 'Teknologi yang Digunakan' : 'Technologies Deployed'}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 font-mono text-[11px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer / Action */}
              <div className="p-6 sm:p-7 pt-0 flex items-center justify-between gap-3 border-t border-slate-200/60 mt-4">
                <button
                  onClick={() => onSelectCaseStudy(project)}
                  id={`btn-view-project-${project.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-800 hover:text-indigo-700 text-xs font-bold transition-all shadow-2xs"
                >
                  <span>{lang === 'id' ? 'Pelajari Studi Kasus Lengkap' : 'Read Full Case Study'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Project Inquiry CTA */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-indigo-50 via-blue-50 to-indigo-50 border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2">
            <h4 className="text-2xl font-bold text-slate-900">
              {lang === 'id'
                ? 'Punya Visi Proyek Serupa untuk Perusahaan Anda?'
                : 'Have a Similar Complex Project in Mind?'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              {lang === 'id'
                ? 'Diskusikan estimasi ruang lingkup, arsitektur teknis, dan timeline implementasi bersama tim Solutions Architect kami.'
                : 'Discuss scope, technical roadmap, and deployment timeline directly with our Lead Architects.'}
            </p>
          </div>

          <button
            onClick={() => onOpenConsultation('Konsultasi Estimasi Proyek Baru')}
            id="btn-projects-cta-consult"
            className="px-7 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-all shadow-xs shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-indigo-200" />
            <span>{lang === 'id' ? 'Konsultasi Kebutuhan Proyek' : 'Discuss Project Scope'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
