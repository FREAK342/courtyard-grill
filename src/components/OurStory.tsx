import React from 'react';
import { Flame, ShieldCheck, Heart, Award } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const OurStory: React.FC = () => {
  return (
    <section id="story" className="bg-[#0A0A0A] py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Bento Card: Content side (7 cols) */}
        <div className="lg:col-span-7 charcoal-bg rounded-2xl border border-white/10 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-[0.3em] ember-text uppercase mb-2 block">
              OUR CRAFT & JOURNEY
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#E4E3E0] tracking-tight uppercase leading-tight mb-4">
              BUILT ON TASTE.<br />EARNED OVER YEARS.
            </h2>

            <p className="font-sans text-xs sm:text-sm text-[#E4E3E0]/80 leading-relaxed mb-4">
              Courtyard Grill has built its reputation one plate at a time — focusing on quality BBQ, balanced flavors and genuine hospitality. What started as an intimate dining setup has earned a loyal following among Lahore's BBQ lovers.
            </p>

            <p className="text-xs text-[#E4E3E0]/60 leading-relaxed mb-6">
              Under the leadership of Rehan Qureshi and our dedicated grill masters, every piece of meat is selected for tenderness and seasoned with precision so natural flavors shine through hardwood charcoal smoke.
            </p>
          </div>

          {/* Core Pillars Grid */}
          <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/10">
            <div className="flex items-start gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
              <div className="p-2 rounded-lg bg-white/5 text-[#F27D26]">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E4E3E0]">
                  Authentic Charcoal
                </h3>
                <p className="text-[10px] text-[#E4E3E0]/50 mt-0.5">
                  Real hardwood embers
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
              <div className="p-2 rounded-lg bg-white/5 text-[#F27D26]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E4E3E0]">
                  Consistent Quality
                </h3>
                <p className="text-[10px] text-[#E4E3E0]/50 mt-0.5">
                  Prime beef & fresh poultry
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
              <div className="p-2 rounded-lg bg-white/5 text-[#F27D26]">
                <Heart className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E4E3E0]">
                  Hospitality
                </h3>
                <p className="text-[10px] text-[#E4E3E0]/50 mt-0.5">
                  Warm Lahori welcome
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
              <div className="p-2 rounded-lg bg-white/5 text-[#F27D26]">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E4E3E0]">
                  Reputation
                </h3>
                <p className="text-[10px] text-[#E4E3E0]/50 mt-0.5">
                  Respected local spot
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Bento Card: Story Image (5 cols) */}
        <div className="lg:col-span-5 charcoal-bg rounded-2xl border border-white/10 overflow-hidden relative min-h-[380px] flex flex-col justify-end p-8 group">
          <div className="absolute inset-0 z-0">
            <img
              src={RESTAURANT_CONFIG.storyImage}
              alt="Courtyard Grill story and heritage"
              className="w-full h-full object-cover filter brightness-60 contrast-110 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/30 to-transparent"></div>
          </div>

          <div className="relative z-10 bg-black/80 backdrop-blur-md rounded-xl border border-white/10 p-5">
            <span className="text-xs font-serif italic ember-text block mb-1">
              "Small place. Serious BBQ."
            </span>
            <p className="text-xs text-[#E4E3E0]/80 font-sans">
              A quiet passion for perfect marination and hardwood grilling that turned into a Lahore staple.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
