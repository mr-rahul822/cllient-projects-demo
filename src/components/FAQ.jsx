import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from './SmileMark';

export default function FAQ({ t }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#F7F8F6]">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          eyebrow={t.faq.eyebrow}
          title={t.faq.title}
          center
        />

        <div className="space-y-4">
          {t.faq.items.map((f, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={f.q}
                className="rounded-2xl border-2 border-[#EEF2EE] bg-white overflow-hidden shadow-sm transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-extrabold text-base sm:text-lg font-display" style={{ color: '#0F3D3E' }}>
                    {f.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-[#D64550] transition-transform duration-300"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm sm:text-base font-bold leading-relaxed border-t-2 border-[#EEF2EE] bg-[#F7F8F6]" style={{ color: '#0F3D3E' }}>
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
