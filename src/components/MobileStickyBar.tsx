import React from 'react';
import { Phone, MessageSquare, MapPin } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

interface MobileStickyBarProps {
  onOpenDirections: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenDirections }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0d0e11]/95 backdrop-blur-lg border-t border-[#292520] px-3 py-2.5 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Call Action */}
        <a
          href={`tel:${RESTAURANT_CONFIG.phone}`}
          className="flex flex-col items-center justify-center py-2 px-1 bg-[#16171d] border border-[#2b2722] text-[#e2dfd8] active:bg-[#d96b27] transition-colors"
        >
          <Phone className="w-4 h-4 text-[#d96b27] mb-1" />
          <span className="text-[10px] font-bold tracking-wider uppercase">CALL</span>
        </a>

        {/* WhatsApp Action */}
        <a
          href={`https://wa.me/${RESTAURANT_CONFIG.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 bg-[#16171d] border border-[#2b2722] text-[#e2dfd8] active:bg-emerald-600 transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-emerald-500 mb-1" />
          <span className="text-[10px] font-bold tracking-wider uppercase">WHATSAPP</span>
        </a>

        {/* Directions Action */}
        <button
          onClick={onOpenDirections}
          className="flex flex-col items-center justify-center py-2 px-1 bg-[#d96b27] border border-[#e07834] text-white active:bg-[#b85315] transition-colors cursor-pointer"
        >
          <MapPin className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-bold tracking-wider uppercase">DIRECTIONS</span>
        </button>
      </div>
    </div>
  );
};
