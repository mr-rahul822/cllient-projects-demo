import React from 'react';
import { Camera, Feather, CreditCard, Clock, ShieldCheck, Languages } from 'lucide-react';
import { ArcDivider, SectionHeading } from './SmileMark';

export default function WhyChooseUs({ t }) {
  const icons = [
    Camera,
    Feather,
    CreditCard,
    Clock,
    ShieldCheck,
    Languages
  ];

  return (
    <>
      <ArcDivider fill="#0F3D3E" />
      <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#0F3D3E] text-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow={t.whyUs.eyebrow}
            title={t.whyUs.title}
            dark
          />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.whyUs.items.map((w, idx) => {
              const Icon = icons[idx] || ShieldCheck;
              return (
                <div key={w.title} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-white/15 group-hover:bg-[#CFE8E0]/30 transition-colors border border-white/20">
                    <Icon size={22} className="text-[#CFE8E0]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1.5 text-white font-display">
                      {w.title}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-[#E7F3EF]">
                      {w.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <ArcDivider flip fill="#F7F8F6" />
    </>
  );
}
