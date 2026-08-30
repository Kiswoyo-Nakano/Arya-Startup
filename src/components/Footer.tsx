import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Globe,
  Mail,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  CheckCircle2,
  Phone,
  MapPin,
  FileText,
} from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS } from '../data/companyData';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onOpenConsultation,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - topOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Pre-Footer CTA Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-indigo-950/80 via-slate-800 to-blue-950/80 border border-indigo-500/20 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {lang === 'id' ? 'Siap Memulai Proyek Transformasi Digital?' : 'Ready to Transform Your Digital Infrastructure?'}
            </h3>
            <p className="text-slate-300 text-sm max-w-xl">
              {lang === 'id'
                ? 'Jadwalkan sesi konsultasi teknologi gratis dengan tim Solutions Architect Arya Startup.'
                : 'Schedule a free architectural discovery session with our Lead Solutions Architects.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenConsultation}
              id="btn-footer-consult"
              className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-xs transition-all text-xs flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'id' ? 'Konsultasi Proyek Gratis' : 'Book Free Consultation'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer Navigation & Details */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-blue-500 p-[1.5px]">
                <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                  <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-indigo-400 to-blue-400 text-sm">
                    ▲
                  </span>
                </div>
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                Arya<span className="text-indigo-400">Startup</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              {COMPANY_INFO.legalName} • {lang === 'id' ? COMPANY_INFO.taglineId : COMPANY_INFO.taglineEn}
            </p>

            <div className="space-y-2 text-slate-400 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.headquarters}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{COMPANY_INFO.contactEmail}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {lang === 'id' ? 'Navigasi Menu' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="hover:text-indigo-400 transition-colors"
                  >
                    {lang === 'id' ? item.labelId : item.labelEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Key Services & Expertise */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {lang === 'id' ? 'Keahlian Rekayasa' : 'Engineering Focus'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="text-slate-400">Enterprise High-Throughput Core</li>
              <li className="text-slate-400">Autonomous AI Agent Orchestration</li>
              <li className="text-slate-400">Cloud FinOps & Infrastructure Scaling</li>
              <li className="text-slate-400">Zero-Trust Cyber Security & Pentest</li>
              <li className="text-slate-400">Modern Headless & Omnichannel Tech</li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Certifications */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {lang === 'id' ? 'Buletin Riset Teknologi' : 'Tech Newsletter'}
            </h4>
            <p className="text-[11px] text-slate-400">
              {lang === 'id'
                ? 'Dapatkan riset AI & arsitektur sistem langsung ke inbox Anda setiap 2 minggu.'
                : 'Subscribe to bi-weekly engineering deep-dives.'}
            </p>

            {newsletterSubscribed ? (
              <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? 'Berhasil berlangganan!' : 'Subscribed successfully!'}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="email@perusahaan.com"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  id="btn-subscribe-newsletter"
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs transition-colors"
                >
                  {lang === 'id' ? 'Langganan Riset' : 'Subscribe'}
                </button>
              </form>
            )}

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName} ({COMPANY_INFO.name}). All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">ISO 27001 Security Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
