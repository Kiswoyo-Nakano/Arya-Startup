import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  CloudLightning,
  Activity,
  CheckCircle2,
  TrendingUp,
  Award,
  Building,
  Zap,
} from 'lucide-react';
import { KEY_METRICS, CLIENT_LOGOS, COMPANY_INFO } from '../data/companyData';
import { Language } from '../types';

interface HeroSectionProps {
  lang: Language;
  onOpenConsultation: (topic?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onOpenConsultation,
}) => {
  const [simulatedTps, setSimulatedTps] = useState(25840);
  const [activeTab, setActiveTab] = useState<'metrics' | 'architecture' | 'trust'>('metrics');

  useEffect(() => {
    const interval = setInterval(() => {
      setSimulatedTps((prev) => 25000 + Math.floor(Math.random() * 1900));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-slate-50 bg-tech-grid"
    >
      {/* Subtle light ambient radial gradient */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-gradient-to-tr from-indigo-200/40 via-blue-100/30 to-transparent blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Announcement Badge */}
        <div className="flex justify-center mb-6">
          <div
            id="hero-badge"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-indigo-100 shadow-xs text-xs font-semibold text-indigo-700"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>
              {lang === 'id'
                ? 'Startup Rekayasa Teknologi & Solusi Digital Skala Global'
                : 'Next-Gen Enterprise Digital Engineering & AI Startup'}
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline text-slate-500 font-medium">Series A ($12.5M)</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1
            id="hero-main-title"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.18] mb-6"
          >
            {lang === 'id' ? (
              <>
                Solusi Teknologi Cerdas & <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700">
                  Transformasi Digital
                </span>{' '}
                Skala Enterprise
              </>
            ) : (
              <>
                Smart Digital Engineering & <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700">
                  Enterprise Transformation
                </span>{' '}
                at Scale
              </>
            )}
          </h1>
          <p
            id="hero-subtitle"
            className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed"
          >
            {lang === 'id'
              ? 'Arya Startup menghadirkan rekayasa perangkat lunak mission-critical, orkestrasi AI otonom, dan infrastruktur cloud berkinerja tinggi untuk perbankan, logistik, ritel modern, dan institusi terkemuka di Asia Pasifik.'
              : 'Arya Startup delivers mission-critical software engineering, autonomous AI orchestration, and high-performance cloud infrastructure for leading banks, logistics, retail enterprises, and high-growth startups across APAC.'}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-16">
          <button
            id="btn-hero-consult"
            onClick={() => onOpenConsultation('Konsultasi Solusi Enterprise')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
          >
            <Sparkles className="w-4 h-4 text-indigo-200" />
            <span>{lang === 'id' ? 'Konsultasi Proyek Gratis' : 'Book Discovery Call'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#projects"
            id="btn-hero-explore-projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-xl border border-slate-200 transition-all text-sm shadow-xs"
          >
            <span>{lang === 'id' ? 'Lihat Portofolio Proyek' : 'Explore Projects'}</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </a>
        </div>

        {/* Live Metrics Grid in Crisp Light Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {KEY_METRICS.map((metric, idx) => (
            <div
              key={idx}
              id={`hero-metric-card-${idx}`}
              className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-1 font-display">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-indigo-600 mb-1.5">
                {lang === 'id' ? metric.labelId : metric.labelEn}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === 'id' ? metric.descriptionId : metric.descriptionEn}
              </p>
            </div>
          ))}
        </div>

        {/* Live Performance & Security Trust Banner */}
        <div
          id="hero-tech-card"
          className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {/* 1. Infrastructure SLA */}
            <div className="space-y-2 pr-0 md:pr-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {lang === 'id' ? 'Kesiapan Infrastruktur' : 'Infrastructure SLA'}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3" />
                  99.98% Active
                </span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                0-Downtime Guarantee
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Arsitektur multi-region aktif dengan failover otomatis di bawah 3 detik.'
                  : 'Active multi-region architecture with sub-3s automated disaster recovery.'}
              </p>
            </div>

            {/* 2. Real-Time Processing */}
            <div className="space-y-2 pt-4 md:pt-0 md:px-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {lang === 'id' ? 'Throughput Transaksi' : 'Engine Throughput'}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
                  <Activity className="w-3 h-3 animate-pulse" />
                  Live Benchmark
                </span>
              </div>
              <div className="text-2xl font-extrabold text-indigo-600 font-mono">
                {simulatedTps.toLocaleString()} TPS
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Mesin microservices berlatensi mikro (P99 < 2.4ms) siap menangani lonjakan skala besar.'
                  : 'Micro-latency microservices (P99 < 2.4ms) built for intense peak transaction loads.'}
              </p>
            </div>

            {/* 3. Security Compliance */}
            <div className="space-y-2 pt-4 md:pt-0 md:pl-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {lang === 'id' ? 'Keamanan & Kepatuhan' : 'Security & Compliance'}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                  <ShieldCheck className="w-3 h-3" />
                  ISO 27001
                </span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                Zero-Trust Ready
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Kepatuhan penuh regulasi UU PDP Indonesia, SOC 2 Type II, dan enkripsi end-to-end.'
                  : 'Full alignment with data protection regulations, SOC 2 Type II, and AES-256 encryption.'}
              </p>
            </div>
          </div>
        </div>

        {/* Client Trust Logos Bar */}
        <div className="text-center pt-2">
          <p className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-5">
            {lang === 'id'
              ? 'DIPERCAYA OLEH KORPORASI, PERBANKAN & INSTITUSI TERKEMUKA'
              : 'TRUSTED BY LEADING ENTERPRISES, BANKS & INSTITUTIONS'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            {CLIENT_LOGOS.map((client, idx) => (
              <div
                key={idx}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs hover:border-indigo-300 transition-all flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-indigo-600 inline-block" />
                <span>{client.name}</span>
                <span className="text-[10px] text-slate-400 font-normal border-l border-slate-200 pl-2">
                  {client.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
