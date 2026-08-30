import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/companyData';
import { Language } from '../types';

interface NavbarProps {
  lang: Language;
  onLanguageToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onLanguageToggle,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sectionIds = ['hero', 'about', 'management', 'projects', 'testimonials'];
      const scrollPos = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 py-3 shadow-xs'
            : 'bg-white/80 backdrop-blur-xs py-4 border-b border-slate-200/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            id="brand-logo-btn"
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-blue-600 p-[2px] shadow-sm group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-indigo-600 to-blue-500 text-lg">
                  ▲
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold text-slate-900 tracking-tight">
                  Arya<span className="text-indigo-600">Startup</span>
                </span>
                <span className="hidden sm:inline-flex items-center text-[10px] font-bold tracking-wide bg-indigo-50 text-indigo-700 border border-indigo-200/80 px-1.5 py-0.5 rounded">
                  TECH
                </span>
              </div>
              <span className="text-[10px] text-slate-500 tracking-wider font-mono">
                PT Arya Teknologi Nusantara
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 border border-slate-200/90 rounded-full px-3.5 py-1.5 shadow-xs">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                  }`}
                >
                  {lang === 'id' ? item.labelId : item.labelEn}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-slate-100 border border-slate-200 rounded-lg p-0.5 text-xs font-medium">
              <button
                id="btn-lang-id"
                onClick={lang === 'id' ? undefined : onLanguageToggle}
                className={`px-2.5 py-1 rounded transition-colors ${
                  lang === 'id'
                    ? 'bg-white text-indigo-600 font-bold shadow-xs border border-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ID
              </button>
              <button
                id="btn-lang-en"
                onClick={lang === 'en' ? undefined : onLanguageToggle}
                className={`px-2.5 py-1 rounded transition-colors ${
                  lang === 'en'
                    ? 'bg-white text-indigo-600 font-bold shadow-xs border border-slate-200/60'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="btn-mobile-lang"
              onClick={onLanguageToggle}
              className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded text-xs font-mono text-indigo-700 font-bold"
            >
              {lang.toUpperCase()}
            </button>
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-40 bg-white/98 backdrop-blur-xl pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto md:hidden"
        >
          <div className="space-y-2">
            <p className="text-xs font-mono text-slate-400 uppercase tracking-widest px-3 mb-2">
              {lang === 'id' ? 'Menu Navigasi' : 'Navigation Menu'}
            </p>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                id={`mobile-nav-${item.id}`}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-base font-semibold text-slate-800 active:bg-indigo-50 active:text-indigo-700"
              >
                <span>{lang === 'id' ? item.labelId : item.labelEn}</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="pt-6 space-y-3 border-t border-slate-200">
            <div className="text-center pt-2">
              <p className="text-xs text-slate-500">
                Gedung Mertua Indah • info@aryastartup.com
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
