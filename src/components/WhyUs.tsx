import React from 'react';
import { Flame, Sparkles, Award, UtensilsCrossed } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    {
      title: 'BALANCED FLAVOR',
      description: 'Carefully balanced spices that complement the meat rather than overpower it.',
      icon: <Sparkles className="w-6 h-6 text-[#F27D26]" />,
      span: 'lg:col-span-1',
    },
    {
      title: 'CHARCOAL GRILLED',
      description: 'Authentic BBQ cooked with the smoky character people come back for.',
      icon: <Flame className="w-6 h-6 text-[#F27D26]" />,
      span: 'lg:col-span-1',
    },
    {
      title: 'QUALITY MEAT',
      description: 'Tender, juicy cuts prepared with attention to texture and flavor.',
      icon: <UtensilsCrossed className="w-6 h-6 text-[#F27D26]" />,
      span: 'lg:col-span-1',
    },
    {
      title: 'EARNED REPUTATION',
      description: 'A strong local following built over years through consistency and taste.',
      icon: <Award className="w-6 h-6 text-[#F27D26]" />,
      span: 'lg:col-span-1',
    },
  ];

  return (
    <section className="bg-[#0A0A0A] py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Bento Header Box */}
      <div className="charcoal-bg rounded-2xl border border-white/10 p-8 sm:p-12 mb-6 text-center max-w-4xl mx-auto">
        <span className="text-[10px] font-bold tracking-[0.3em] ember-text uppercase mb-3 block">
          THE PHILOSOPHY
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#E4E3E0] tracking-tight uppercase leading-tight mb-4">
          NO NEED TO OVERDO IT.
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#E4E3E0]/70 leading-relaxed max-w-2xl mx-auto">
          At Courtyard Grill, the meat speaks for itself. We believe great BBQ doesn't need to be buried under excessive spices. The goal is simple — quality meat, balanced seasoning, proper grilling, and flavors worth coming back for.
        </p>
      </div>

      {/* Feature Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="charcoal-bg rounded-2xl border border-white/10 p-6 flex flex-col justify-between hover:border-white/20 transition-all duration-300 group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-[#E4E3E0] tracking-wider uppercase mb-2 group-hover:text-[#F27D26] transition-colors">
                {feature.title}
              </h3>
              <p className="text-xs text-[#E4E3E0]/60 font-sans leading-relaxed">
                {feature.description}
              </p>
            </div>
            <div className="pt-4 mt-6 border-t border-white/5 text-[10px] uppercase tracking-widest text-[#E4E3E0]/40 font-mono">
              0{idx + 1}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
