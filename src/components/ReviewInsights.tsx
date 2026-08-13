import React, { useState } from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const ReviewInsights: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredReviews = selectedTag
    ? RESTAURANT_CONFIG.reviews.filter((r) =>
        r.highlightTag?.toLowerCase() === selectedTag.toLowerCase() ||
        r.text.toLowerCase().includes(selectedTag.toLowerCase())
      )
    : RESTAURANT_CONFIG.reviews.slice(0, 3);

  return (
    <section className="bg-[#0A0A0A] py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Bento Box */}
      <div className="charcoal-bg rounded-2xl border border-white/10 p-8 sm:p-10 mb-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] ember-text uppercase mb-3">
          <Sparkles className="w-4 h-4 text-[#F27D26]" />
          <span>REPUTATION HIGHLIGHTS</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#E4E3E0] tracking-tight uppercase mb-3">
          WHAT PEOPLE COME BACK FOR.
        </h2>
        <p className="text-xs sm:text-sm text-[#E4E3E0]/70 font-sans max-w-xl mx-auto mb-6">
          Click any tag below to see authentic customer experiences mentioning that specialty.
        </p>

        {/* Visual Chips/Tags Grid */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-2 text-[10px] font-bold tracking-widest uppercase transition-all duration-200 rounded-lg cursor-pointer ${
              selectedTag === null
                ? 'ember-bg text-black font-extrabold shadow-md'
                : 'bg-white/5 text-[#E4E3E0]/80 border border-white/10 hover:border-[#F27D26]'
            }`}
          >
            ALL HIGHLIGHTS
          </button>

          {RESTAURANT_CONFIG.reviewInsightsTags.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(isSelected ? null : tag)}
                className={`px-4 py-2 text-[10px] font-bold tracking-widest uppercase transition-all duration-200 rounded-lg cursor-pointer ${
                  isSelected
                    ? 'ember-bg text-black font-extrabold shadow-md'
                    : 'bg-white/5 text-[#E4E3E0]/80 border border-white/10 hover:border-[#F27D26] hover:text-white'
                }`}
              >
                # {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Highlighted Reviews Bento Box */}
      <div className="max-w-4xl mx-auto charcoal-bg rounded-2xl border border-white/10 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold ember-text uppercase tracking-widest mb-6">
          <MessageCircle className="w-4 h-4 text-[#F27D26]" />
          <span>
            {selectedTag ? `Reviews mentioning "${selectedTag}"` : 'Top Rated Customer Comments'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((rev) => (
              <div key={rev.id} className="p-5 bg-black/40 border border-white/10 rounded-xl flex flex-col justify-between">
                <p className="font-serif text-sm text-[#E4E3E0] italic leading-relaxed mb-4">
                  "{rev.text}"
                </p>
                <span className="block text-[11px] font-bold ember-text font-sans">
                  — {rev.author}
                </span>
              </div>
            ))
          ) : (
            <p className="text-xs text-[#E4E3E0]/60 italic col-span-3">
              Courtyard Grill is renowned across Lahore for authentic Pakistani charcoal BBQ.
            </p>
          )}
        </div>
      </div>

    </section>
  );
};
