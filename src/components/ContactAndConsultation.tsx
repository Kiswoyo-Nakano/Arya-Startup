import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Sparkles,
  ShieldCheck,
  Building,
  CheckCircle2,
  Download,
  MessageCircle,
  Calendar,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, OFFICE_LOCATIONS } from '../data/companyData';
import { Language } from '../types';

interface ContactSectionProps {
  lang: Language;
  onOpenBrochure: () => void;
  initialTopic?: string;
}

export const ContactAndConsultation: React.FC<ContactSectionProps> = ({
  lang,
  onOpenBrochure,
  initialTopic,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    topic: initialTopic || 'Konsultasi Solusi AI & Cloud Enterprise',
    budget: 'Rp 100M - 300M ($10K - $30K)',
    message: '',
    requireNda: true,
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeOffice, setActiveOffice] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    // Trigger celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'HUBUNGI KAMI & KONSULTASI' : 'GET IN TOUCH & CONSULT'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Mari Mulai <span className="text-indigo-400">Transformasi Teknologi</span> Anda Hari Ini
              </>
            ) : (
              <>
                Let’s Architect Your Next <span className="text-indigo-400">Digital Breakthrough</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            {lang === 'id'
              ? 'Diskusikan tantangan arsitektur, otomatisasi AI, atau kebutuhan rekayasa software Anda bersama tim Technical Solutions Architect Arya Startup.'
              : 'Schedule a discovery session with our Lead Technical Architects. We provide preliminary blueprints and NDAs within 24 hours.'}
          </p>
        </div>

        {/* Main Grid: Contact Form & Office Hubs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          {/* Left Form */}
          <div className="lg:col-span-7 bg-slate-900/90 p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {lang === 'id' ? 'Permintaan Konsultasi Terkirim!' : 'Consultation Request Dispatched!'}
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  {lang === 'id'
                    ? `Terima kasih, ${formData.name}. Senior Solution Architect Arya Startup akan menghubungi Anda melalui email (${formData.email}) dan WhatsApp dalam waktu 1x24 jam kerja.`
                    : `Thank you, ${formData.name}. A Senior Solution Architect from Arya Startup will reach out to (${formData.email}) within 24 business hours.`}
                </p>
                <div className="pt-4 flex justify-center gap-3">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 rounded-xl transition-all"
                  >
                    {lang === 'id' ? 'Kirim Pesan Lain' : 'Send Another Inquiry'}
                  </button>
                  <a
                    href={`https://wa.me/6281188997700?text=Halo%20Arya%20Startup,%20saya%20${encodeURIComponent(
                      formData.name
                    )}%20ingin%20konsultasi%20mengenai%20${encodeURIComponent(formData.topic)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white rounded-xl shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat WhatsApp Langsung</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {lang === 'id' ? 'Nama Lengkap *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Hendra Pratama"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {lang === 'id' ? 'Email Perusahaan *' : 'Work Email *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="hendra@perusahaan.co.id"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {lang === 'id' ? 'No. WhatsApp / HP *' : 'Phone / WhatsApp *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+62 812-xxxx-xxxx"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {lang === 'id' ? 'Nama Perusahaan / Organisasi' : 'Company Name'}
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="PT Maju Digital Nusantara"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {lang === 'id' ? 'Topik Diskusi / Layanan' : 'Area of Interest'}
                    </label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Konsultasi Solusi AI & Cloud Enterprise">
                        {lang === 'id' ? 'AI & LLM Platform (AryaAI Matrix)' : 'AI & Autonomous LLM Agents'}
                      </option>
                      <option value="Infrastruktur Cloud & FinOps Optimization">
                        {lang === 'id' ? 'Cloud & FinOps (AryaScale Cloud)' : 'Cloud & FinOps Optimization'}
                      </option>
                      <option value="Keamanan Siber & Audit Kepatuhan PDP">
                        {lang === 'id' ? 'Keamanan Siber & UU PDP (AryaShield)' : 'Cybersecurity & Compliance'}
                      </option>
                      <option value="Rekayasa Perangkat Lunak Kustom & ERP">
                        {lang === 'id' ? 'Rekayasa Software Kustom & ERP' : 'Custom Software & SaaS Core'}
                      </option>
                      <option value="Kemitraan Strategis / Investasi">
                        {lang === 'id' ? 'Kemitraan Strategis / Lainnya' : 'Strategic Partnership'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {lang === 'id' ? 'Estimasi Anggaran Investasi' : 'Estimated Budget Range'}
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Rp 50M - 100M ($5K - $10K)">Rp 50M - 100M ($5K - $10K)</option>
                      <option value="Rp 100M - 300M ($10K - $30K)">Rp 100M - 300M ($10K - $30K)</option>
                      <option value="Rp 300M - 800M ($30K - $80K)">Rp 300M - 800M ($30K - $80K)</option>
                      <option value="> Rp 800M (Enterprise Scale Tier-1)">&gt; Rp 800M (Enterprise Tier-1)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {lang === 'id' ? 'Deskripsi Kebutuhan / Ringkasan Proyek' : 'Project Requirements / Brief'}
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      lang === 'id'
                        ? 'Ceritakan tentang tantangan sistem saat ini, target timeline, atau spesifikasi teknologi yang diinginkan...'
                        : 'Describe current system pain points, target milestones, and desired architectural outcomes...'
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* NDA Checkbox */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="chk-nda"
                    checked={formData.requireNda}
                    onChange={(e) => setFormData({ ...formData, requireNda: e.target.checked })}
                    className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  />
                  <label htmlFor="chk-nda" className="text-xs text-slate-400 cursor-pointer flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{lang === 'id' ? 'Kirimkan draf NDA (Non-Disclosure Agreement) bilateral terlebih dahulu' : 'Require bilateral mutual NDA execution'}</span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  id="btn-submit-consultation"
                  className="w-full py-4 bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/30 text-sm transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Kirim Permintaan Konsultasi' : 'Submit Consultation Request'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Office Hubs & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Box */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>{lang === 'id' ? 'Kontak Langsung Korporasi' : 'Direct Executive Lines'}</span>
              </h3>

              <div className="space-y-3 text-xs">
                <a
                  href={`mailto:${COMPANY_INFO.contactEmail}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">Email Bisnis Umum</span>
                    <span className="font-mono">{COMPANY_INFO.contactEmail}</span>
                  </div>
                </a>

                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">Hotline Korporasi</span>
                    <span className="font-mono">{COMPANY_INFO.phone}</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/6281316097732"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-emerald-900/40 hover:border-emerald-500 text-slate-300 hover:text-emerald-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">WhatsApp Business 24/7</span>
                    <span className="font-mono font-bold text-emerald-400">{COMPANY_INFO.whatsapp}</span>
                  </div>
                </a>
              </div>

              {/* Download Brochure CTA */}
              <div className="pt-2">
                <button
                  id="btn-contact-download-brochure"
                  onClick={onOpenBrochure}
                  className="w-full flex items-center justify-center gap-2 p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 rounded-xl transition-all"
                >
                  <Download className="w-4 h-4 text-indigo-400" />
                  <span>{lang === 'id' ? 'Download Company Profile 2026 (PDF)' : 'Download Company Profile (PDF)'}</span>
                </button>
              </div>
            </div>

            {/* Office Hub Selector */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Building className="w-4 h-4 text-cyan-400" />
                  <span>{lang === 'id' ? 'Pusat Operasional Kami' : 'Our Office Hubs'}</span>
                </h3>
              </div>

              {/* Office Tabs */}
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                {OFFICE_LOCATIONS.map((loc, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveOffice(idx)}
                    className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                      activeOffice === idx
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {loc.city.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Active Office Details */}
              {(() => {
                const curOffice = OFFICE_LOCATIONS[activeOffice];
                return (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs text-slate-300">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{curOffice.city}</span>
                      <span className="text-[10px] text-cyan-400 font-mono">
                        {lang === 'id' ? curOffice.badgeId : curOffice.badgeEn}
                      </span>
                    </div>

                    <p className="text-slate-400 leading-relaxed flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                      <span>{curOffice.address}</span>
                    </p>

                    <div className="flex items-center gap-2 text-slate-400 pt-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{lang === 'id' ? curOffice.hoursId : curOffice.hoursEn}</span>
                    </div>

                    <div className="pt-2 border-t border-slate-900 text-[11px] font-mono text-slate-500">
                      GPS: {curOffice.latLngText}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
