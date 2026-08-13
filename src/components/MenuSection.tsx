import React, { useState } from 'react';
import { Search, Flame, Info, Check, Utensils } from 'lucide-react';
import { RESTAURANT_CONFIG, MenuItem } from '../config/restaurantConfig';

export const MenuSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredItems = RESTAURANT_CONFIG.menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="bg-[#0A0A0A] py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header Bento Box */}
      <div className="charcoal-bg rounded-2xl border border-white/10 p-8 sm:p-12 mb-6 text-center max-w-4xl mx-auto">
        <span className="text-[10px] font-bold tracking-[0.3em] ember-text uppercase mb-3 block">
          TRADITIONAL CHARCOAL MENU
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#E4E3E0] tracking-tight uppercase mb-3">
          COME HUNGRY.
        </h2>
        <p className="text-xs sm:text-sm text-[#E4E3E0]/70 font-sans leading-relaxed max-w-xl mx-auto mb-6">
          Every dish is grilled fresh to order over glowing hardwood coals with balanced spice marinations.
        </p>

        {/* Notice Bar */}
        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-black/60 rounded-xl border border-white/10 text-[10px] font-bold ember-text tracking-widest uppercase">
          <Info className="w-3.5 h-3.5 flex-shrink-0 text-[#F27D26]" />
          <span>MENU PRICES AVAILABLE AT RESTAURANT</span>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 charcoal-bg p-4 rounded-2xl border border-white/10">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-[10px] font-bold tracking-widest uppercase transition-all rounded-lg cursor-pointer ${
              selectedCategory === 'all'
                ? 'ember-bg text-black shadow-md'
                : 'bg-white/5 text-[#E4E3E0]/70 hover:text-white hover:bg-white/10'
            }`}
          >
            ALL ITEMS
          </button>
          {RESTAURANT_CONFIG.menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-[10px] font-bold tracking-widest uppercase transition-all rounded-lg cursor-pointer ${
                selectedCategory === cat.id
                  ? 'ember-bg text-black shadow-md'
                  : 'bg-white/5 text-[#E4E3E0]/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full md:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search menu..."
            className="w-full bg-black/50 border border-white/10 rounded-xl text-xs text-[#E4E3E0] placeholder-[#E4E3E0]/40 pl-9 pr-4 py-2.5 focus:outline-none focus:border-[#F27D26]"
          />
          <Search className="w-4 h-4 text-[#E4E3E0]/40 absolute left-3 top-3" />
        </div>
      </div>

      {/* Menu Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="charcoal-bg rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all flex flex-col justify-between group"
          >
            <div>
              {/* Item Image if available */}
              {item.image && (
                <div className="relative aspect-[16/9] mb-4 overflow-hidden rounded-xl bg-black/40 border border-white/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {item.popular && (
                    <span className="absolute top-2 right-2 ember-bg text-black text-[9px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-md">
                      POPULAR
                    </span>
                  )}
                </div>
              )}

              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#E4E3E0] tracking-wider uppercase group-hover:text-[#F27D26] transition-colors">
                  {item.name}
                </h3>
                {item.spiceLevel && (
                  <span className="text-[10px] font-bold ember-text border border-white/10 rounded-md px-2 py-0.5 whitespace-nowrap bg-black/40">
                    {item.spiceLevel}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#E4E3E0]/70 font-sans leading-relaxed mb-4">
                {item.description}
              </p>
            </div>

            {/* Bottom detail footer */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-[#E4E3E0]/50">
              <span className="flex items-center gap-1 font-semibold uppercase tracking-wider text-[#E4E3E0]/80">
                <Flame className="w-3.5 h-3.5 text-[#F27D26]" />
                Fresh BBQ
              </span>
              <span className="font-sans italic">In-restaurant order</span>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12 text-[#E4E3E0]/50 text-xs">
          No dishes found matching "{searchQuery}". Try selecting another category!
        </div>
      )}

    </section>
  );
};
