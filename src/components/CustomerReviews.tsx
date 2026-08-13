import React, { useState } from 'react';
import { Star, Quote, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const CustomerReviews: React.FC = () => {
  const [activePage, setActivePage] = useState(0);
  const reviewsPerPage = 4;
  const totalPages = Math.ceil(RESTAURANT_CONFIG.reviews.length / reviewsPerPage);

  const displayedReviews = RESTAURANT_CONFIG.reviews.slice(
    activePage * reviewsPerPage,
    (activePage + 1) * reviewsPerPage
  );

  return (
    <section id="reviews" className="bg-[#0A0A0A] py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] ember-text uppercase mb-3">
            <Star className="w-4 h-4 fill-[#F27D26] text-[#F27D26]" />
            <span>VERIFIED REVIEWS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#E4E3E0] tracking-tight uppercase leading-none mb-3">
            LAHORE HAS SPOKEN.
          </h2>
          <p className="text-xs sm:text-sm text-[#E4E3E0]/70 font-sans max-w-xl">
            Thousands of local BBQ lovers have shared their experience. Here's what they had to say.
          </p>
        </div>

        {/* Overall Rating Box */}
        <div className="charcoal-bg rounded-2xl border border-white/10 p-5 flex items-center gap-5 self-start md:self-end">
          <div className="text-center border-r border-white/10 pr-5">
            <span className="font-serif text-4xl font-bold text-[#E4E3E0] block leading-none">
              {RESTAURANT_CONFIG.googleRating}
            </span>
            <div className="flex items-center text-[#F27D26] gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#F27D26] text-[#F27D26]" />
              ))}
            </div>
          </div>
          <div>
            <span className="block font-bold text-xs sm:text-sm text-[#E4E3E0]">
              {RESTAURANT_CONFIG.reviewCount}+ Verified Reviews
            </span>
            <span className="block text-[10px] text-[#E4E3E0]/50 uppercase tracking-wider font-mono">
              Google Maps Reputation
            </span>
          </div>
        </div>
      </div>

      {/* Reviews Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {displayedReviews.map((review) => (
          <div
            key={review.id}
            className="charcoal-bg rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between hover:border-white/20 transition-all relative group"
          >
            <Quote className="absolute top-6 right-6 w-8 h-8 text-white/5 group-hover:text-[#F27D26]/20 transition-colors pointer-events-none" />

            <div>
              {/* Rating stars & Tag */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-[#F27D26] gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F27D26] text-[#F27D26]" />
                  ))}
                </div>
                {review.highlightTag && (
                  <span className="text-[10px] font-bold tracking-widest uppercase ember-bg text-black px-2.5 py-1 rounded-md">
                    {review.highlightTag}
                  </span>
                )}
              </div>

              {/* Review Text */}
              <p className="font-serif text-base sm:text-lg text-[#E4E3E0] italic mb-6 leading-relaxed">
                "{review.text}"
              </p>
            </div>

            {/* Author Footer */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="block font-bold text-xs sm:text-sm text-[#E4E3E0]">
                  — {review.author}
                </span>
                <span className="block text-[10px] text-[#E4E3E0]/50 font-sans">
                  {review.source} {review.date && `• ${review.date}`}
                </span>
              </div>
              <div className="w-2 h-2 rounded-full ember-bg"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination & Read More Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
        {/* Pagination Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActivePage((prev) => Math.max(0, prev - 1))}
            disabled={activePage === 0}
            className="p-2.5 bg-white/5 rounded-lg border border-white/10 text-[#E4E3E0] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#F27D26] hover:text-black transition-colors cursor-pointer"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-semibold text-[#E4E3E0]/60 tracking-wider uppercase px-2 font-mono">
            Page {activePage + 1} of {totalPages}
          </span>

          <button
            onClick={() => setActivePage((prev) => Math.min(totalPages - 1, prev + 1))}
            disabled={activePage === totalPages - 1}
            className="p-2.5 bg-white/5 rounded-lg border border-white/10 text-[#E4E3E0] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#F27D26] hover:text-black transition-colors cursor-pointer"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Read More Google Link */}
        <a
          href={RESTAURANT_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-xs font-bold tracking-widest uppercase text-[#E4E3E0] border border-white/10 hover:border-[#F27D26] rounded-lg transition-all"
        >
          <span>READ ALL REVIEWS ON GOOGLE</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#F27D26]" />
        </a>
      </div>

    </section>
  );
};
