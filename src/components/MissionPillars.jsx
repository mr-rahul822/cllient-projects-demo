import React from 'react';
import { Feather, CheckCircle2, Users, ShieldCheck } from 'lucide-react';
import { SectionHeading } from './SmileMark';

export default function MissionPillars({ t }) {
  const icons = [Feather, CheckCircle2, Users, ShieldCheck];

  return (
    <section id="about" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#F7F8F6]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={t.mission.eyebrow}
          title={t.mission.title}
          subtitle={t.mission.subtitle}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.mission.pillars.map((p, idx) => {
            const Icon = icons[idx] || ShieldCheck;
            return (
              <div
                key={p.title}
                className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 bg-[#E7F3EF] border-2 border-[#CFE8E0] flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-5 bg-white shadow-sm border border-[#CFE8E0]">
                    <Icon size={22} className="text-[#0F3D3E]" />
                  </div>
                  <h3 className="font-bold text-lg mb-2.5 font-display text-[#0F3D3E]">
                    {p.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-[#1B2422]">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
