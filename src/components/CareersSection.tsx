import React, { useState } from 'react';
import {
  Briefcase,
  Search,
  MapPin,
  DollarSign,
  ArrowRight,
  Clock,
  CheckCircle2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { JOB_OPENINGS } from '../data/companyData';
import { Language, JobOpening } from '../types';

interface CareersSectionProps {
  lang: Language;
  onApplyJob: (job: JobOpening) => void;
}

export const CareersSection: React.FC<CareersSectionProps> = ({
  lang,
  onApplyJob,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');

  const filteredJobs = JOB_OPENINGS.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDept =
      selectedDept === 'all' ||
      job.departmentId.toLowerCase().includes(selectedDept.toLowerCase()) ||
      job.departmentEn.toLowerCase().includes(selectedDept.toLowerCase());
    return matchesSearch && matchesDept;
  });

  return (
    <section id="careers" className="py-24 bg-slate-900/40 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'KARIR & PELUANG BERGABUNG' : 'CAREERS & OPPORTUNITIES'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Bangun Masa Depan Teknologi Bersama <span className="text-cyan-400">Arya Startup</span>
              </>
            ) : (
              <>
                Build the Future of Deep Tech at <span className="text-cyan-400">Arya Startup</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            {lang === 'id'
              ? 'Kami terus mencari talenta rekayasa luar biasa yang berani memecahkan tantangan komputasi kompleks, menerapkan standar clean code, dan menciptakan dampak nyata bagi jutaan pengguna.'
              : 'We are expanding our elite squads. Join us to solve ambitious distributed computing and enterprise AI challenges with complete engineering freedom.'}
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === 'id' ? 'Cari posisi atau teknologi (e.g. Go, AI)...' : 'Search roles or stack (e.g. Rust, RAG)...'}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            {[
              { id: 'all', labelId: 'Semua Departemen', labelEn: 'All Departments' },
              { id: 'ai', labelId: 'Riset AI', labelEn: 'AI & ML' },
              { id: 'engineering', labelId: 'Core Engineering', labelEn: 'Engineering' },
              { id: 'cloud', labelId: 'Cloud & DevOps', labelEn: 'Cloud' },
              { id: 'security', labelId: 'Keamanan Siber', labelEn: 'Security' },
            ].map((dept) => (
              <button
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedDept === dept.id
                    ? 'bg-cyan-600 text-white shadow-md'
                    : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {lang === 'id' ? dept.labelId : dept.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Job Openings List */}
        <div className="space-y-4 mb-16">
          {filteredJobs.length === 0 ? (
            <div className="p-12 text-center bg-slate-950 rounded-2xl border border-slate-800">
              <p className="text-sm text-slate-400">
                {lang === 'id' ? 'Tidak ada posisi yang cocok dengan kata kunci pencarian Anda.' : 'No open positions matching your search query.'}
              </p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                id={`job-card-${job.id}`}
                className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-900/60 transition-all group flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[11px] font-semibold">
                      {lang === 'id' ? job.departmentId : job.departmentEn}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">
                      {job.type}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {job.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                    {lang === 'id' ? job.descriptionId : job.descriptionEn}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                      {lang === 'id' ? job.locationId : job.locationEn}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {lang === 'id' ? job.experienceId : job.experienceEn}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-emerald-400 font-semibold">
                      <DollarSign className="w-3.5 h-3.5" />
                      {job.salaryRange}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {job.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Apply Button */}
                <div className="shrink-0">
                  <button
                    id={`btn-apply-job-${job.id}`}
                    onClick={() => onApplyJob(job)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-cyan-950/30 transition-all hover:scale-105"
                  >
                    <span>{lang === 'id' ? 'Lamar Posisi Ini' : 'Apply for Role'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Talent Network Invitation */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-950/40 via-slate-900 to-cyan-950/40 border border-slate-800 text-center space-y-4">
          <h3 className="text-xl font-bold text-white">
            {lang === 'id' ? 'Tidak Menemukan Posisi yang Sesuai Spesialisasi Anda?' : 'Don’t See a Role Matching Your Exact Stack?'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {lang === 'id'
              ? 'Kami selalu terbuka untuk insinyur luar biasa, periset AI, dan product leaders. Kirimkan CV dan profil GitHub Anda langsung ke tim Talent Acquisition kami.'
              : 'We are always open to brilliant software minds. Send your CV and GitHub portfolio directly to our engineering leadership.'}
          </p>
          <a
            href="mailto:careers@aryastartup.com"
            id="btn-general-application"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all"
          >
            <span>Kirim General Application: careers@aryastartup.com</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
