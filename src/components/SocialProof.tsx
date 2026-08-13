import React from 'react';
import { Star, MessageSquare, Calendar, Flame } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const SocialProof: React.FC = () => {
  const stats = [
    {
      value: '4.5 ★',
      label: 'Google Rating',
      subtext: 'Consistently top rated',
      icon: <Star className="w-5 h-5 text-[#F27D26] fill-[#F27D26]" />,
    },
    {
      value: `${RESTAURANT_CONFIG.reviewCount}+`,
      label: 'Google Reviews',
      subtext: 'Authentic feedback from local BBQ lovers',
      icon: <MessageSquare className="w-5 h-5 text-[#F27D26]" />,
    },
    {
      value: `${RESTAURANT_CONFIG.yearsInService} Years`,
      label: 'Serving Lahore',
      subtext: 'Built on taste & tradition',
      icon: <Calendar className="w-5 h-5 text-[#F27D26]" />,
    },
    {
      value: '100% Charcoal',
      label: 'Fresh Grilled',
      subtext: 'No shortcuts, real hardwood flames',
      icon: <Flame className="w-5 h-5 text-[#F27D26]" />,
    },
  ];

  return (
    <section id="social-proof" className="bg-[#0A0A0A] py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="charcoal-bg rounded-xl p-6 border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all group"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] uppercase tracking-widest text-[#E4E3E0]/50 font-semibold">
                {stat.label}
              </span>
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
            </div>
            <div className="text-3xl sm:text-4xl font-serif font-bold text-[#E4E3E0] tracking-tight mb-1">
              {stat.value}
            </div>
            <p className="text-[11px] text-[#E4E3E0]/60 font-sans">
              {stat.subtext}
            </p>
            <div className="flex gap-1 mt-3">
              <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#F27D26] w-[92%]"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
