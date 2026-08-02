import React from 'react';
import { Clock, Users, Star, ShieldCheck } from 'lucide-react';
import { ArcDivider } from './SmileMark';

export default function StatsBand({ t }) {
  const statIcons = [Clock, Users, Star, ShieldCheck];

  return (
    <>
      <ArcDivider fill="#0F3D3E" />
      <section className="py-14 sm:py-16 bg-[#0F3D3E] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {t.stats.map((s, idx) => {
            const IconComponent = statIcons[idx] || ShieldCheck;
            return (
              <div key={idx} className="text-center group">
                <div className="w-12 h-12 rounded-full mx-auto mb-3.5 flex items-center justify-center bg-white/10 group-hover:bg-[#CFE8E0]/20 transition-colors">
                  <IconComponent size={22} className="text-[#CFE8E0]" />
                </div>
                <p className="text-2xl sm:text-3xl font-semibold mb-1 font-display text-white">
                  {s.value}
                </p>
                <p className="text-xs sm:text-sm text-[#CFE8E0] font-medium">
                  {s.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      <ArcDivider flip fill="#F7F8F6" />
    </>
  );
}
