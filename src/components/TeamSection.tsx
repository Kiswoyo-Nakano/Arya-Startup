import React, { useState } from 'react';
import {
  Users,
  Linkedin,
  Github,
  Twitter,
  Award,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Building,
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data/companyData';
import { Language, TeamMember } from '../types';

interface TeamSectionProps {
  lang: Language;
  onOpenConsultation: () => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({
  lang,
  onOpenConsultation,
}) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section id="management" className="py-20 md:py-28 bg-slate-50 bg-tech-dots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Users className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Profil Manajemen & Kepemimpinan' : 'Executive Leadership Profile'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Dipimpin oleh Para Pakar{' '}
                <span className="text-indigo-600">Teknologi & Inovator Industri</span>
              </>
            ) : (
              <>
                Led by World-Class{' '}
                <span className="text-indigo-600">Architects & Tech Pioneers</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {lang === 'id'
              ? 'Jajaran manajemen Arya Startup memiliki rekam jejak kepemimpinan rekayasa perangkat lunak di Silicon Valley, unicorn regional, dan institusi riset kecerdasan buatan global.'
              : 'Our executive leaders bring proven experience from Silicon Valley tech giants, regional unicorns, and leading global artificial intelligence laboratories.'}
          </p>
        </div>

        {/* Management Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              id={`management-card-${member.id}`}
              className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Profile Header with Avatar */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-100 group-hover:border-indigo-500 transition-colors shadow-xs"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-slate-900 truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-indigo-600 mb-1">
                      {lang === 'id' ? member.roleId : member.roleEn}
                    </p>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      {member.social.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-indigo-600 transition-colors p-1"
                          aria-label={`${member.name} LinkedIn`}
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.social.github && (
                        <a
                          href={member.social.github}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-slate-900 transition-colors p-1"
                          aria-label={`${member.name} GitHub`}
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a
                          href={member.social.twitter}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-sky-500 transition-colors p-1"
                          aria-label={`${member.name} Twitter`}
                        >
                          <Twitter className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {lang === 'id' ? member.bioId : member.bioEn}
                </p>
              </div>

              {/* Credentials / Badges */}
              <div className="pt-4 border-t border-slate-100">
                <p className="text-[10px] uppercase font-bold text-slate-400 mb-2 tracking-wider">
                  {lang === 'id' ? 'Kredensial & Rekam Jejak' : 'Credentials & Background'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {member.credentials.map((cred, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium text-[11px] border border-slate-200/60"
                    >
                      {cred}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Culture & Governance Callout */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-xl font-bold text-slate-900">
              {lang === 'id'
                ? 'Tertarik Berdiskusi Langsung dengan Tim Arsitek & Manajemen Kami?'
                : 'Want to Consult Directly with our Executive Engineering Team?'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              {lang === 'id'
                ? 'Kami siap mendengarkan tantangan bisnis Anda dan merumuskan solusi teknologi yang tepat sasaran.'
                : 'Schedule a high-level strategic alignment session with our Principal Architects and C-level team.'}
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            id="btn-management-consult"
            className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-all shadow-xs shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-indigo-200" />
            <span>{lang === 'id' ? 'Jadwalkan Diskusi Eksekutif' : 'Schedule Executive Session'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
