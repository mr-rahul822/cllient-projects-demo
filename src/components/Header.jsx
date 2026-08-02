import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Globe } from 'lucide-react';
import SmileMark from './SmileMark';

export default function Header({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.doctor, href: '#doctor' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.reviews, href: '#reviews' },
    { label: t.nav.location, href: '#location' },
  ];

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'hi' : 'en');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(247, 248, 246, 0.98)' : 'rgba(247, 248, 246, 0.92)',
        backdropFilter: 'blur(12px)',
        boxShadow: scrolled ? '0 2px 14px rgba(15, 61, 62, 0.12)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[76px] flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#home" className="flex items-center gap-3 shrink-0 group">
          <SmileMark size={40} className="transition-transform group-hover:scale-105" />
          <div className="leading-tight">
            <p className="font-bold text-base sm:text-lg font-display" style={{ color: '#0F3D3E' }}>
              {t.clinicName}
            </p>
            <p className="text-[11px] font-bold tracking-wide font-mono uppercase" style={{ color: '#175655' }}>
              Bhilwara, Rajasthan
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-bold transition-colors hover:text-[#D64550]"
              style={{ color: '#0F3D3E' }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Actions (Desktop) */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold font-mono border-2 border-[#0F3D3E] bg-white hover:bg-[#CFE8E0]/50 transition-all shadow-sm"
            style={{ color: '#0F3D3E' }}
            title="Switch Language / भाषा बदलें"
            aria-label="Toggle language"
          >
            <Globe size={15} className="text-[#D64550]" />
            <span style={{ color: lang === 'en' ? '#D64550' : '#0F3D3E' }} className="font-extrabold">EN</span>
            <span style={{ color: '#0F3D3E' }}>|</span>
            <span style={{ color: lang === 'hi' ? '#D64550' : '#0F3D3E' }} className="font-extrabold">हिं</span>
          </button>

          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 text-sm font-bold px-4 py-2.5 rounded-full border-2 border-[#0F3D3E] bg-white hover:bg-[#0F3D3E] hover:text-white transition-all hover:-translate-y-0.5 shadow-sm"
            style={{ color: '#0F3D3E' }}
          >
            <Phone size={16} />
            <span>{t.nav.call}</span>
          </a>

          <a
            href="#booking"
            className="flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-full bg-[#D64550] text-white hover:bg-[#B93743] transition-all hover:-translate-y-0.5 shadow-md shadow-[#D64550]/30"
          >
            <Calendar size={16} />
            <span>{t.nav.book}</span>
          </a>
        </div>

        {/* Mobile Hamburger & Lang Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold font-mono border-2 border-[#0F3D3E] bg-white"
            style={{ color: '#0F3D3E' }}
            aria-label="Toggle language mobile"
          >
            <Globe size={14} className="text-[#D64550]" />
            <span>{lang === 'en' ? 'हिं' : 'EN'}</span>
          </button>

          <button
            className="p-2 focus:outline-none"
            style={{ color: '#0F3D3E' }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#F7F8F6] border-t border-[#EEF2EE] px-5 pb-6 flex flex-col gap-1 shadow-xl">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={closeMenu}
              className="py-3 text-base font-bold border-b border-[#EEF2EE]"
              style={{ color: '#0F3D3E' }}
            >
              {l.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <a
              href="tel:+919876543210"
              onClick={closeMenu}
              className="w-full text-center py-3 rounded-full font-bold text-sm border-2 border-[#0F3D3E] bg-white"
              style={{ color: '#0F3D3E' }}
            >
              📞 {t.nav.call} (+91 98765 43210)
            </a>
            <a
              href="#booking"
              onClick={closeMenu}
              className="w-full text-center py-3 rounded-full font-bold text-sm bg-[#D64550] text-white shadow-md"
            >
              📅 {t.nav.book}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
