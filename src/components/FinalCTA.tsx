import React from 'react';
import { MapPin, Utensils } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

interface FinalCTAProps {
  onOpenDirections: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenDirections }) => {
  return (
    <section className="py-12 sm:py-16 bg-[#0A0A0A] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Bento Container */}
      <div className="charcoal-bg rounded-2xl border border-white/10 p-8 sm:p-14 relative overflow-hidden text-center shadow-2xl">
        
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={RESTAURANT_CONFIG.heroImage}
            alt="Courtyard Grill charcoal BBQ skewers"
            className="w-full h-full object-cover object-center filter brightness-40 contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/90 to-[#151515]/80"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-[10px] font-bold tracking-[0.3em] ember-text uppercase mb-3 block">
            VISIT LAHORE'S CULT BBQ DESTINATION
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#E4E3E0] tracking-tight uppercase leading-none mb-4">
            YOUR NEXT BBQ<br />
            <span className="ember-text">
              IS WAITING.
            </span>
          </h2>

          <p className="max-w-xl mx-auto text-xs sm:text-sm text-[#E4E3E0]/80 font-sans mb-8 leading-relaxed">
            Discover why Lahore's BBQ lovers keep coming back to Courtyard Grill.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-3.5 ember-bg text-black text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-xl flex items-center justify-center gap-2 rounded-xl hover:opacity-90"
            >
              <Utensils className="w-4 h-4" />
              VIEW MENU
            </a>
            <button
              onClick={onOpenDirections}
              className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/15 text-[#E4E3E0] text-xs font-bold tracking-[0.2em] uppercase transition-all border border-white/20 hover:border-[#F27D26] flex items-center justify-center gap-2 cursor-pointer rounded-xl"
            >
              <MapPin className="w-4 h-4 text-[#F27D26]" />
              GET DIRECTIONS
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
