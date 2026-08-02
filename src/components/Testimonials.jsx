import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { SectionHeading } from './SmileMark';
import { REAL_REVIEWS } from '../realReviews';
import ReviewsModal from './ReviewsModal';

export default function Testimonials({ t }) {
  const featuredReviews = REAL_REVIEWS.filter((r) => r.highlight);
  const [index, setIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % featuredReviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredReviews.length]);

  const current = featuredReviews[index];

  return (
    <section id="reviews" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#FBE6E4]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          center
        />

        <div className="max-w-3xl mx-auto">
          {/* Main Carousel Card */}
          <div className="rounded-3xl p-8 sm:p-12 shadow-xl bg-white border border-[#EEF2EE] relative">
            <Quote size={40} className="text-[#D64550]/20 mb-4" />

            <div className="flex gap-1 mb-5">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} size={18} className="text-[#D4A857] fill-[#D4A857]" />
              ))}
            </div>

            <p className="text-lg sm:text-xl leading-relaxed mb-8 min-h-[100px] font-display text-[#1B2422]">
              "{current.text}"
            </p>

            <div className="flex items-center justify-between border-t border-[#EEF2EE] pt-6">
              <div>
                <p className="font-semibold text-base text-[#0F3D3E]">
                  {current.name}
                </p>
                <p className="text-xs text-[#5C6B67] font-mono">
                  {current.badge}
                </p>
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setIndex((prev) => (prev - 1 + featuredReviews.length) % featuredReviews.length)
                  }
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-[#E7F3EF] hover:bg-[#CFE8E0] transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft size={20} className="text-[#0F3D3E]" />
                </button>
                <button
                  onClick={() => setIndex((prev) => (prev + 1) % featuredReviews.length)}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-[#E7F3EF] hover:bg-[#CFE8E0] transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight size={20} className="text-[#0F3D3E]" />
                </button>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {featuredReviews.map((r, idx) => (
              <button
                key={r.id}
                onClick={() => setIndex(idx)}
                className="h-2.5 rounded-full transition-all duration-300"
                style={{
                  width: idx === index ? 28 : 10,
                  backgroundColor: idx === index ? '#D64550' : 'rgba(15, 61, 62, 0.2)',
                }}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* All Reviews Modal Trigger Bar */}
          <div className="mt-10 text-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#0F3D3E] text-white font-semibold text-sm hover:bg-[#175655] transition-all hover:-translate-y-0.5 shadow-lg"
            >
              <MessageSquare size={18} className="text-[#CFE8E0]" />
              <span>{t.testimonials.viewAllBtn}</span>
              <span className="bg-[#D64550] text-white text-xs font-mono px-2 py-0.5 rounded-full">
                4.7 ★
              </span>
            </button>
            <p className="text-xs text-[#5C6B67] mt-3 font-mono">
              {t.testimonials.googleSummary}
            </p>
          </div>
        </div>
      </div>

      {/* Real Reviews Drawer Modal */}
      <ReviewsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        t={t}
      />
    </section>
  );
}
