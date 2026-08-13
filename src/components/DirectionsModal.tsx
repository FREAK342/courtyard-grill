import React, { useState } from 'react';
import { X, MapPin, Copy, Check, ExternalLink, Phone, Clock, Navigation } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

interface DirectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DirectionsModal: React.FC<DirectionsModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(RESTAURANT_CONFIG.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="charcoal-bg rounded-2xl border border-white/10 max-w-xl w-full p-6 sm:p-8 relative shadow-2xl text-[#E4E3E0]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#E4E3E0]/60 hover:text-white bg-white/5 border border-white/10 rounded-lg transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#F27D26]">
            <Navigation className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-bold uppercase tracking-wider text-[#E4E3E0]">
              GET DIRECTIONS
            </h3>
            <span className="text-[10px] ember-text font-bold tracking-widest uppercase">
              COURTYARD GRILL • LAHORE
            </span>
          </div>
        </div>

        {/* Address Card */}
        <div className="bg-black/40 rounded-xl border border-white/10 p-4 mb-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-[#E4E3E0]/50 uppercase tracking-widest block mb-1 font-mono">
                RESTAURANT LOCATION
              </span>
              <p className="text-xs sm:text-sm font-semibold text-[#E4E3E0]">
                {RESTAURANT_CONFIG.address}
              </p>
            </div>
            <button
              onClick={handleCopyAddress}
              className="p-2.5 bg-white/5 hover:bg-[#F27D26] hover:text-black text-[#E4E3E0] transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer border border-white/10 rounded-lg"
              title="Copy Address"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 text-xs text-[#E4E3E0]/70">
          <div className="bg-black/40 p-3 rounded-xl border border-white/10">
            <span className="flex items-center gap-1.5 font-bold ember-text uppercase mb-1 text-[10px]">
              <Clock className="w-3.5 h-3.5 text-[#F27D26]" /> Hours
            </span>
            <span className="text-[11px]">{RESTAURANT_CONFIG.openingHours}</span>
          </div>
          <div className="bg-black/40 p-3 rounded-xl border border-white/10">
            <span className="flex items-center gap-1.5 font-bold ember-text uppercase mb-1 text-[10px]">
              <Phone className="w-3.5 h-3.5 text-[#F27D26]" /> Contact
            </span>
            <span className="text-[11px]">{RESTAURANT_CONFIG.phone}</span>
          </div>
        </div>

        {/* Map Embed Container */}
        <div className="aspect-[16/9] bg-black/60 rounded-xl border border-white/10 overflow-hidden mb-6 relative">
          <iframe
            title="Courtyard Grill Location Map"
            src="https://maps.google.com/maps?q=Courtyard%20Grill%20Lahore&t=&z=14&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0 filter grayscale invert contrast-125 opacity-80"
            loading="lazy"
          ></iframe>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={RESTAURANT_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3.5 ember-bg text-black text-xs font-bold tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-2 rounded-xl hover:opacity-90"
          >
            <ExternalLink className="w-4 h-4" />
            OPEN IN GOOGLE MAPS
          </a>
          <button
            onClick={onClose}
            className="py-3.5 px-6 bg-white/5 hover:bg-white/10 text-[#E4E3E0] text-xs font-bold tracking-widest uppercase border border-white/10 rounded-xl transition-colors cursor-pointer"
          >
            CLOSE
          </button>
        </div>

      </div>
    </div>
  );
};
