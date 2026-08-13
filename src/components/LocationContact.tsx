import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, Navigation, ExternalLink } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

interface LocationContactProps {
  onOpenDirections: () => void;
}

export const LocationContact: React.FC<LocationContactProps> = ({ onOpenDirections }) => {
  return (
    <section id="contact" className="bg-[#0A0A0A] py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header Bento Box */}
      <div className="charcoal-bg rounded-2xl border border-white/10 p-8 sm:p-10 mb-6 text-center max-w-4xl mx-auto">
        <span className="text-[10px] font-bold tracking-[0.3em] ember-text uppercase mb-2 block">
          VISIT COURTYARD GRILL
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#E4E3E0] tracking-tight uppercase mb-3">
          READY FOR BBQ?
        </h2>
        <p className="text-xs sm:text-sm text-[#E4E3E0]/70 font-sans">
          Come hungry. Leave with a new favorite.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Action Cards Column (5 cols) */}
        <div className="lg:col-span-5 charcoal-bg rounded-2xl border border-white/10 p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#E4E3E0] uppercase tracking-wider mb-6">
              LOCATION & HOURS
            </h3>

            <div className="space-y-6">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#F27D26] flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold ember-text uppercase tracking-wider block mb-1">
                    ADDRESS
                  </span>
                  <p className="text-xs sm:text-sm text-[#E4E3E0] font-medium leading-snug">
                    {RESTAURANT_CONFIG.address}
                  </p>
                  <span className="text-[10px] text-[#E4E3E0]/50 block mt-0.5 font-sans">
                    Lahore, Punjab, Pakistan
                  </span>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#F27D26] flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold ember-text uppercase tracking-wider block mb-1">
                    OPENING HOURS
                  </span>
                  <p className="text-xs sm:text-sm text-[#E4E3E0] font-medium">
                    {RESTAURANT_CONFIG.openingHours}
                  </p>
                  <span className="text-[10px] text-[#E4E3E0]/50 block mt-0.5 font-sans">
                    Fresh charcoal burning every evening
                  </span>
                </div>
              </div>

              {/* Direct Phone */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#F27D26] flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold ember-text uppercase tracking-wider block mb-1">
                    PHONE CONTACT
                  </span>
                  <p className="text-xs sm:text-sm text-[#E4E3E0] font-medium">
                    {RESTAURANT_CONFIG.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
            <button
              onClick={onOpenDirections}
              className="w-full py-3.5 ember-bg text-black text-xs font-bold tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-2 cursor-pointer rounded-xl shadow-lg hover:opacity-90"
            >
              <Navigation className="w-4 h-4" />
              GET DIRECTIONS ON MAP
            </button>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${RESTAURANT_CONFIG.phone}`}
                className="py-3 bg-white/5 hover:bg-white/10 text-[#E4E3E0] text-[10px] font-bold tracking-wider uppercase border border-white/10 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#F27D26]" />
                CALL NOW
              </a>
              <a
                href={`https://wa.me/${RESTAURANT_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-white/5 hover:bg-white/10 text-[#E4E3E0] text-[10px] font-bold tracking-wider uppercase border border-white/10 hover:border-emerald-500 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                WHATSAPP
              </a>
            </div>
          </div>

        </div>

        {/* Interactive Map Visual Column (7 cols) */}
        <div className="lg:col-span-7 charcoal-bg rounded-2xl border border-white/10 overflow-hidden flex flex-col relative min-h-[380px]">
          {/* Map Frame Embed Placeholder */}
          <div className="absolute inset-0 z-0 bg-black">
            <iframe
              title="Courtyard Grill Lahore Map Location"
              src="https://maps.google.com/maps?q=Courtyard%20Grill%20Lahore&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 filter grayscale invert contrast-125 opacity-80"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>

          {/* Map Overlay Badge */}
          <div className="absolute top-6 left-6 z-10 bg-black/90 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-2xl max-w-xs">
            <div className="flex items-center gap-2 text-xs font-bold ember-text uppercase tracking-wider mb-1">
              <MapPin className="w-4 h-4 text-[#F27D26]" />
              <span>COURTYARD GRILL</span>
            </div>
            <p className="text-xs text-[#E4E3E0]/80 font-sans">
              {RESTAURANT_CONFIG.address}
            </p>
            <a
              href={RESTAURANT_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-[10px] font-bold ember-text uppercase tracking-wider mt-2 hover:underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>
        </div>

      </div>

    </section>
  );
};
