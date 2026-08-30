import React, { useState } from 'react';
import {
  Cpu,
  CloudLightning,
  ShieldCheck,
  Layers,
  Check,
  Copy,
  ArrowRight,
  Sparkles,
  Terminal,
  Server,
  Code,
  Zap,
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data/companyData';
import { Language, ProductItem } from '../types';

interface ProductsSectionProps {
  lang: Language;
  onOpenConsultation: (topic?: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  lang,
  onOpenConsultation,
}) => {
  const [activeProductId, setActiveProductId] = useState<string>(PRODUCTS_DATA[0].id);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeProduct = PRODUCTS_DATA.find((p) => p.id === activeProductId) || PRODUCTS_DATA[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeProduct.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const getProductIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'CloudLightning':
        return <CloudLightning className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      default:
        return <Cpu className="w-5 h-5" />;
    }
  };

  return (
    <section id="products" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'EKOSISTEM PRODUK PROPRIETARY' : 'PROPRIETARY PRODUCT SUITE'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'id' ? (
              <>
                Engine Teknologi <span className="text-cyan-400">Siap Pakai</span> Skala Enterprise
              </>
            ) : (
              <>
                Production-Ready <span className="text-cyan-400">Enterprise Engines</span> Built for Scale
              </>
            )}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            {lang === 'id'
              ? 'Empat pilar produk perangkat lunak berstandar militer yang dirancang oleh insinyur Arya Startup untuk mempercepat akselerasi digital korporasi hingga 5x lebih cepat.'
              : 'Four military-grade proprietary software engines engineered by Arya Startup to accelerate enterprise digital transformation up to 5x faster.'}
          </p>
        </div>

        {/* Product Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {PRODUCTS_DATA.map((product) => {
            const isSelected = product.id === activeProductId;
            return (
              <button
                key={product.id}
                id={`btn-product-tab-${product.id}`}
                onClick={() => setActiveProductId(product.id)}
                className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-500/80 shadow-xl shadow-cyan-950/40 text-white'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:bg-slate-900/80 hover:text-slate-200'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500" />
                )}
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    {getProductIcon(product.iconName)}
                  </div>
                  <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                    v2.6
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white tracking-tight">{product.name}</h3>
                <span className="text-[11px] text-slate-400 line-clamp-1 block mt-0.5">
                  {product.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Product Detailed Showcase */}
        <div
          id="product-showcase-panel"
          className="rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl p-6 sm:p-10 backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Col: Overview & Features */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300 mb-3">
                  <span>{activeProduct.badge}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                  {activeProduct.name}
                </h3>
                <p className="text-sm font-medium text-cyan-300 mb-3">
                  {lang === 'id' ? activeProduct.taglineId : activeProduct.taglineEn}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {lang === 'id' ? activeProduct.descId : activeProduct.descEn}
                </p>
              </div>

              {/* Key Quantitative Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {activeProduct.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-center"
                  >
                    <span className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300 block">
                      {metric.value}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium mt-0.5 block">
                      {lang === 'id' ? metric.labelId : metric.labelEn}
                    </span>
                  </div>
                ))}
              </div>

              {/* Feature Highlights */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  {lang === 'id' ? 'Fitur Unggulan Utama:' : 'Core Capabilities:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(lang === 'id' ? activeProduct.keyFeaturesId : activeProduct.keyFeaturesEn).map(
                    (feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-300 p-2 rounded-lg bg-slate-950/60 border border-slate-800/60"
                      >
                        <Zap className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Target Markets & CTA */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] text-slate-500 block">
                    {lang === 'id' ? 'Ideal Untuk Sektor:' : 'Best Suited For:'}
                  </span>
                  <span className="text-xs font-semibold text-slate-300">
                    {lang === 'id' ? activeProduct.targetMarketId : activeProduct.targetMarketEn}
                  </span>
                </div>

                <button
                  id="btn-product-request-poc"
                  onClick={() => onOpenConsultation(`Request Demo / PoC: ${activeProduct.name}`)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-cyan-950/40 transition-all hover:scale-105"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
                  <span>{lang === 'id' ? 'Request Demo & PoC' : 'Request Demo & PoC'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Col: Architecture & SDK Code Sandbox */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              {/* Architecture Stack Box */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5 font-semibold">
                    <Server className="w-3.5 h-3.5" />
                    {lang === 'id' ? 'Arsitektur Sistem (Layered Stack)' : 'Architectural Layers'}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono">● Production Ready</span>
                </div>
                <div className="space-y-1.5 font-mono text-[11px] text-slate-300">
                  {activeProduct.architecturePreview.map((layer, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded bg-slate-900/80 border border-slate-800/80 flex items-center gap-2"
                    >
                      <span className="text-indigo-400 font-bold">L{idx + 1}</span>
                      <span className="truncate">{layer}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Snippet Box */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex-1 flex flex-col">
                <div className="bg-slate-900/90 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Code className="w-3.5 h-3.5 text-indigo-400" />
                    TypeScript SDK Integration
                  </span>
                  <button
                    onClick={handleCopy}
                    id="btn-copy-product-code"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800 border border-slate-700 transition-colors"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy SDK</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 font-mono text-xs text-cyan-200 overflow-x-auto flex-1 bg-slate-950/90 leading-relaxed">
                  <pre>{activeProduct.codeSnippet}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
