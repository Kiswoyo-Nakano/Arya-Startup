import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  Tag,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/companyData';
import { Language, BlogPost } from '../types';

interface BlogSectionProps {
  lang: Language;
  onSelectArticle: (post: BlogPost) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  lang,
  onSelectArticle,
}) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Semua Artikel' },
    { id: 'ai', label: 'Artificial Intelligence' },
    { id: 'cloud', label: 'Cloud & FinOps' },
    { id: 'cyber', label: 'Cybersecurity & PDP' },
    { id: 'engineering', label: 'Engineering Architecture' },
  ];

  return (
    <section id="blog" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'RISET & WAWASAN TEKNOLOGI' : 'TECH INSIGHTS & WHITEPAPERS'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Wawasan Mendalam dari <span className="text-indigo-400">Tim Rekayasa</span> Kami
              </>
            ) : (
              <>
                Deep Technical Insights from <span className="text-indigo-400">Our Engineering Lab</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            {lang === 'id'
              ? 'Artikel teknis, benchmark komparatif, dan panduan arsitektur sistem enterprise yang ditulis langsung oleh para insinyur dan peneliti Arya Startup.'
              : 'Actionable architectural patterns, system benchmarks, and data governance whitepapers from our engineering leadership.'}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              id={`blog-card-${post.id}`}
              onClick={() => onSelectArticle(post)}
              className="rounded-3xl bg-slate-900/70 border border-slate-800/90 overflow-hidden hover:border-indigo-500/50 hover:bg-slate-900 transition-all duration-300 cursor-pointer group flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Article Header Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-950">
                  <img
                    src={post.image}
                    alt={post.titleId}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700 text-xs font-semibold text-indigo-300">
                    {post.category}
                  </span>
                </div>

                {/* Article Text Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors leading-snug">
                    {lang === 'id' ? post.titleId : post.titleEn}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 line-clamp-3">
                    {lang === 'id' ? post.excerptId : post.excerptEn}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Author Bar & Read Trigger */}
              <div className="px-6 sm:px-7 py-4 border-t border-slate-800/80 flex items-center justify-between bg-slate-950/50">
                <div className="flex items-center gap-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-8 h-8 rounded-full object-cover border border-indigo-500/40"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white">{post.author.name}</h4>
                    <p className="text-[10px] text-slate-400">{post.author.role}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 group-hover:translate-x-1 transition-transform">
                  <span>{lang === 'id' ? 'Baca Lengkap' : 'Read Article'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
