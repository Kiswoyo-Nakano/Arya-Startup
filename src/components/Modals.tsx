import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Send,
  Download,
  CheckCircle2,
  Building,
  ShieldCheck,
  Calendar,
  Clock,
  Briefcase,
  FileText,
  ExternalLink,
  ChevronRight,
  Zap,
  Star,
  Quote,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CaseStudy, Language } from '../types';
import { COMPANY_INFO } from '../data/companyData';

// 1. Consultation / Project Discovery Modal
interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialTopic?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialTopic,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    topic: initialTopic || 'Konsultasi Solusi Enterprise & AI',
    budget: 'Rp 100M - 300M ($10K - $30K)',
    message: '',
    requireNda: true,
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.5 } });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          id="btn-close-consultation-modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {lang === 'id' ? 'Jadwal Konsultasi Diterima!' : 'Consultation Scheduled!'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
              {lang === 'id'
                ? `Terima kasih, ${formData.name}. Lead Architect Arya Startup akan menghubungi ${formData.email} dalam waktu 24 jam untuk mengirimkan link Google Meet dan draft NDA.`
                : `Thank you, ${formData.name}. Our Lead Solutions Architect will reach out to ${formData.email} with meeting invites and NDA within 24 business hours.`}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl"
            >
              {lang === 'id' ? 'Selesai' : 'Close'}
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold mb-1">
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'id' ? 'KONSULTASI SOLUSI TEKNOLOGI' : 'DISCOVERY CONSULTATION'}</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
              {lang === 'id' ? 'Jadwalkan Diskusi dengan Lead Architect' : 'Book Session with Lead Architects'}
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              {lang === 'id'
                ? 'Sesi eksplorasi arsitektur 45 menit tanpa komitmen. Termasuk analisis kebutuhan, rekomendasi stack, dan estimasi waktu.'
                : '45-minute zero-commitment discovery session including architecture evaluation and timeline roadmap.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === 'id' ? 'Nama Lengkap *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Budi Wicaksono"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === 'id' ? 'Email Bisnis / Kantor *' : 'Business Email *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="budi@perusahaan.com"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === 'id' ? 'Nama Perusahaan / Organisasi' : 'Company / Organization'}
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="PT Sinar Digital"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    {lang === 'id' ? 'Nomor WhatsApp / Kontak' : 'Phone / WhatsApp'}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+62 812-3456-7890"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  {lang === 'id' ? 'Fokus Kebutuhan Solusi' : 'Primary Scope of Interest'}
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white"
                >
                  <option value="Konsultasi Solusi Enterprise & AI">
                    Rekayasa Perangkat Lunak & AI Mission-Critical
                  </option>
                  <option value="Modernisasi Cloud & Migrasi High-Scale">
                    Modernisasi Cloud, DevOps & FinOps
                  </option>
                  <option value="Sistem FinTech & Anti-Fraud">
                    Arsitektur Transaksi FinTech & Keamanan Siber
                  </option>
                  <option value="Solusi Logistik & Telemetri IoT">
                    Logistik Cerdas & Telemetri IoT
                  </option>
                  <option value="Lainnya">Kebutuhan Kustom Lainnya</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  {lang === 'id' ? 'Catatan Singkat Proyek / Tantangan' : 'Brief Project Notes'}
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={
                    lang === 'id'
                      ? 'Ceritakan secara singkat target sistem, volume pengguna, atau kendala performa saat ini...'
                      : 'Describe your high-level system requirements, scale targets, or current bottlenecks...'
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              {/* NDA Checkbox */}
              <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="nda-checkbox"
                  checked={formData.requireNda}
                  onChange={(e) => setFormData({ ...formData, requireNda: e.target.checked })}
                  className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="nda-checkbox" className="text-[11px] text-indigo-900 cursor-pointer">
                  <span className="font-bold">{lang === 'id' ? 'Jaminan Kerahasiaan (NDA):' : 'Strict NDA:'}</span>{' '}
                  {lang === 'id'
                    ? 'Saya menginginkan draft Perjanjian Kerahasiaan (NDA) standar ISO 27001 ditandatangani sebelum diskusi teknis mendalam.'
                    : 'Send standard ISO 27001 mutual NDA prior to discovery session.'}
                </label>
              </div>

              <button
                type="submit"
                id="btn-submit-consultation"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'id' ? 'Kirim Permintaan Konsultasi' : 'Submit Consultation Request'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

// 2. Case Study / Project Detail Modal
interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  lang: Language;
  onOpenConsultation: (topic?: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  lang,
  onOpenConsultation,
}) => {
  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          id="btn-close-project-modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold">
            <span>{caseStudy.client}</span>
            <span>•</span>
            <span>{lang === 'id' ? caseStudy.industryId : caseStudy.industryEn}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {lang === 'id' ? caseStudy.titleId : caseStudy.titleEn}
          </h3>
        </div>

        {/* Project Image Banner */}
        {caseStudy.image && (
          <div className="rounded-2xl overflow-hidden mb-6 h-56 w-full border border-slate-200">
            <img
              src={caseStudy.image}
              alt={caseStudy.client}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {caseStudy.results.map((res, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-xl font-extrabold text-indigo-600 font-display">
                {res.metric}
              </div>
              <div className="text-[11px] font-medium text-slate-600">
                {lang === 'id' ? res.labelId : res.labelEn}
              </div>
            </div>
          ))}
        </div>

        {/* Problem & Solution Breakdown */}
        <div className="space-y-4 mb-6">
          <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-100">
            <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wider mb-1">
              {lang === 'id' ? 'Tantangan Bisnis & Teknis' : 'Problem Statement'}
            </h4>
            <p className="text-xs text-rose-800 leading-relaxed">
              {lang === 'id' ? caseStudy.problemId : caseStudy.problemEn}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
            <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">
              {lang === 'id' ? 'Solusi & Arsitektur yang Dibangun' : 'Architecture & Solution'}
            </h4>
            <p className="text-xs text-emerald-800 leading-relaxed">
              {lang === 'id' ? caseStudy.solutionId : caseStudy.solutionEn}
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-6">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            {lang === 'id' ? 'Teknologi Terpasang' : 'Deployed Tech Stack'}
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {caseStudy.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-mono text-[11px]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Client Endorsement Quote */}
        {caseStudy.testimonial && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-6">
            <div className="flex items-start gap-3">
              <img
                src={caseStudy.testimonial.avatar}
                alt={caseStudy.testimonial.author}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
              />
              <div className="space-y-1">
                <p className="text-xs text-slate-700 italic">
                  "{lang === 'id' ? caseStudy.testimonial.quoteId : caseStudy.testimonial.quoteEn}"
                </p>
                <div className="text-[11px] font-bold text-slate-900">
                  {caseStudy.testimonial.author}
                </div>
                <div className="text-[10px] text-slate-500">
                  {caseStudy.testimonial.role}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal Action */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
          >
            {lang === 'id' ? 'Tutup' : 'Close'}
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation(`Konsultasi Solusi Serupa dengan ${caseStudy.client}`);
            }}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Diskusikan Solusi Serupa' : 'Discuss Similar Solution'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Company Profile PDF Brochure Modal
interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      confetti({ particleCount: 50, spread: 50 });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
        <button
          onClick={onClose}
          id="btn-close-brochure-modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto shadow-2xs">
            <FileText className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-1">
              Arya Startup Company Profile 2026
            </h3>
            <p className="text-xs text-slate-500">
              PT Arya Teknologi Nusantara • Enterprise Edition (PDF • 14.8 MB)
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs text-slate-600 space-y-2">
            <div className="font-bold text-slate-800 mb-1">
              {lang === 'id' ? 'Daftar Isi Dokumen Profil:' : 'Included in the Profile:'}
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>{lang === 'id' ? 'Struktur Perusahaan & Legalitas Resmi' : 'Company Governance & Legal Registry'}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>{lang === 'id' ? 'Kredensial Eksekutif & Tim Arsitek' : 'Executive Credentials & Key Personnel'}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>{lang === 'id' ? 'Portofolio & Studi Kasus FinTech, Medis, Logistik' : 'Case Studies across FinTech & Logistics'}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>{lang === 'id' ? 'Sertifikat ISO 27001, SOC 2 & Bukti Kepatuhan' : 'ISO 27001 & Compliance Attestations'}</span>
            </div>
          </div>

          <button
            onClick={handleDownload}
            disabled={downloading}
            id="btn-download-pdf-confirm"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-xs disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>
              {downloading
                ? (lang === 'id' ? 'Menyiapkan Unduhan PDF...' : 'Preparing PDF File...')
                : (lang === 'id' ? 'Unduh Profil Perusahaan (PDF)' : 'Download PDF Profile')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
