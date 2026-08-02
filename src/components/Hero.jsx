import React from 'react';
import { Calendar, MessageCircle, Clock, Users, Star, Zap } from 'lucide-react';
import SmileMark, { Eyebrow } from './SmileMark';

export default function Hero({ t }) {
  const whatsappUrl = `https://wa.me/919829245292?text=${encodeURIComponent('Hi Dr. Pratik Agrawal! I would like to inquire about dental treatment at Agrawal Dental Clinic.')}`;

  return (
    <section id="home" className="relative overflow-hidden px-5 sm:px-8 lg:px-10 pt-14 pb-10 sm:pt-20 sm:pb-16 bg-[#F7F8F6]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
        {/* Left Copy Column */}
        <div className="z-10">
          <Eyebrow>{t.hero.eyebrow}</Eyebrow>
          
          <h1 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-bold leading-[1.08] mb-6 font-display" style={{ color: '#0F3D3E' }}>
            {t.headline || t.hero.headline}
          </h1>
          
          <p className="text-base sm:text-lg font-bold leading-relaxed mb-8 max-w-xl" style={{ color: '#0F3D3E' }}>
            {t.hero.subheadline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-sm sm:text-base bg-[#D64550] text-white hover:bg-[#B93743] transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-[#D64550]/40"
            >
              <Calendar size={18} />
              <span>{t.hero.ctaBook}</span>
            </a>
            
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-extrabold text-sm sm:text-base bg-white border-2 border-[#0F3D3E] transition-all duration-300 hover:bg-[#0F3D3E] hover:text-white hover:-translate-y-0.5 shadow-sm group"
              style={{ color: '#0F3D3E' }}
            >
              <MessageCircle size={18} className="text-[#25D366] shrink-0" />
              <span style={{ color: '#0F3D3E' }} className="group-hover:!text-white font-bold">{t.hero.ctaWa}</span>
            </a>
          </div>

          {/* Trust Stat Line */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm font-extrabold pt-3 border-t-2 border-[#0F3D3E]/15" style={{ color: '#0F3D3E' }}>
            <span className="flex items-center gap-2">
              <Clock size={16} className="text-[#D64550]" />
              <span>{t.hero.statExp}</span>
            </span>
            <span className="flex items-center gap-2">
              <Users size={16} className="text-[#D64550]" />
              <span>{t.hero.statSmiles}</span>
            </span>
            <span className="flex items-center gap-2">
              <Star size={16} className="text-[#D4A857] fill-[#D4A857]" />
              <span>{t.hero.statRating}</span>
            </span>
          </div>
        </div>

        {/* Right Graphic Arc Illustration Column */}
        <div className="relative h-[380px] sm:h-[460px] flex items-center justify-center">
          {/* Background circles */}
          <div className="absolute w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] rounded-full bg-[#CFE8E0]/70 blur-xl" />
          <div className="absolute w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] rounded-full border-2 border-dashed border-[#0F3D3E]/30" />

          {/* Center Signature Logo Badge */}
          <div className="relative z-10 w-[210px] h-[210px] sm:w-[260px] sm:h-[260px] rounded-3xl bg-white flex flex-col items-center justify-center shadow-2xl border-2 border-[#CFE8E0] p-5 text-center">
            <SmileMark size={92} />
            <p className="mt-4 font-display font-extrabold text-base sm:text-lg leading-snug" style={{ color: '#0F3D3E' }}>
              Agrawal Dental Clinic
            </p>
            <p className="text-xs font-mono font-bold mt-1.5 bg-[#FBE6E4] px-3 py-1 rounded-full" style={{ color: '#D64550' }}>
              Dr. Pratik Agrawal, BDS
            </p>
          </div>

          {/* Floating Badge 1 - Smiles */}
          <div className="float-a absolute top-4 left-0 sm:left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border-2 border-[#CFE8E0] -rotate-3 z-20">
            <div className="w-10 h-10 rounded-full bg-[#FBE6E4] flex items-center justify-center shrink-0">
              <Users size={18} className="text-[#D64550]" />
            </div>
            <div>
              <p className="text-sm font-extrabold leading-none" style={{ color: '#0F3D3E' }}>{t.hero.cardSmilesVal}</p>
              <p className="text-[11px] font-bold mt-0.5" style={{ color: '#175655' }}>{t.hero.cardSmilesSub}</p>
            </div>
          </div>

          {/* Floating Badge 2 - Google Rating */}
          <div className="float-b absolute bottom-6 right-0 sm:right-2 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border-2 border-[#CFE8E0] rotate-2 z-20">
            <div className="w-10 h-10 rounded-full bg-[#E7F3EF] flex items-center justify-center shrink-0">
              <Star size={18} className="text-[#D4A857] fill-[#D4A857]" />
            </div>
            <div>
              <p className="text-sm font-extrabold leading-none" style={{ color: '#0F3D3E' }}>{t.hero.cardRatingVal}</p>
              <p className="text-[11px] font-bold mt-0.5" style={{ color: '#175655' }}>{t.hero.cardRatingSub}</p>
            </div>
          </div>

          {/* Floating Badge 3 - Emergency */}
          <div className="float-a absolute top-28 right-2 sm:right-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border-2 border-[#CFE8E0] -rotate-2 z-20">
            <div className="w-10 h-10 rounded-full bg-[#FBE6E4] flex items-center justify-center shrink-0">
              <Zap size={18} className="text-[#D64550]" />
            </div>
            <div>
              <p className="text-sm font-extrabold leading-none" style={{ color: '#0F3D3E' }}>{t.hero.cardSlotVal}</p>
              <p className="text-[11px] font-bold mt-0.5" style={{ color: '#175655' }}>{t.hero.cardSlotSub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
