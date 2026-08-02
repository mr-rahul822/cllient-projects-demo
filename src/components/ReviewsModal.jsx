import React, { useState } from 'react';
import { X, Star, ExternalLink, ThumbsUp, Search } from 'lucide-react';
import { REAL_REVIEWS } from '../realReviews';

export default function ReviewsModal({ isOpen, onClose, t }) {
  const [filter, setFilter] = useState('all'); // 'all', '5star', 'top'
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredReviews = REAL_REVIEWS.filter((r) => {
    if (filter === '5star' && r.rating !== 5) return false;
    if (filter === 'top' && !r.highlight) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        r.name.toLowerCase().includes(q) ||
        r.text.toLowerCase().includes(q) ||
        r.badge.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-[#EEF2EE]">
        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-[#0F3D3E] text-white flex items-start justify-between relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#D4A857] text-[#1B2422] text-xs font-bold font-mono px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Star size={12} fill="#1B2422" /> 4.7 RATING
              </span>
              <span className="text-xs text-[#CFE8E0] font-mono">
                {t.reviewsModal.sub}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold font-display">
              {t.reviewsModal.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        {/* Filter Controls & Search */}
        <div className="p-4 sm:p-6 bg-[#F7F8F6] border-b border-[#EEF2EE] flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold font-mono transition-all ${
                filter === 'all'
                  ? 'bg-[#0F3D3E] text-white shadow-md'
                  : 'bg-white text-[#1B2422] border border-[#EEF2EE] hover:bg-[#CFE8E0]/40'
              }`}
            >
              {t.reviewsModal.filterAll} ({REAL_REVIEWS.length})
            </button>

            <button
              onClick={() => setFilter('5star')}
              className={`px-4 py-2 rounded-full text-xs font-bold font-mono transition-all ${
                filter === '5star'
                  ? 'bg-[#0F3D3E] text-white shadow-md'
                  : 'bg-white text-[#1B2422] border border-[#EEF2EE] hover:bg-[#CFE8E0]/40'
              }`}
            >
              {t.reviewsModal.filter5Star} (20)
            </button>

            <button
              onClick={() => setFilter('top')}
              className={`px-4 py-2 rounded-full text-xs font-bold font-mono transition-all ${
                filter === 'top'
                  ? 'bg-[#0F3D3E] text-white shadow-md'
                  : 'bg-white text-[#1B2422] border border-[#EEF2EE] hover:bg-[#CFE8E0]/40'
              }`}
            >
              {t.reviewsModal.filterHighlight}
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search size={16} className="absolute left-3.5 top-3 text-[#5C6B67]" />
            <input
              type="text"
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full text-xs bg-white border border-[#EEF2EE] text-[#1B2422] outline-none focus:border-[#0F3D3E]"
            />
          </div>
        </div>

        {/* Reviews List */}
        <div className="p-6 overflow-y-auto max-h-[55vh] space-y-4 bg-white">
          {filteredReviews.length === 0 ? (
            <p className="text-center py-12 text-sm text-[#5C6B67]">
              No reviews matching your filter criteria.
            </p>
          ) : (
            filteredReviews.map((r) => (
              <div
                key={r.id}
                className="p-5 rounded-2xl border border-[#EEF2EE] bg-[#F7F8F6] hover:bg-white hover:border-[#CFE8E0] hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-base text-[#0F3D3E]">
                        {r.name}
                      </h4>
                      {r.highlight && (
                        <span className="text-[10px] font-mono uppercase bg-[#CFE8E0] text-[#0F3D3E] px-2 py-0.5 rounded-full font-bold">
                          Verified Patient
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-[#5C6B67] font-mono mt-0.5">
                      {r.badge} · <span className="text-[#D64550] font-bold">{r.period}</span>
                    </p>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-1 shrink-0">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={
                          i < r.rating
                            ? 'text-[#D4A857] fill-[#D4A857]'
                            : 'text-[#EEF2EE] fill-[#EEF2EE]'
                        }
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#1B2422] font-medium">
                  "{r.text}"
                </p>

                {r.likes > 0 && (
                  <div className="mt-3 pt-3 border-t border-[#EEF2EE] flex items-center gap-1.5 text-xs text-[#5C6B67] font-medium">
                    <ThumbsUp size={13} className="text-[#D64550]" />
                    <span>{r.likes} people found this review helpful</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-[#F7F8F6] border-t border-[#EEF2EE] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#5C6B67] text-center sm:text-left">
            Source: Authentic Google Business Listing Reviews for Agrawal Dental Clinic, Bhilwara.
          </p>
          <a
            href="https://www.google.com/maps?q=8JWQ%2BXR8%2C+Manikya+Nagar%2C+Bhopal+Ganj%2C+Bhilwara%2C+Rajasthan+311001"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F3D3E] text-white text-xs font-semibold hover:bg-[#175655] transition-all"
          >
            <span>{t.reviewsModal.writeReview}</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
