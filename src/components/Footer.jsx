import React from 'react';
import { Phone, MessageCircle, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import SmileMark from './SmileMark';

export default function Footer({ t }) {
  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.doctor, href: '#doctor' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.reviews, href: '#reviews' },
    { label: t.nav.location, href: '#location' },
  ];

  const popularServices = [
    'Root Canal Treatment',
    'General Checkup & Cleaning',
    'Braces & Clear Aligners',
    'Dental Implants',
    'Teeth Whitening',
  ];

  return (
    <footer id="contact" className="bg-[#0F3D3E] text-white pt-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <SmileMark size={38} />
            <span className="font-bold text-lg font-display text-white">
              {t.clinicName}
            </span>
          </div>
          <p className="text-sm font-medium leading-relaxed text-[#E7F3EF] mb-6">
            {t.footer.tagline}
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-[#D64550] transition-colors border border-white/20"
              aria-label="Instagram"
            >
              <Instagram size={16} className="text-white" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-[#D64550] transition-colors border border-white/20"
              aria-label="Facebook"
            >
              <Facebook size={16} className="text-white" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-[#D64550] transition-colors border border-white/20"
              aria-label="YouTube"
            >
              <Youtube size={16} className="text-white" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <p className="font-bold text-sm mb-4 uppercase tracking-wider font-mono text-[#CFE8E0]">
            {t.footer.quickLinks}
          </p>
          <ul className="space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-[#E7F3EF] hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Services */}
        <div>
          <p className="font-bold text-sm mb-4 uppercase tracking-wider font-mono text-[#CFE8E0]">
            {t.footer.popularServices}
          </p>
          <ul className="space-y-2.5">
            {popularServices.map((s) => (
              <li key={s} className="text-sm font-medium text-[#E7F3EF]">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <p className="font-bold text-sm mb-4 uppercase tracking-wider font-mono text-[#CFE8E0]">
            {t.footer.getInTouch}
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-2.5 text-sm font-semibold text-[#E7F3EF]">
              <Phone size={15} className="text-[#D64550]" />
              <a href="tel:+919876543210" className="hover:text-white">
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-sm font-semibold text-[#E7F3EF]">
              <MessageCircle size={15} className="text-[#25D366]" />
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                {t.footer.whatsappUs}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-sm font-semibold text-[#E7F3EF]">
              <MapPin size={15} className="text-[#D64550] shrink-0 mt-0.5" />
              <span>{t.footer.addressShort}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10 py-6 bg-[#0B2E2F]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-[#CFE8E0]">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.builtBy}</p>
        </div>
      </div>
    </footer>
  );
}
