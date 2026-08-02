import React from 'react';
import {
  Stethoscope, Activity, Sparkles, Smile, ShieldCheck, Baby, Sun, Zap
} from 'lucide-react';
import { SectionHeading } from './SmileMark';

export default function ServicesPricing({ t }) {
  const serviceIcons = [
    Stethoscope,
    Activity,
    Sparkles,
    Smile,
    ShieldCheck,
    Baby,
    Sun,
    Zap
  ];

  return (
    <section id="services" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#F7F8F6]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.services.items.map((s, idx) => {
            const Icon = serviceIcons[idx] || Stethoscope;
            return (
              <div
                key={s.name}
                className="rounded-2xl p-6 border-2 border-[#EEF2EE] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#CFE8E0] hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4 bg-[#FBE6E4] border border-[#D64550]/20">
                    <Icon size={20} className="text-[#D64550]" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 leading-snug font-display text-[#0F3D3E]">
                    {s.name}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-[#1B2422] mb-6">
                    {s.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EEF2EE] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase font-mono text-[#0F3D3E]">
                    {t.services.from}
                  </span>
                  <span className="text-base font-extrabold font-mono text-[#D64550]">
                    {s.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
