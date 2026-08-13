import React from 'react';
import { Users, Heart, Utensils, Sparkles, ShieldCheck } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const CourtyardExperience: React.FC = () => {
  const perfectFor = [
    'Casual dinners',
    'BBQ lovers',
    'Family meals',
    'Friends & meetups',
    'Small groups',
    'Food enthusiasts',
  ];

  return (
    <section className="bg-[#0A0A0A] py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Bento Grid layout for Experience */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Bento Card: Ambiance Image Container (7 cols) */}
        <div className="lg:col-span-7 charcoal-bg rounded-2xl border border-white/10 overflow-hidden relative min-h-[380px] sm:min-h-[440px] flex flex-col justify-end p-8 group">
          <div className="absolute inset-0 z-0">
            <img
              src={RESTAURANT_CONFIG.ambianceImage}
              alt="Courtyard Grill intimate dining vibe in Lahore"
              className="w-full h-full object-cover object-center filter brightness-60 contrast-110 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/40 to-transparent"></div>
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg border border-white/10 text-[10px] font-bold uppercase tracking-widest text-[#F27D26] mb-3">
              <Utensils className="w-3.5 h-3.5" />
              <span>Courtyard Dining Vibe</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#E4E3E0] uppercase">
              FRESHLY GRILLED IN AN OPEN COURTYARD
            </h3>
            <p className="text-xs text-[#E4E3E0]/70 font-sans mt-2 max-w-md">
              A cozy, no-frills setting focused purely on the art of charcoal BBQ and sincere hospitality.
            </p>
          </div>
        </div>

        {/* Right Bento Card: Details & Features (5 cols) */}
        <div className="lg:col-span-5 charcoal-bg rounded-2xl border border-white/10 p-8 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-[0.3em] ember-text uppercase mb-2 block">
              THE ATMOSPHERE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#E4E3E0] tracking-tight uppercase leading-tight mb-4">
              UNPRETENTIOUS.<br />UNFORGETTABLE.
            </h2>

            <p className="font-sans text-xs sm:text-sm text-[#E4E3E0]/70 leading-relaxed mb-6">
              Courtyard Grill isn't about flashy dining rooms or unnecessary ceremony. It's about sitting down with good people, ordering something from the grill, and remembering exactly why you came.
            </p>

            <div className="bg-black/40 rounded-xl border border-white/10 p-5 mb-6">
              <h3 className="text-[10px] font-bold tracking-[0.2em] ember-text uppercase mb-3 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                PERFECT FOR
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {perfectFor.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-[#E4E3E0]/80 font-sans">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-xs italic text-[#E4E3E0]/50 font-serif">
            "No fancy decor needed when the BBQ is this good."
          </div>
        </div>

      </div>
    </section>
  );
};
