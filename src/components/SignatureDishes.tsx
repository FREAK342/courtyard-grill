import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const SignatureDishes: React.FC = () => {
  return (
    <section className="bg-[#0A0A0A] py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] ember-text uppercase mb-3">
            <Flame className="w-4 h-4 text-[#F27D26]" />
            <span>THE SIGNATURES</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#E4E3E0] tracking-tight uppercase leading-none">
            THE DISHES PEOPLE<br />COME BACK FOR.
          </h2>
        </div>
        <a
          href="#menu"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase ember-text hover:text-white transition-colors group self-start md:self-end border-b border-[#F27D26] pb-1"
        >
          <span>VIEW FULL MENU</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* Bento Grid for Signature Dishes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {RESTAURANT_CONFIG.signatureDishes.map((dish) => (
          <div
            key={dish.number}
            className="charcoal-bg rounded-2xl border border-white/10 p-6 flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
          >
            <div>
              {/* Food Image Container */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#0A0A0A] mb-6">
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-black/30"></div>
                
                {/* Badge */}
                <span className="absolute top-3 right-3 ember-bg text-black text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-md">
                  {dish.badge}
                </span>

                {/* Number Overlay */}
                <span className="absolute bottom-3 left-3 font-mono text-xs font-bold text-white/50 tracking-widest bg-black/60 px-2 py-1 rounded border border-white/10">
                  {dish.number}
                </span>
              </div>

              {/* Content */}
              <div className="mb-4">
                <h3 className="font-serif text-2xl font-bold text-[#E4E3E0] tracking-wider uppercase mb-2 group-hover:text-[#F27D26] transition-colors">
                  {dish.title}
                </h3>
                <p className="text-xs text-[#E4E3E0]/70 font-sans leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>

            {/* Bottom Card Footer */}
            <div className="pt-4 flex items-center justify-between border-t border-white/10 mt-auto">
              <span className="text-[10px] font-semibold tracking-widest text-[#E4E3E0]/50 uppercase">
                Charcoal Grilled
              </span>
              <a
                href="#menu"
                className="text-xs font-bold ember-text uppercase tracking-wider hover:underline"
              >
                Order Info →
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA bar */}
      <div className="mt-12 text-center">
        <a
          href="#menu"
          className="inline-flex items-center justify-center px-10 py-4 ember-bg text-black text-xs font-bold tracking-[0.2em] uppercase rounded-lg hover:bg-[#e06b17] transition-all shadow-xl"
        >
          VIEW FULL MENU & SELECTION
        </a>
      </div>
    </section>
  );
};
