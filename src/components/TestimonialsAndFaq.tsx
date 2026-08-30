import React, { useState } from 'react';
import {
  MessageSquareQuote,
  Star,
  ShieldCheck,
  CheckCircle2,
  Building,
  Sparkles,
  Quote,
  ArrowRight,
  ThumbsUp,
  Award,
} from 'lucide-react';
import { TESTIMONIALS, CLIENT_LOGOS } from '../data/companyData';
import { Language } from '../types';

interface TestimonialsProps {
  lang: Language;
  onOpenConsultation: () => void;
}

export const TestimonialsAndFaq: React.FC<TestimonialsProps> = ({
  lang,
  onOpenConsultation,
}) => {
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const displayedReviews = filterRating
    ? TESTIMONIALS.filter((t) => t.rating === filterRating)
    : TESTIMONIALS;

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-slate-50 bg-tech-dots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Testimoni & Kepercayaan Klien' : 'Client Testimonials & Trust'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Dipercaya oleh Para Pemimpin{' '}
                <span className="text-indigo-600">Teknologi & Bisnis Terkemuka</span>
              </>
            ) : (
              <>
                Endorsed by Top-Tier{' '}
                <span className="text-indigo-600">Enterprise CTOs & Business Leaders</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {lang === 'id'
              ? 'Kepuasan dan dampak terukur adalah tolok ukur kesuksesan setiap kolaborasi rekayasa sistem yang kami bangun bersama klien.'
              : 'Measurable business impact and rock-solid architectural stability define every client collaboration we deliver.'}
          </p>
        </div>

        {/* Aggregate Trust Score Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs mb-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-1 text-amber-500 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-3xl font-extrabold text-slate-900 font-display">4.9 / 5.0</div>
              <p className="text-xs text-slate-500 font-medium">
                {lang === 'id' ? 'Skor Kepuasan Klien Enterprise' : 'Average Enterprise CSAT'}
              </p>
            </div>

            <div className="space-y-1 pt-4 sm:pt-0 sm:px-4">
              <div className="text-3xl font-extrabold text-indigo-600 font-display">160+</div>
              <p className="text-sm font-bold text-slate-800">
                {lang === 'id' ? 'Proyek Skala Enterprise Selesai' : 'Completed Enterprise Deliverables'}
              </p>
              <p className="text-xs text-slate-500">
                {lang === 'id' ? 'Fintech, Logistik, Medis, & Ritel' : 'Across FinTech, Logistics, Health & Retail'}
              </p>
            </div>

            <div className="space-y-1 pt-4 sm:pt-0 sm:pl-4">
              <div className="text-3xl font-extrabold text-emerald-600 font-display">100%</div>
              <p className="text-sm font-bold text-slate-800">
                {lang === 'id' ? 'Ketepatan Waktu Delivery & SLA' : 'On-Time Milestone Execution'}
              </p>
              <p className="text-xs text-slate-500">
                {lang === 'id' ? 'Jaminan Milestone Transparan' : 'Backed by Strict SLA Commitments'}
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {displayedReviews.map((item) => (
            <div
              key={item.id}
              id={`testimonial-card-${item.id}`}
              className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-indigo-200 group-hover:text-indigo-400 transition-colors" />
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{lang === 'id' ? item.contentId : item.contentEn}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-5 mt-4 border-t border-slate-100 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-indigo-100 shadow-2xs"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {item.name}
                    </span>
                    {item.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-indigo-600 font-medium truncate">
                    {item.role}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium truncate">
                    {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Guarantees Bar */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'id' ? 'Komitmen Mutu Arya Startup' : 'Our Quality & Partnership Guarantees'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/60">
              <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  {lang === 'id' ? 'Kerahasiaan NDA & Keamanan Data' : 'Strict NDA & Data Security'}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {lang === 'id'
                    ? 'Perjanjian kerahasiaan ketat berstandar ISO 27001 dan audit privasi berkala.'
                    : 'ISO 27001 standard non-disclosure agreements with complete IP ownership.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/60">
              <Award className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  {lang === 'id' ? 'Garansi Kualitas & Pemeliharaan' : 'Post-Launch Warranty & Support'}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {lang === 'id'
                    ? 'Dukungan teknis dedicated 24/7 dengan respons insiden cepat di bawah 15 menit.'
                    : 'Dedicated 24/7 response with under 15-minute critical incident resolution.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/60">
              <ThumbsUp className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  {lang === 'id' ? 'Milestone Transparan Berbasis Hasil' : 'Transparent Result-Driven Milestones'}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {lang === 'id'
                    ? 'Pembayaran bertahap sesuai progres verifikasi sprint yang disepakati.'
                    : 'Staged progress payments aligned with verified sprint review sign-offs.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
