import React, { useState } from 'react';
import { Quote, GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from './SmileMark';

export default function MeetDoctor({ t }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="doctor" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#E7F3EF]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={t.doctor.eyebrow}
          title={t.doctor.title}
        />
        
        <div className="grid lg:grid-cols-[340px_1fr] gap-12 items-start">
          {/* Left Column: Doctor Photo Portrait */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 mb-6 group">
              {/* Outer Decorative Ring */}
              <div className="absolute -inset-2 rounded-3xl bg-[#0F3D3E]/20 blur-md group-hover:bg-[#D64550]/30 transition-all duration-300" />
              
              {/* Photo Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#0F3D3E]">
                {!imgError ? (
                  <img
                    src="/dr-priya-rathore.png"
                    alt="Dr. Priya Rathore — Smilecraft Dental Studio"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  /* Fallback Seal if image ever fails to load */
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#0F3D3E] text-white">
                    <span className="text-6xl font-extrabold font-display italic tracking-tighter">
                      PR
                    </span>
                  </div>
                )}
                
                {/* Floating Monogram Badge Overlay */}
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-lg border border-[#CFE8E0]">
                  <span className="text-xs font-extrabold font-display italic text-[#0F3D3E]">
                    PR
                  </span>
                </div>
              </div>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-[#0F3D3E] mb-1">
              {t.doctorTitle}
            </h3>
            
            <p className="text-sm font-bold text-[#D64550] mb-2 font-mono">
              {t.doctorDegree}
            </p>
            
            <p className="text-xs font-bold text-[#0F3D3E] bg-white px-3.5 py-1.5 rounded-full border-2 border-[#CFE8E0] shadow-sm">
              {t.doctorReg}
            </p>
          </div>

          {/* Right Column: Quote & Experience Breakdown */}
          <div>
            {/* Philosophy Quote Box */}
            <div className="rounded-2xl p-6 sm:p-8 mb-8 relative bg-white shadow-md border-2 border-[#CFE8E0]">
              <Quote size={36} className="text-[#0F3D3E]/30 mb-3" />
              <p className="text-lg sm:text-xl leading-relaxed italic mb-4 font-display font-semibold text-[#0F3D3E]">
                {t.doctor.quote}
              </p>
              <p className="text-sm font-bold text-[#0F3D3E] font-mono">
                {t.doctor.author}
              </p>
            </div>

            {/* Education & Achievements Grid */}
            <div className="grid sm:grid-cols-2 gap-8">
              {/* Timeline */}
              <div>
                <h4 className="flex items-center gap-2 font-bold text-base mb-5 text-[#0F3D3E]">
                  <GraduationCap size={20} className="text-[#D64550]" />
                  <span>{t.doctor.eduHeading}</span>
                </h4>
                <ul className="space-y-4">
                  {t.doctor.education.map((e, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="shrink-0 w-9 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold bg-[#0F3D3E] text-white font-mono shadow-sm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#D64550] font-mono mb-0.5">
                          {e.year}
                        </p>
                        <p className="text-sm font-semibold leading-snug text-[#1B2422]">
                          {e.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="flex items-center gap-2 font-bold text-base mb-5 text-[#0F3D3E]">
                  <Award size={20} className="text-[#D64550]" />
                  <span>{t.doctor.achieveHeading}</span>
                </h4>
                <ul className="space-y-3.5">
                  {t.doctor.achievements.map((a, idx) => (
                    <li key={idx} className="flex gap-2.5 text-sm font-semibold leading-snug text-[#1B2422]">
                      <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-[#0F3D3E]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
