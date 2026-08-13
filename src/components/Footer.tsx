import React from 'react';
import { MapPin, Phone, MessageSquare, Instagram, Facebook } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0A0A] text-[#E4E3E0]/70 pt-16 pb-24 sm:pb-12 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-[#E4E3E0] block">
              {RESTAURANT_CONFIG.name}
            </span>
            <p className="text-xs text-[#E4E3E0]/70 max-w-sm leading-relaxed">
              Authentic Pakistani BBQ in Lahore, crafted with balanced flavors, quality ingredients and a whole lot of charcoal.
            </p>
            <div className="text-[10px] text-[#E4E3E0]/50 font-mono tracking-wider">
              ★ 4.5 Stars • 785+ Google Reviews
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[10px] font-bold tracking-[0.2em] text-[#E4E3E0] uppercase mb-4">
              NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs uppercase tracking-wider">
              <li>
                <a href="#home" className="hover:text-[#F27D26] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#F27D26] transition-colors">
                  Menu & Dishes
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#F27D26] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#F27D26] transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#F27D26] transition-colors">
                  Food Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F27D26] transition-colors">
                  Location & Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[10px] font-bold tracking-[0.2em] text-[#E4E3E0] uppercase mb-4">
              CONTACT & HOURS
            </h4>
            <div className="space-y-2 text-xs text-[#E4E3E0]/70">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>{RESTAURANT_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>{RESTAURANT_CONFIG.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                <span>WhatsApp: {RESTAURANT_CONFIG.whatsappFormatted}</span>
              </p>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center space-x-3">
              {RESTAURANT_CONFIG.instagramUrl && (
                <a
                  href={RESTAURANT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-[#E4E3E0]/80 hover:text-[#F27D26] hover:border-[#F27D26] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {RESTAURANT_CONFIG.facebookUrl && (
                <a
                  href={RESTAURANT_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-[#E4E3E0]/80 hover:text-[#F27D26] hover:border-[#F27D26] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#E4E3E0]/40 gap-4">
          <p>© 2026 Courtyard Grill. All rights reserved.</p>
          <p className="font-serif italic text-[#E4E3E0]/60">
            "Small place. Serious BBQ."
          </p>
        </div>
      </div>
    </footer>
  );
};
