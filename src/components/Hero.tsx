import React from 'react';
import { Star, MapPin, ChevronDown, Flame } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

interface HeroProps {
  onOpenDirections: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDirections }) => {
  return (
    <section id="home" className="relative pt-24 pb-12 bg-[#0A0A0A] px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Bento Layout Grid for Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Hero Bento Card (Col span 8 on lg) */}
        <div className="lg:col-span-8 rounded-2xl relative overflow-hidden border border-white/10 min-h-[520px] sm:min-h-[580px] p-8 sm:p-12 flex flex-col justify-end group">
          {/* Background Image with Dark Vignette Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={RESTAURANT_CONFIG.heroImage}
              alt="Courtyard Grill charcoal BBQ sizzling in Lahore"
              className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-125 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            {/* Bento dark gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-black/30"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10">
            {/* Eyebrow */}
            <div className="text-[12px] tracking-[0.4em] ember-text font-bold uppercase mb-4 flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#F27D26] animate-pulse" />
              <span>LAHORE • PAKISTAN</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] text-[#E4E3E0] uppercase mb-6 tracking-tight">
              SMALL PLACE.<br />
              <span className="ember-text">SERIOUS BBQ.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="max-w-xl font-sans text-sm sm:text-base text-[#E4E3E0]/80 font-normal leading-relaxed mb-8">
              Juicy beef kebabs, tender undercut tikka, and authentic Pakistani BBQ — crafted for people who take their food seriously.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="ember-bg text-black px-8 py-4 font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-[#e06b17] transition-all transform hover:-translate-y-0.5 shadow-lg"
              >
                Explore Menu
              </a>
              <button
                onClick={onOpenDirections}
                className="bg-white/10 backdrop-blur-md text-[#E4E3E0] hover:bg-white/20 px-8 py-4 font-bold text-xs uppercase tracking-widest border border-white/20 rounded-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#F27D26]" />
                Directions
              </button>
            </div>
          </div>
        </div>

        {/* Side Bento Cards (Col span 4 on lg) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Top Side Card: Review Highlight */}
          <div className="charcoal-bg rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between flex-1">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-4xl font-serif font-bold text-[#E4E3E0] flex items-center gap-2">
                  4.5 <span className="text-2xl text-[#F27D26]">★</span>
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#E4E3E0]/50 font-semibold mt-1">
                  Google Maps Rating ({RESTAURANT_CONFIG.reviewCount}+ Reviews)
                </div>
              </div>
              <div className="p-2.5 bg-white/5 border border-white/10 rounded-full">
                <Star className="w-5 h-5 text-[#F27D26] fill-[#F27D26]" />
              </div>
            </div>

            <div className="h-[1px] w-full bg-white/10 my-4"></div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-serif italic text-[#F27D26] font-bold flex-shrink-0">
                U
              </div>
              <p className="text-xs italic text-[#E4E3E0]/80 font-serif leading-relaxed">
                "Undoubtedly The Beef Kabab Maestro in Lahore."
                <span className="block text-[10px] font-sans not-italic text-[#E4E3E0]/50 mt-1 uppercase tracking-wider">— Umair K. Khan</span>
              </p>
            </div>
          </div>

          {/* Bottom Side Card: Quick Experience Tag */}
          <div className="charcoal-bg rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-center">
            <div className="text-[10px] uppercase tracking-widest ember-text font-bold mb-2">
              The Experience
            </div>
            <div className="text-xl font-serif italic text-[#E4E3E0] mb-2">
              No-Frills. All Flavor.
            </div>
            <p className="text-xs text-[#E4E3E0]/60 leading-relaxed font-sans">
              Built on taste, earned over years. We focus on the meat, the spices, and hardwood charcoal. Nothing else matters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
