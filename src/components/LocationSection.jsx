import React from 'react';
import { MapPin, Clock, Navigation, Phone } from 'lucide-react';
import { SectionHeading } from './SmileMark';

export default function LocationSection({ t }) {
  const addressQuery = encodeURIComponent('2nd Floor, Shree Complex, Pur Road, Near Fountain Circle, Bhilwara, Rajasthan – 311001');
  const mapsEmbedSrc = `https://www.google.com/maps?q=${addressQuery}&output=embed`;
  const mapsDirectionsLink = `https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`;

  const hoursData = [
    { day: t.location.monSat, time: t.location.monSatTime },
    { day: t.location.sun, time: t.location.sunTime },
  ];

  return (
    <section id="location" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#F7F8F6]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={t.location.eyebrow}
          title={t.location.title}
        />

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Map Embed Card */}
          <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-[#EEF2EE] h-[340px] sm:h-[420px] bg-[#EEF2EE] relative">
            <iframe
              title="Smilecraft Dental Studio Location"
              src={mapsEmbedSrc}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Details & Action Card */}
          <div className="rounded-3xl p-7 sm:p-10 bg-[#E7F3EF] border-2 border-[#CFE8E0] flex flex-col justify-between">
            <div>
              {/* Address */}
              <div className="flex gap-4 mb-7">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-[#CFE8E0]">
                  <MapPin size={20} className="text-[#D64550]" />
                </div>
                <div>
                  <p className="font-bold text-sm mb-1 text-[#0F3D3E] font-display">
                    {t.location.addressLabel}
                  </p>
                  <p className="text-sm font-semibold leading-relaxed text-[#1B2422]">
                    {t.location.addressText}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border border-[#CFE8E0]">
                  <Clock size={20} className="text-[#D64550]" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm mb-2 text-[#0F3D3E] font-display">
                    {t.location.hoursLabel}
                  </p>
                  <div className="space-y-2 bg-white p-4 rounded-2xl border border-[#CFE8E0]">
                    {hoursData.map((h) => (
                      <div
                        key={h.day}
                        className="flex justify-between text-sm py-1.5 border-b last:border-0 border-[#0F3D3E]/10"
                      >
                        <span className="font-bold text-[#0F3D3E]">{h.day}</span>
                        <span className="font-extrabold text-[#D64550] font-mono">
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <a
                href={mapsDirectionsLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm bg-[#D64550] text-white hover:bg-[#B93743] transition-all shadow-md shadow-[#D64550]/30 hover:-translate-y-0.5"
              >
                <Navigation size={18} />
                <span>{t.location.getDirections}</span>
              </a>

              <a
                href="tel:+919876543210"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm border-2 border-[#0F3D3E] text-[#0F3D3E] bg-white hover:bg-[#0F3D3E] hover:text-white transition-all hover:-translate-y-0.5"
              >
                <Phone size={18} />
                <span>{t.location.callClinic}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
