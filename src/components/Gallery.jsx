import React from 'react';
import { Users, Stethoscope, Camera, ShieldCheck, Baby, MessageCircle } from 'lucide-react';
import { SectionHeading } from './SmileMark';

export default function Gallery({ t }) {
  const icons = [
    Users,
    Stethoscope,
    Camera,
    ShieldCheck,
    Baby,
    MessageCircle
  ];

  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#F7F8F6]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          subtitle={t.gallery.subtitle}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.gallery.items.map((title, idx) => {
            const Icon = icons[idx] || Stethoscope;
            return (
              <div
                key={title}
                className="aspect-[4/3] rounded-2xl flex flex-col items-center justify-center gap-3 border-2 border-[#CFE8E0] bg-[#E7F3EF] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F3D3E] shadow-sm hover:shadow-md p-6 group"
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center bg-white group-hover:bg-[#0F3D3E] transition-colors border border-[#CFE8E0]">
                  <Icon size={26} className="text-[#0F3D3E] group-hover:text-white transition-colors" />
                </div>
                
                {/* Title */}
                <p className="text-base sm:text-lg font-bold font-display text-center" style={{ color: '#0F3D3E' }}>
                  {title}
                </p>

                {/* Badge */}
                <span
                  className="text-xs font-bold font-mono uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-[#CFE8E0] shadow-sm"
                  style={{ color: '#0F3D3E' }}
                >
                  Facility Suite
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
