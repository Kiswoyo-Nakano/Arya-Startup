import React, { useState } from 'react';
import {
  Calculator,
  Sparkles,
  ArrowRight,
  Shield,
  Clock,
  Users,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import { Language } from '../types';

interface CostEstimatorProps {
  lang: Language;
  onOpenConsultationWithScope: (scopeSummary: string) => void;
}

export const CostEstimatorSection: React.FC<CostEstimatorProps> = ({
  lang,
  onOpenConsultationWithScope,
}) => {
  const [serviceType, setServiceType] = useState<'ai' | 'software' | 'cloud' | 'security' | 'mobile'>('ai');
  const [scale, setScale] = useState<'mvp' | 'scaleup' | 'enterprise'>('scaleup');
  const [timeline, setTimeline] = useState<'fast' | 'standard' | 'dedicated'>('standard');
  const [addonSla, setAddonSla] = useState(true);
  const [addonSecurity, setAddonSecurity] = useState(true);
  const [addonMultiRegion, setAddonMultiRegion] = useState(false);

  // Dynamic price calculation
  const getCalculation = () => {
    let baseIdr = 75000000; // Base IDR
    if (serviceType === 'ai') baseIdr = 120000000;
    if (serviceType === 'software') baseIdr = 95000000;
    if (serviceType === 'cloud') baseIdr = 80000000;
    if (serviceType === 'security') baseIdr = 65000000;
    if (serviceType === 'mobile') baseIdr = 85000000;

    // Scale multiplier
    let scaleMult = 1.0;
    if (scale === 'mvp') scaleMult = 0.8;
    if (scale === 'scaleup') scaleMult = 1.4;
    if (scale === 'enterprise') scaleMult = 2.5;

    // Timeline multiplier
    let timeMult = 1.0;
    if (timeline === 'fast') timeMult = 1.25; // Expedited delivery
    if (timeline === 'standard') timeMult = 1.0;
    if (timeline === 'dedicated') timeMult = 2.2; // 6-month squad

    let total = baseIdr * scaleMult * timeMult;

    if (addonSla) total += 15000000;
    if (addonSecurity) total += 20000000;
    if (addonMultiRegion) total += 25000000;

    const minIdr = Math.round(total * 0.9);
    const maxIdr = Math.round(total * 1.15);

    const minUsd = Math.round(minIdr / 16000);
    const maxUsd = Math.round(maxIdr / 16000);

    return { minIdr, maxIdr, minUsd, maxUsd };
  };

  const { minIdr, maxIdr, minUsd, maxUsd } = getCalculation();

  const handleRequestQuote = () => {
    const serviceName =
      serviceType === 'ai'
        ? 'AI & Autonomous LLM Agents'
        : serviceType === 'software'
        ? 'Enterprise SaaS & Software'
        : serviceType === 'cloud'
        ? 'Cloud DevOps & FinOps'
        : serviceType === 'security'
        ? 'Cybersecurity & Pentest'
        : 'Mobile & Web Omnichannel';

    const summary = `Estimasi Proyek: [${serviceName}] • Skala: ${scale.toUpperCase()} • Model: ${timeline.toUpperCase()} • Estimasi Biaya: Rp ${(
      minIdr / 1000000
    ).toFixed(0)}M - Rp ${(maxIdr / 1000000).toFixed(0)}M ($${minUsd.toLocaleString()} - $${maxUsd.toLocaleString()})`;

    onOpenConsultationWithScope(summary);
  };

  return (
    <section id="estimator" className="py-24 bg-slate-900/40 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'KALKULATOR ESTIMASI PROYEK INTERAKTIF' : 'INTERACTIVE PROJECT ESTIMATOR'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Hitung Estimasi Anggaran & <span className="text-indigo-400">Timeline Proyek</span> Anda
              </>
            ) : (
              <>
                Estimate Your Project Budget & <span className="text-indigo-400">Delivery Timeline</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            {lang === 'id'
              ? 'Transparansi tanpa biaya tersembunyi. Sesuaikan lingkup kebutuhan teknologi Anda untuk mendapatkan estimasi investasi awal dan spesifikasi tim rekayasa.'
              : 'Complete transparency with zero hidden fees. Configure your architectural scope to receive instant ballpark investment ranges.'}
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 shadow-xl">
            {/* Step 1: Service Type */}
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
                1. {lang === 'id' ? 'Pilih Kategori Solusi:' : 'Select Solution Type:'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'ai', labelId: 'AI & LLM Agents', labelEn: 'AI & LLM Agents' },
                  { id: 'software', labelId: 'Enterprise SaaS', labelEn: 'Enterprise SaaS' },
                  { id: 'cloud', labelId: 'Cloud & FinOps', labelEn: 'Cloud & FinOps' },
                  { id: 'security', labelId: 'Security & Pentest', labelEn: 'Security & Pentest' },
                  { id: 'mobile', labelId: 'Mobile & Web App', labelEn: 'Mobile & Web App' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setServiceType(s.id as any)}
                    className={`p-3 rounded-xl text-xs font-semibold text-left transition-all border ${
                      serviceType === s.id
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang === 'id' ? s.labelId : s.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Scale & User Base */}
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
                2. {lang === 'id' ? 'Skala Pengguna & Kompleksitas:' : 'Target User Scale & Complexity:'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'mvp', title: 'Startup / MVP', descId: '< 20K Pengguna', descEn: '< 20K Users' },
                  { id: 'scaleup', title: 'Scale-Up Growth', descId: '20K - 500K Pengguna', descEn: '20K - 500K Users' },
                  { id: 'enterprise', title: 'Tier-1 Enterprise', descId: 'Jutaan Pengguna / 24/7', descEn: 'Multi-Million TPS' },
                ].map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => setScale(sc.id as any)}
                    className={`p-3.5 rounded-xl text-left transition-all border ${
                      scale === sc.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-xs font-bold block text-white">{sc.title}</span>
                    <span className="text-[11px] text-indigo-300 block mt-0.5">
                      {lang === 'id' ? sc.descId : sc.descEn}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Engagement Model */}
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
                3. {lang === 'id' ? 'Model Durasi & Tim:' : 'Timeline & Team Model:'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'fast', title: 'Fast-Track Sprint', timeId: '4 - 6 Minggu', timeEn: '4 - 6 Weeks' },
                  { id: 'standard', title: 'Full Architecture', timeId: '2 - 3 Bulan', timeEn: '2 - 3 Months' },
                  { id: 'dedicated', title: 'Dedicated Squad', timeId: '6+ Bulan Ongoing', timeEn: '6+ Months Squad' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTimeline(t.id as any)}
                    className={`p-3.5 rounded-xl text-left transition-all border ${
                      timeline === t.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-xs font-bold block text-white">{t.title}</span>
                    <span className="text-[11px] text-cyan-400 font-mono block mt-0.5">
                      {lang === 'id' ? t.timeId : t.timeEn}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Enterprise Add-ons */}
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
                4. {lang === 'id' ? 'Opsi Tambahan Enterprise:' : 'Enterprise Optional Add-ons:'}
              </label>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addonSla}
                      onChange={(e) => setAddonSla(e.target.checked)}
                      className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                    />
                    <span className="text-xs font-semibold text-slate-200">
                      {lang === 'id' ? 'SLA Maintenance & Monitoring 24/7 (12 Bulan)' : '24/7 SLA Telemetry & Monitoring (12 Months)'}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400">+ Included</span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addonSecurity}
                      onChange={(e) => setAddonSecurity(e.target.checked)}
                      className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                    />
                    <span className="text-xs font-semibold text-slate-200">
                      {lang === 'id' ? 'Modul Kepatuhan UU PDP & Audit Pen-Test Resmi' : 'Indonesian PDP Act Compliance & Official Pen-Test'}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400">+ Included</span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addonMultiRegion}
                      onChange={(e) => setAddonMultiRegion(e.target.checked)}
                      className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                    />
                    <span className="text-xs font-semibold text-slate-200">
                      {lang === 'id' ? 'Klaster Multi-Region Active-Active Failover' : 'Active-Active Multi-Region Disaster Recovery Cluster'}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400">+ Optional</span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Live Estimation Summary Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40 p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-2xl space-y-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 block mb-1">
                {lang === 'id' ? 'HASIL ESTIMASI INVESTASI' : 'ESTIMATED INVESTMENT RANGE'}
              </span>
              <h3 className="text-xl font-bold text-white">
                {lang === 'id' ? 'Ringkasan Proposal Awal' : 'Preliminary Scope Summary'}
              </h3>
            </div>

            {/* Price Box */}
            <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">
                {lang === 'id' ? 'Estimasi Kisaran Anggaran (IDR):' : 'Estimated Budget Range (IDR):'}
              </span>
              <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-indigo-300 font-mono">
                Rp {(minIdr / 1000000).toFixed(0)} Juta - Rp {(maxIdr / 1000000).toFixed(0)} Juta
              </div>
              <div className="text-xs text-slate-400 font-mono mt-1">
                ≈ ${minUsd.toLocaleString()} - ${maxUsd.toLocaleString()} USD
              </div>
            </div>

            {/* Deliverables Included in this estimation */}
            <div className="space-y-2 text-xs text-slate-300">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block mb-1 font-bold">
                {lang === 'id' ? 'Cakupan Deliverables Standar:' : 'Included Standard Deliverables:'}
              </span>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{lang === 'id' ? '100% Kepemilikan Source Code & Hak Cipta (IP)' : '100% Source Code & IP Handover'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{lang === 'id' ? 'Dedicated Tech Lead & Senior Engineers' : 'Dedicated Tech Lead & Senior Squad'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{lang === 'id' ? 'Garansi SLA Pemeliharaan Pasca Deploy' : 'Post-Deployment SLA Maintenance Warranty'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{lang === 'id' ? 'Dokumentasi Arsitektur & Swagger API' : 'Full Architecture Specs & Swagger OpenAPI'}</span>
              </div>
            </div>

            {/* Request Formal Proposal CTA */}
            <button
              id="btn-estimator-request-quote"
              onClick={handleRequestQuote}
              className="w-full flex items-center justify-center gap-2.5 py-4 bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/30 text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-indigo-200" />
              <span>{lang === 'id' ? 'Minta Proposal Resmi Sesuai Estimasi' : 'Request Formal Proposal for this Scope'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-center text-slate-400">
              {lang === 'id'
                ? 'Proposal teknis komprehensif & NDA akan dikirimkan dalam 24 jam kerja.'
                : 'Full technical proposal & NDA dispatched within 24 business hours.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
